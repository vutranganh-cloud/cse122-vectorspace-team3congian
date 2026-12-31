const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "..", "js", "modules", "lesson-progress.js"), "utf8");

function createProgressModule(initial = {}) {
  const localValues = new Map(Object.entries(initial));
  const sessionValues = new Map();
  let visitNumber = 0;
  const storage = values => ({
    getItem: key => values.has(key) ? values.get(key) : null,
    setItem: (key, value) => values.set(key, String(value)),
    removeItem: key => values.delete(key)
  });
  let user = { id: 1, role: "student" };
  let session = { id: 1, role: "student" };
  const window = {
    VS: {
      user: () => user,
      session: { get: () => session }
    },
    crypto: { randomUUID: () => `visit-${++visitNumber}` }
  };
  vm.runInNewContext(source, {
    window,
    localStorage: storage(localValues),
    sessionStorage: storage(sessionValues),
    Date,
    Math,
    Number,
    JSON,
    Error,
    encodeURIComponent
  });
  return {
    progress: window.VS.lessonProgress,
    localValues,
    setUser: (nextUser, nextSession = nextUser) => {
      user = nextUser;
      session = nextSession;
    }
  };
}

test("first-read percentage only increases during the first visit", async () => {
  const { progress } = createProgressModule();
  const identity = progress.resolveIdentity();
  const visit = await progress.begin(identity, 12);

  await visit.update(30);
  await visit.update(60);
  await visit.update(20);

  assert.equal(visit.snapshot().firstReadPercent, 60);
  assert.equal(visit.snapshot().isLocked, false);
});

test("saving while hidden does not lock the first visit", async () => {
  const { progress } = createProgressModule();
  const visit = await progress.begin(progress.resolveIdentity(), 12);

  await visit.update(60);
  const savedWhileHidden = await visit.update(60);
  const savedAfterReturning = await visit.update(75);

  assert.equal(savedWhileHidden.isLocked, false);
  assert.equal(savedAfterReturning.firstReadPercent, 75);
  assert.equal(savedAfterReturning.isLocked, false);
});

test("reopening after a finished visit keeps the locked percentage", async () => {
  const { progress } = createProgressModule();
  const identity = progress.resolveIdentity();
  const firstVisit = await progress.begin(identity, 12);
  await firstVisit.finish(75);

  const secondVisit = await progress.begin(identity, 12);
  const attemptedUpdate = await secondVisit.update(100);

  assert.equal(attemptedUpdate.firstReadPercent, 75);
  assert.equal(attemptedUpdate.isLocked, true);
});

test("separate students have isolated progress for the same lesson", async () => {
  const { progress, setUser } = createProgressModule();
  const studentOne = progress.resolveIdentity();
  const firstVisit = await progress.begin(studentOne, 12);
  await firstVisit.update(60);

  setUser({ id: 2, role: "student" });
  const studentTwo = progress.resolveIdentity();
  const secondVisit = await progress.begin(studentTwo, 12);
  await secondVisit.update(25);

  assert.equal((await progress.list(studentOne, [12])).get("12").firstReadPercent, 60);
  assert.equal((await progress.list(studentTwo, [12])).get("12").firstReadPercent, 25);
});

test("legacy unowned percentage migrates once as a locked record", async () => {
  const { progress, localValues, setUser } = createProgressModule({ "vs_lesson_read_12": "63" });
  const studentOne = progress.resolveIdentity();
  const record = (await progress.list(studentOne, [12])).get("12");

  assert.equal(record.firstReadPercent, 63);
  assert.equal(record.isLocked, true);
  assert.equal(localValues.has("vs_lesson_read_12"), false);

  setUser({ id: 2, role: "student" });
  assert.equal((await progress.list(progress.resolveIdentity(), [12])).has("12"), false);
});

test("switching lessons and returning never writes one lesson ID into another", async () => {
  const { progress } = createProgressModule();
  const identity = progress.resolveIdentity();
  const lessonA = await progress.begin(identity, 12);
  await lessonA.finish(55);
  const lessonB = await progress.begin(identity, 13);
  await lessonB.finish(15);

  const reopenedA = await progress.begin(identity, 12);
  const reopenedB = await progress.begin(identity, 13);
  assert.equal(reopenedA.snapshot().firstReadPercent, 55);
  assert.equal(reopenedB.snapshot().firstReadPercent, 15);
});

test("a second parallel visit locks the existing first visit", async () => {
  const { progress } = createProgressModule();
  const identity = progress.resolveIdentity();
  const firstTab = await progress.begin(identity, 12);
  await firstTab.update(40);

  const secondTab = await progress.begin(identity, 12);
  const attemptedUpdate = await firstTab.update(90);

  assert.equal(secondTab.snapshot().isLocked, true);
  assert.equal(attemptedUpdate.firstReadPercent, 40);
  assert.equal(attemptedUpdate.isLocked, true);
});
