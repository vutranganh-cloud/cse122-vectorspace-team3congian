const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const apiSource = fs.readFileSync(path.join(__dirname, "..", "js", "api.js"), "utf8");

function createApi({ baseUrl = "https://demo.mockapi.io", fetchRoute } = {}) {
  const window = {
    VS_SHARED_CONFIG: baseUrl ? { mockApiBaseUrl: baseUrl } : {}
  };
  const context = {
    window,
    localStorage: {
      getItem: () => null,
      setItem: () => {},
      removeItem: () => {}
    },
    URL,
    fetch: async (url, options) => {
      const result = await fetchRoute(url, options);
      return {
        ok: result.status >= 200 && result.status < 300,
        status: result.status,
        text: async () => result.body === undefined ? "" : JSON.stringify(result.body)
      };
    }
  };
  vm.runInNewContext(apiSource, context);
  return window.VS.mockApi;
}

test("MockAPI list requests the configured resource and returns JSON records", async () => {
  let request;
  const mockApi = createApi({
    fetchRoute: async (url, options) => {
      request = { url, options };
      return { status: 200, body: [{ id: "1", studentName: "Demo" }] };
    }
  });

  const records = await mockApi.list("classStats");

  assert.equal(request.url, "https://demo.mockapi.io/classStats");
  assert.equal(request.options.headers.Accept, "application/json");
  assert.deepEqual(JSON.parse(JSON.stringify(records)), [{ id: "1", studentName: "Demo" }]);
});

test("MockAPI list reports missing configuration and invalid resource names", async () => {
  const unconfigured = createApi({ baseUrl: "", fetchRoute: async () => { throw new Error("should not fetch"); } });
  await assert.rejects(() => unconfigured.list("classStats"), /Chưa cấu hình URL MockAPI/);

  const configured = createApi({ fetchRoute: async () => { throw new Error("should not fetch"); } });
  await assert.rejects(() => configured.list("../users"), /Tên resource MockAPI không hợp lệ/);
});

test("MockAPI list surfaces HTTP errors and rejects non-array responses", async () => {
  const failed = createApi({ fetchRoute: async () => ({ status: 404, body: { message: "Resource not found" } }) });
  await assert.rejects(() => failed.list("classStats"), /Resource not found/);

  const invalid = createApi({ fetchRoute: async () => ({ status: 200, body: { records: [] } }) });
  await assert.rejects(() => invalid.list("classStats"), /phải trả về một danh sách JSON/);
});
