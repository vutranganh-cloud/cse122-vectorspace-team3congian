const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "..", "js", "modules", "shared-auth.js"), "utf8");

function createSharedAuth({ configured = true, fetchRoute } = {}) {
  const stored = new Map();
  const calls = [];
  const db = { users: [] };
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

test("shared mode does not allow self-registration as an instructor", async () => {
  const { VS, calls } = createSharedAuth({ fetchRoute: async () => ({ body: {} }) });
  await assert.rejects(() => VS.sharedAuth.signUp("Teacher", "teacher@example.edu", "password", "teacher"), /cấp quyền bởi quản trị viên/);
  assert.equal(calls.length, 0);
});

test("unconfigured mode keeps the existing local demo login", async () => {
  const { VS, wasLocalLoginCalled } = createSharedAuth({ configured: false, fetchRoute: async () => ({ body: {} }) });
  const session = await VS.session.login("student@vs.edu.vn", "123456");

  assert.deepEqual(JSON.parse(JSON.stringify(session)), { id: 1, role: "student" });
  assert.equal(wasLocalLoginCalled(), true);
});
