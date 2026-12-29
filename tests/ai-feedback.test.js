const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "..", "js", "modules", "ai-feedback.js"), "utf8");

function createFeedbackModule() {
  const values = new Map();
  const window = { VS: { sleep: async () => {} } };
  const localStorage = {
    getItem: (key) => values.has(key) ? values.get(key) : null,
    setItem: (key, value) => values.set(key, value)
  };
  vm.runInNewContext(source, { window, localStorage, Set, String, Number, Math, Error });
  return { api: window.VS.aiFeedback, values };
}

test("validates minimum and maximum answer length", () => {
  const { api } = createFeedbackModule();
  const question = { id: 1 };
  assert.match(api.validate(question, "short answer"), /ít nhất 40 ký tự/);
  assert.equal(api.validate(question, "x".repeat(40)), "");
  assert.match(api.validate(question, "x".repeat(5001)), /vượt quá giới hạn/);
});

test("returns transparent, non-scoring feedback from question hints", async () => {
  const { api } = createFeedbackModule();
  const question = { id: 3, hints: ["Định thức det A = ad - bc.", "A khả nghịch khi det A khác 0."] };
  const result = await api.analyze(question, "Tính định thức det A theo công thức ad trừ bc. A khả nghịch vì det A khác không.");

  assert.equal(result.demo, true);
  assert.equal(result.strengths.length, 2);
  assert.equal(result.missingPoints.length, 0);
  assert.match(result.explanation, /không phải AI hiểu ngữ nghĩa/);
  assert.equal(Object.hasOwn(result, "score"), false);
});

test("persists feedback separately per user and question", async () => {
  const { api } = createFeedbackModule();
  const question = { id: 3, hints: ["Định thức det A = ad - bc."] };
  const feedback = await api.analyze(question, "Tính định thức det A theo công thức ad trừ bc.");
  const record = {
    questionId: question.id,
    answerSnapshot: "Tính định thức det A theo công thức ad trừ bc.",
    feedback,
    status: "pending"
  };

  api.save(record, 27);
  assert.equal(api.load(question.id, 27).status, "pending");
  assert.equal(api.load(question.id, 28), null);
});
