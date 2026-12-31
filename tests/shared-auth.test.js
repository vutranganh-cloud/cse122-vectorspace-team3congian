const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "..", "js", "modules", "shared-auth.js"), "utf8");

function createSharedAuth({ configured = true, fetchRoute, users = [] } = {}) {
  const stored = new Map();
  const calls = [];
  const db = { users: users.map(user => ({ ...user })) };
  let localLoginCalled = false;
  const window = {
    VS_SHARED_CONFIG: configured ? { supabaseUrl: "https://project.supabase.co", supabaseAnonKey: "public-anon-key" } : {},
    VS: {
      session: {
        login: async () => {
          localLoginCalled = true;
          return { id: 1, role: "student" };
        }
      },
      db: () => db,
      uid: () => db.users.length + 1,
      today: () => "2026-12-28",
      save: () => {}
    }
  };
  const localStorage = {
    getItem: key => stored.get(key) || null,
    setItem: (key, value) => stored.set(key, value),
    removeItem: key => stored.delete(key)
  };
  const fetch = async (url, options = {}) => {
    calls.push({ url, options });
    const result = await fetchRoute(url, options);
    const status = result.status || 200;
    return {
      ok: status < 400,
      status,
      text: async () => result.body === undefined ? "" : JSON.stringify(result.body)
    };
  };
  vm.runInNewContext(source, { window, localStorage, fetch });
  return { VS: window.VS, db, stored, calls, wasLocalLoginCalled: () => localLoginCalled };
}

test("shared login validates the remote profile and stores the shared identity", async () => {
  const { VS, db, stored, calls } = createSharedAuth({
    fetchRoute: async url => {
      if (url.includes("/auth/v1/token?grant_type=password")) {
        return { body: { access_token: "access-token", refresh_token: "refresh-token", expires_in: 3600, user: { id: "auth-user-1" } } };
      }
      return { body: [{ id: "auth-user-1", email: "student@example.edu", full_name: "Student Example", role: "student", status: "active" }] };
    }
  });

  const session = await VS.session.login("student@example.edu", "correct-password");
  assert.equal(session.authId, "auth-user-1");
  assert.equal(session.role, "student");
  assert.equal(db.users[0].password, "");
  assert.ok(stored.has("vs_shared_auth_v1"));
  assert.ok(calls[1].url.includes("/rest/v1/profiles"));
});

test("shared enrollment mutations use authenticated Supabase RPC endpoints", async () => {
  const { VS, stored, calls } = createSharedAuth({
    fetchRoute: async url => {
      if (url.includes("/auth/v1/token?grant_type=password")) {
        return { body: { access_token: "remote-token", refresh_token: "remote-refresh", expires_in: 3600, user: { id: "auth-user-1" } } };
      }
      if (url.includes("/rest/v1/profiles")) {
        return { body: [{ id: "auth-user-1", email: "student@example.edu", full_name: "Student Example", role: "student", status: "active" }] };
      }
      return { body: { id: 25, course_id: 1, status: "pending" } };
    }
  });
  await VS.session.login("student@example.edu", "correct-password");
  const request = await VS.sharedAuth.requestEnrollment(1);
  const rpcCall = calls[calls.length - 1];

  assert.equal(request.status, "pending");
  assert.equal(rpcCall.url, "https://project.supabase.co/rest/v1/rpc/request_course_enrollment");
  assert.equal(rpcCall.options.headers.Authorization, "Bearer remote-token");
  assert.deepEqual(JSON.parse(rpcCall.options.body), { p_course_id: 1 });
  assert.ok(stored.has("vs_shared_auth_v1"));
});

test("shared enrollment and account reviews use their RPC endpoints", async () => {
  const { VS, stored, calls } = createSharedAuth({
    fetchRoute: async url => {
      if (url.includes("/auth/v1/token?grant_type=password")) {
        return { body: { access_token: "remote-token", refresh_token: "remote-refresh", expires_in: 3600, user: { id: "teacher-uuid" } } };
      }
      if (url.includes("/rest/v1/profiles")) {
        return { body: [{ id: "teacher-uuid", email: "teacher@example.edu", full_name: "Teacher Example", role: "teacher", status: "active" }] };
      }
      return { body: { id: "9007199254740993", status: "approved" } };
    }
  });
  await VS.session.login("teacher@example.edu", "correct-password");

  await VS.sharedAuth.reviewEnrollment("9007199254740993", "approve", "");
  const enrollmentCall = calls[calls.length - 1];
  assert.equal(enrollmentCall.url, "https://project.supabase.co/rest/v1/rpc/review_course_enrollment");
  assert.deepEqual(JSON.parse(enrollmentCall.options.body), {
    p_enrollment_id: "9007199254740993",
    p_decision: "approve",
    p_reason: ""
  });

  await VS.sharedAuth.reviewStudentAccount("student-uuid", "approve");
  const accountCall = calls[calls.length - 1];
  assert.equal(accountCall.url, "https://project.supabase.co/rest/v1/rpc/review_shared_student_account");
  assert.deepEqual(JSON.parse(accountCall.options.body), {
    p_profile_id: "student-uuid",
    p_decision: "approve"
  });
  assert.ok(stored.has("vs_shared_auth_v1"));
});

