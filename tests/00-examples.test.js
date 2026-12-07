// These test the example routes that are already done. They should pass
// from the start. If they fail, something in your setup is wrong.
import { test, before, after, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { startApp } from "./start-app.js";
import { resetBookings } from "../src/data.js";

let api;
before(async () => (api = await startApp()));
after(() => api.close());
beforeEach(() => resetBookings());

test("example: GET /api/health says ok", async () => {
  const res = await fetch(`${api.url}/api/health`);
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { status: "ok" });
});

test("example: GET /api/bookings lists the 3 seeded bookings", async () => {
  const res = await fetch(`${api.url}/api/bookings`);
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.length, 3);
  assert.equal(body[0].name, "Wanjiru Kamau");
});
