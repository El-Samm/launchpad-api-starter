import { test, before, after, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { startApp } from "./start-app.js";
import { resetBookings } from "../src/data.js";

let api;
before(async () => (api = await startApp()));
after(() => api.close());
beforeEach(() => resetBookings());

test("task 3: DELETE /api/bookings/1 removes it", async () => {
  const res = await fetch(`${api.url}/api/bookings/1`, { method: "DELETE" });
  assert.equal(res.status, 204);

  const list = await (await fetch(`${api.url}/api/bookings`)).json();
  assert.equal(list.length, 2);
  assert.equal(list.find((b) => b.id === 1), undefined);
});

test("task 3: DELETE a missing booking gives 404", async () => {
  const res = await fetch(`${api.url}/api/bookings/999`, { method: "DELETE" });
  assert.equal(res.status, 404);
  const body = await res.json();
  assert.equal(typeof body.error, "string");
});