test("shared lesson progress RPCs map records and keep the final lock request alive", async () => {
  const record = {
    student_id: "student-uuid",
    lesson_id: "12",
    first_read_percent: 75,
    first_visit_id: "visit-uuid",
    is_locked: true,
    first_read_at: "2026-12-31T09:00:00.000Z",
    locked_at: "2026-12-31T09:10:00.000Z",
    updated_at: "2026-12-31T09:10:00.000Z"
  };
  const { VS, calls } = createSharedAuth({
    fetchRoute: async url => {
      if (url.includes("/auth/v1/token?grant_type=password")) {
        return { body: { access_token: "remote-token", refresh_token: "remote-refresh", expires_in: 3600, user: { id: "student-uuid" } } };
      }
      if (url.includes("/rest/v1/profiles")) {
        return { body: [{ id: "student-uuid", email: "student@example.edu", full_name: "Student", role: "student", status: "active" }] };
      }
      return { body: url.endsWith("get_my_lesson_read_progress") ? [record] : record };
    }
  });
  await VS.session.login("student@example.edu", "correct-password");

  const records = await VS.sharedAuth.getLessonReadProgress(12);
  assert.equal(records[0].lessonId, "12");
  assert.equal(records[0].firstReadPercent, 75);
  assert.deepEqual(JSON.parse(calls[calls.length - 1].options.body), { p_lesson_id: "12" });

  await VS.sharedAuth.startLessonRead(12, "visit-uuid");
  assert.deepEqual(JSON.parse(calls[calls.length - 1].options.body), {
    p_lesson_id: "12",
    p_visit_id: "visit-uuid",
    p_legacy_percent: null
  });

  await VS.sharedAuth.updateLessonReadProgress(12, "visit-uuid", 75, true, true);
  const lockCall = calls[calls.length - 1];
  assert.equal(lockCall.options.keepalive, true);
  assert.deepEqual(JSON.parse(lockCall.options.body), {
    p_lesson_id: "12",
    p_visit_id: "visit-uuid",
    p_percent: 75,
    p_lock: true
  });
});

test("shared signup records a requested instructor role without granting it", async () => {
  const { VS, calls } = createSharedAuth({
    fetchRoute: async () => ({ body: { id: "teacher-auth-id", email: "teacher@example.edu" } })
  });

  const result = await VS.sharedAuth.signUp("Teacher", "teacher@example.edu", "password", "teacher");

  assert.equal(result.confirmationRequired, true);
  assert.equal(result.requestedRole, "teacher");
  assert.deepEqual(JSON.parse(calls[0].options.body), {
    email: "teacher@example.edu",
    password: "password",
    data: { full_name: "Teacher", requested_role: "teacher" }
  });
});

test("admin directory loads all shared profiles from the backend", async () => {
  const { VS, calls } = createSharedAuth({
    fetchRoute: async url => {
      if (url.includes("/auth/v1/token?grant_type=password")) {
        return { body: { access_token: "admin-token", refresh_token: "admin-refresh", expires_in: 3600, user: { id: "admin-uuid" } } };
      }
      if (url.includes("/rest/v1/profiles?select=id,email,full_name,role,status&id=eq.admin-uuid")) {
        return { body: [{ id: "admin-uuid", email: "admin@example.edu", full_name: "Admin Example", role: "admin", status: "active" }] };
      }
      return { body: [{ id: "student-uuid", email: "student@example.edu", full_name: "Student Example", role: "student", status: "active" }] };
    }
  });
  await VS.session.login("admin@example.edu", "correct-password");

  const profiles = await VS.sharedAuth.getAdminProfiles();
  const listCall = calls[calls.length - 1];

  assert.equal(profiles.length, 1);
  assert.equal(profiles[0].id, "student-uuid");
  assert.equal(listCall.url, "https://project.supabase.co/rest/v1/profiles?select=id,email,full_name,role,status&order=full_name.asc");
  assert.equal(listCall.options.headers.Authorization, "Bearer admin-token");
});

test("shared login refreshes a matching local user from the backend profile", async () => {
  const { VS, db } = createSharedAuth({
    users: [{ id: 7, name: "Old Student", email: "same@example.edu", password: "local-secret", role: "student", status: "pending" }],
    fetchRoute: async url => {
      if (url.includes("/auth/v1/token?grant_type=password")) {
        return { body: { access_token: "teacher-token", refresh_token: "teacher-refresh", expires_in: 3600, user: { id: "same-auth-id" } } };
      }
      return { body: [{ id: "same-auth-id", email: "same@example.edu", full_name: "Updated Teacher", role: "teacher", status: "active" }] };
    }
  });

  const session = await VS.session.login("same@example.edu", "backend-secret");

  assert.equal(session.role, "teacher");
  assert.equal(db.users[0].name, "Updated Teacher");
  assert.equal(db.users[0].role, "teacher");
  assert.equal(db.users[0].status, "active");
  assert.equal(db.users[0].password, "");
});

test("unconfigured mode keeps the existing local demo login", async () => {
  const { VS, wasLocalLoginCalled } = createSharedAuth({ configured: false, fetchRoute: async () => ({ body: {} }) });
  const session = await VS.session.login("student@vs.edu.vn", "123456");

  assert.deepEqual(JSON.parse(JSON.stringify(session)), { id: 1, role: "student" });
  assert.equal(wasLocalLoginCalled(), true);
});
