import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { setTimeout as wait } from "node:timers/promises";
import { startApp } from "./start-app.js";

let api;
before(async () => (api = await startApp()));
after(() => api.close());

test("task 5: CORS lets a front end on another address call the API", async () => {
  const res = await fetch(`${api.url}/api/health`, {
    headers: { Origin: "http://localhost:5173" },
  });
  assert.ok(
    res.headers.get("access-control-allow-origin"),
    "missing the Access-Control-Allow-Origin header"
  );
});

test("task 6: the logger prints the method and path of each request", async (t) => {
  const log = t.mock.method(console, "log", () => {});
  await fetch(`${api.url}/api/health`);
  await wait(20);
  const lines = log.mock.calls.map((call) => call.arguments.join(" "));
  assert.ok(
    lines.some((line) => line.includes("GET") && line.includes("/api/health")),
    "expected a console.log line with GET and /api/health"
  );
});

test("task 7: unknown routes give a 404 JSON error", async () => {
  const res = await fetch(`${api.url}/api/does-not-exist`);
  assert.equal(res.status, 404);
  assert.match(res.headers.get("content-type") ?? "", /json/, "send JSON, not HTML");
  const body = await res.json();
  assert.equal(typeof body.error, "string");
});
