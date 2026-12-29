const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "..", "js", "modules", "enrollments.js"), "utf8");

function createSharedEnrollmentModule(user, sharedAuth) {
  const db = {
    courses: [{ id: 1, code: "CSE122", title: "Đại số tuyến tính", lecturerId: 9, status: "active", students: 42 }],
    users: [{ id: 1, email: user.email, name: user.name, role: user.role, status: user.status }],
    enrollments: []
  };
  const window = {
    VS: {
      db: () => db,
      user: () => user,
      session: { get: () => ({ id: user.id, authId: user.authId, role: user.role, status: user.status }) },
      sharedAuth,
      uid: () => 1,
      now: () => "2026-12-28T15:00:00Z",
      save: () => {}
    }
  };
  const localStorage = { setItem() {} };
  vm.runInNewContext(source, { window, localStorage });
  return { api: window.VS.enrollments, db };
}

test("shared requests map server profiles into the instructor view", async () => {
  const sharedAuth = {
    isConfigured: () => true,
    hasSession: () => true,
    getManagedCourseIds: async () => [{ course_id: 1 }],
    getManagerRequests: async () => [{
      id: 17,
      course_id: 1,
      student_id: "student-uuid",
      status: "pending",
      requested_at: "2026-12-28T14:00:00Z",
      reviewed_at: null,
      reviewed_by: null,
      rejection_reason: ""
    }],
    getProfiles: async ids => [{ id: ids[0], full_name: "Student Example", email: "student@example.edu" }]
  };
  const { api } = createSharedEnrollmentModule({
    id: 9, authId: "teacher-uuid", email: "teacher@example.edu", name: "Teacher Example", role: "teacher", status: "active"
  }, sharedAuth);

  await api.refreshManagerRequests();
  const requests = api.listForManager();

  assert.equal(requests.length, 1);
  assert.equal(requests[0].student.name, "Student Example");
  assert.equal(api.managedCourses()[0].code, "CSE122");
});

test("shared student requests call the backend and refresh the student's status", async () => {
  let requests = [];
  const sharedAuth = {
    isConfigured: () => true,
    hasSession: () => true,
    getCurrentStudentRequests: async () => requests
  };
  sharedAuth.requestEnrollment = async () => {
    const record = {
      id: 21,
      course_id: 1,
      student_id: "student-uuid",
      status: "pending",
      requested_at: "2026-12-28T15:00:00Z",
      reviewed_at: null,
      reviewed_by: null,
      rejection_reason: ""
    };
    requests = [record];
    return record;
  };
  const { api, db } = createSharedEnrollmentModule({
    id: 1, authId: "student-uuid", email: "student@example.edu", name: "Student Example", role: "student", status: "active"
  }, sharedAuth);

  const request = await api.request(1);

  assert.equal(request.status, "pending");
  assert.equal(api.getForStudent(1, "student-uuid").status, "pending");
  assert.equal(db.enrollments.length, 0);
});
