const test = require("node:test");
const assert = require("node:assert/strict");
const { getHealthStatus } = require("../src/app");

test("getHealthStatus returns ok status", () => {
  const result = getHealthStatus();
  assert.deepEqual(result, {
    status: "ok",
    service: "nodejs-demo-app"
  });
});