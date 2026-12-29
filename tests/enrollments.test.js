const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "..", "js", "modules", "enrollments.js"), "utf8");

function createEnrollmentModule(initialUser) {
  const db = {
    courses: [
      { id: 1, lecturerId: 9, status: "active", students: 10 },
      { id: 2, lecturerId: 10, status: "active", students: 2 },
      { id: 3, lecturerId: 9, status: "draft", students: 0 }
    ],
    users: [
      { id: 1, role: "student", status: "active" },
      { id: 2, role: "student", status: "locked" },
      { id: 9, role: "teacher", status: "active" },
      { id: 10, role: "teacher", status: "active" },
      { id: 11, role: "admin", status: "active" }
    ],
    enrollments: []
  };
  const stored = new Map();
  let storageAvailable = true;
  let user = initialUser;
  const window = {
    VS: {
      db: () => db,
      user: () => user,
      now: () => "2026-12-28 12:00",
      uid: (collection) => Math.max(0, ...db[collection].map((item) => item.id)) + 1
    }
  };
  const localStorage = {
    getItem: (key) => stored.get(key) || null,
    setItem: (key, value) => {
      if (!storageAvailable) throw new Error("storage full");
      stored.set(key, value);
    }
  };
  vm.runInNewContext(source, { window, localStorage });
  return {
    api: window.VS.enrollments,
    db,
    stored,
    setUser: (next) => { user = next; },
    setStorageAvailable: (available) => { storageAvailable = available; }
  };
}

test("students can request active courses once while a request is pending", () => {
  const { api, db } = createEnrollmentModule({ id: 1, role: "student", status: "active" });
  const first = api.request(1);
  assert.equal(first.status, "pending");
  assert.equal(db.enrollments.length, 1);
  assert.throws(() => api.request(1), /đang chờ/);
});

test("only the course lecturer can approve and approval updates its roster count", () => {
  const { api, db, setUser, stored } = createEnrollmentModule({ id: 1, role: "student", status: "active" });
  const request = api.request(1);

  setUser({ id: 10, role: "teacher", status: "active" });
  assert.throws(() => api.review(request.id, "approve"), /mình phụ trách/);
  setUser({ id: 9, role: "teacher", status: "active" });
  const approved = api.review(request.id, "approve");

  assert.equal(approved.status, "approved");
  assert.equal(db.courses[0].students, 11);
  assert.equal(JSON.parse(stored.get("vs_db_v1")).enrollments[0].status, "approved");
});

test("instructors only list their own course requests while admins can list all", () => {
  const { api, setUser } = createEnrollmentModule({ id: 1, role: "student", status: "active" });
  api.request(1);
  api.request(2);

  setUser({ id: 9, role: "teacher", status: "active" });
  assert.deepEqual(Array.from(api.listForManager(), item => item.courseId), [1]);
  setUser({ id: 11, role: "admin", status: "active" });
  assert.deepEqual(Array.from(api.listForManager(), item => item.courseId).sort(), [1, 2]);
});

test("inactive students and non-active courses cannot request enrollment", () => {
  const { api, setUser } = createEnrollmentModule({ id: 2, role: "student", status: "locked" });
  assert.throws(() => api.request(1), /tài khoản hoạt động/);

  setUser({ id: 1, role: "student", status: "active" });
  assert.throws(() => api.request(3), /chưa mở ghi danh/);
});

test("rejection can be retried and reviewer actions persist", () => {
  const { api, db, setUser, stored } = createEnrollmentModule({ id: 1, role: "student", status: "active" });
  const request = api.request(1);
  setUser({ id: 9, role: "teacher", status: "active" });
  api.review(request.id, "reject", "Thiếu thông tin lớp.");
  assert.equal(db.enrollments[0].rejectionReason, "Thiếu thông tin lớp.");
  setUser({ id: 1, role: "student", status: "active" });
  const retried = api.request(1);

  assert.equal(db.enrollments.length, 1);
  assert.equal(retried.status, "pending");
  assert.equal(retried.rejectionReason, undefined);
  assert.ok(stored.has("vs_db_v1"));
});

test("failed persistence rolls back the enrollment mutation", () => {
  const { api, db, setStorageAvailable } = createEnrollmentModule({ id: 1, role: "student", status: "active" });
  setStorageAvailable(false);

  assert.throws(() => api.request(1), /Không thể lưu yêu cầu ghi danh/);
  assert.equal(db.enrollments.length, 0);
});
