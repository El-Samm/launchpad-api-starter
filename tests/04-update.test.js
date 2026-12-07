import { test, before, after, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { startApp, sendJson } from "./start-app.js";
import { resetBookings } from "../src/data.js";

let api;
before(async () => (api = await startApp()));
after(() => api.close());
beforeEach(() => resetBookings());

test("task 4: PUT /api/bookings/1 changes the status", async () => {
  const res = await sendJson(`${api.url}/api/bookings/1`, "PUT", { status: "cancelled" });
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.status, "cancelled");
  assert.equal(body.name, "Wanjiru Kamau", "keep the other fields");
});

test("task 4: PUT with an unknown status gives 400", async () => {
  const res = await sendJson(`${api.url}/api/bookings/1`, "PUT", { status: "maybe" });
  assert.equal(res.status, 400);
  const body = await res.json();
  assert.equal(typeof body.error, "string");
});

test("task 4: PUT on a missing booking gives 404", async () => {
  const res = await sendJson(`${api.url}/api/bookings/999`, "PUT", { status: "done" });
  assert.equal(res.status, 404);
  const body = await res.json();
  assert.equal(typeof body.error, "string");
});
