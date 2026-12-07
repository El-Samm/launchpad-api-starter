import { test, before, after, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { startApp } from "./start-app.js";
import { resetBookings } from "../src/data.js";

let api;
before(async () => (api = await startApp()));
after(() => api.close());
beforeEach(() => resetBookings());

test("task 1: GET /api/bookings/2 returns that booking", async () => {
  const res = await fetch(`${api.url}/api/bookings/2`);
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.id, 2);
  assert.equal(body.name, "Achieng Otieno");
});

test("task 1: GET /api/bookings/999 gives 404 with an error message", async () => {
  const res = await fetch(`${api.url}/api/bookings/999`);
  assert.equal(res.status, 404);
  assert.match(res.headers.get("content-type") ?? "", /json/, "send JSON, not HTML");
  const body = await res.json();
  assert.equal(typeof body.error, "string");
});
