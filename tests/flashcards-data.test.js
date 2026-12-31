const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const seedSource = fs.readFileSync(path.join(root, "js", "data.js"), "utf8");
const context = { window: {} };
vm.runInNewContext(seedSource, context);
const cards = context.window.VS_SEED.flashcards;
const legacyCards = cards.filter(card => card.id <= 14);
const addedCards = cards.filter(card => card.id > 14);
const topicCounts = {
  "Không gian vector & Không gian con": 10,
  "Tổ hợp tuyến tính, Tập sinh & Độc lập tuyến tính": 10,
  "Cơ sở, Số chiều & Tọa độ": 10,
  "Ánh xạ tuyến tính, Kernel, Image & Hạng–Số chiều": 12,
  "Ma trận biểu diễn, Đổi cơ sở & Hạng ma trận": 10,
  "Định thức, Khả nghịch & Hệ phương trình tuyến tính": 8,
  "Trị riêng, Vector riêng & Chéo hóa": 12,
  "Tích vô hướng, Trực giao, Gram–Schmidt & Phép chiếu": 8,
  "Ứng dụng nâng cao & Phân rã ma trận": 6
};

test("flashcard seed preserves the original 14 IDs and adds exactly 86 unique cards", () => {
  assert.equal(cards.length, 100);
  assert.deepEqual(Array.from(legacyCards, card => card.id), Array.from({ length: 14 }, (_, i) => i + 1));
  assert.deepEqual(Array.from(addedCards, card => card.id), Array.from({ length: 86 }, (_, i) => i + 15));
  const legacySnapshot = JSON.stringify(Array.from(legacyCards, ({ id, topic, term, def }) => ({ id, topic, term, def })));
  assert.equal(crypto.createHash("sha256").update(legacySnapshot).digest("hex"), "e7257fcf2022703e7e79a95294bb71399e7cca5a4e3e965c061ad30d7e10c22e");
  assert.equal(new Set(cards.map(card => card.id)).size, 100);
  assert.equal(new Set(cards.map(card => card.term.trim().toLocaleLowerCase())).size, 100);
  cards.forEach(card => {
    assert.ok(card.topic.trim());
    assert.ok(card.term.trim());
    assert.ok(card.def.trim());
    const text = `${card.term}\n${card.def}`;
    assert.equal((text.match(/\$/g) || []).length % 2, 0, `unbalanced LaTeX delimiter in card ${card.id}`);
    let braceDepth = 0;
    for (const character of text) {
      if (character === "{") braceDepth++;
      if (character === "}") braceDepth--;
      assert.ok(braceDepth >= 0, `unbalanced braces in card ${card.id}`);
    }
    assert.equal(braceDepth, 0, `unbalanced braces in card ${card.id}`);
  });
});

test("new flashcards match the requested topic and difficulty allocations", () => {
  for (const [topic, expectedCount] of Object.entries(topicCounts)) {
    assert.equal(addedCards.filter(card => card.topic === topic).length, expectedCount, topic);
  }
  assert.deepEqual(
    Object.fromEntries(["Khá", "Khó", "Rất khó"].map(level => [
      level, addedCards.filter(card => card.difficulty === level).length
    ])),
    { "Khá": 21, "Khó": 43, "Rất khó": 22 }
  );
});

test("JSON seed stays synchronized with the runtime flashcard dataset", () => {
  const jsonSeed = JSON.parse(fs.readFileSync(path.join(root, "assets", "data", "db.json"), "utf8"));
  assert.deepEqual(jsonSeed.flashcards, JSON.parse(JSON.stringify(cards)));
});

test("existing local databases receive missing seed cards without replacing saved cards", () => {
  const stored = new Map();
  const legacyDb = JSON.parse(JSON.stringify(context.window.VS_SEED));
  legacyDb.flashcards = legacyDb.flashcards.slice(0, 14);
  legacyDb.flashcards[0].def = "Dữ liệu tùy chỉnh cũ";
  legacyDb.users.find(user => user.id === 9).name = "TS. Lê Minh Anh";
  legacyDb.notifications[2].body = "TS. Lê Minh Anh đã trả lời câu hỏi “Hạng ma trận và số nghiệm…”.";
  legacyDb.activity[0].text = "TS. Lê Minh Anh giao bài tập “Khử Gauss nâng cao”";
  stored.set("vs_db_v1", JSON.stringify(legacyDb));

  const window = {};
  const apiContext = {
    window,
    localStorage: {
      getItem: key => stored.get(key) || null,
      setItem: (key, value) => stored.set(key, value),
      removeItem: key => stored.delete(key)
    },
    location: { href: "http://localhost/pages/flashcards.html" },
    URL,
    DOMParser: class {
      parseFromString(html) {
        return { body: { innerHTML: html, querySelectorAll: () => [] } };
      }
    }
  };
  window.VS_SEED = context.window.VS_SEED;
  vm.runInNewContext(fs.readFileSync(path.join(root, "js", "api.js"), "utf8"), apiContext);

  const upgraded = window.VS.store.init();
  assert.equal(upgraded.flashcards.length, 100);
  assert.equal(upgraded.flashcards[0].def, "Dữ liệu tùy chỉnh cũ");
  assert.equal(upgraded.users.find(user => user.id === 9).name, "ThS. Vũ Ngọc Chinh");
  assert.ok(upgraded.notifications[2].body.includes("ThS. Vũ Ngọc Chinh"));
  assert.ok(upgraded.activity.some(item => item.text.includes("ThS. Vũ Ngọc Chinh")));
  assert.equal(JSON.parse(stored.get("vs_db_v1")).flashcards.length, 100);
});
