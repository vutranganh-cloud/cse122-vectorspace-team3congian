const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const apiSource = fs.readFileSync(path.join(root, "js", "api.js"), "utf8");
const seedSource = fs.readFileSync(path.join(root, "js", "data.js"), "utf8");

function createApi() {
  const stored = new Map();
  const window = {};
  const context = {
    window,
    localStorage: {
      getItem: key => stored.get(key) || null,
      setItem: (key, value) => stored.set(key, value),
      removeItem: key => stored.delete(key)
    },
    location: { href: "http://localhost/pages/settings.html" },
    URL,
    DOMParser: class {
      parseFromString(html) {
        return { body: { innerHTML: html, querySelectorAll: () => [] } };
      }
    }
  };
  vm.runInNewContext(seedSource, context);
  vm.runInNewContext(apiSource, context);
  return { VS: window.VS, seed: window.VS_SEED, stored };
}

test("initializing an older local database adds an empty enrollments collection", () => {
  const { VS, seed, stored } = createApi();
  const legacyDb = JSON.parse(JSON.stringify(seed));
  delete legacyDb.enrollments;
  stored.set("vs_db_v1", JSON.stringify(legacyDb));

  const enrollments = VS.store.init().enrollments;
  assert.ok(Array.isArray(enrollments));
  assert.equal(enrollments.length, 0);
});

test("older backups without enrollment data remain importable", () => {
  const { VS, seed } = createApi();
  const legacyBackup = JSON.parse(JSON.stringify(seed));
  delete legacyBackup.enrollments;

  const imported = VS.backup.parse(JSON.stringify(legacyBackup));
  assert.equal(imported.data.enrollments.length, 0);
});
