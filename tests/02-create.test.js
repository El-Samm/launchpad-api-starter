import { test, before, after, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { startApp, sendJson } from "./start-app.js";
import { resetBookings } from "../src/data.js";

let api;
before(async () => (api = await startApp()));
after(() => api.close());
beforeEach(() => resetBookings());

const good = {
  name: "Njeri Wambui",
  phone: "0798765432",
  service: "Cornrows",
  date: "2026-03-20",
};

test("task 2: POST /api/bookings creates a booking", async () => {
  const res = await sendJson(`${api.url}/api/bookings`, "POST", good);
  assert.equal(res.status, 201);
  const body = await res.json();
  assert.equal(body.name, "Njeri Wambui");
  assert.equal(body.status, "booked", "new bookings start as booked");
  assert.equal(typeof body.id, "number");

  const list = await (await fetch(`${api.url}/api/bookings`)).json();
  assert.equal(list.length, 4, "the new booking should be in the list");
});

test("task 2: POST accepts a 2547XXXXXXXX phone number", async () => {
  const res = await sendJson(`${api.url}/api/bookings`, "POST", { ...good, phone: "254798765432" });
  assert.equal(res.status, 201);
});

test("task 2: POST without a name gives 400", async () => {
  const res = await sendJson(`${api.url}/api/bookings`, "POST", { ...good, name: "" });
  assert.equal(res.status, 400);
  const body = await res.json();
  assert.equal(typeof body.error, "string");
});

test("task 2: POST without a phone gives 400", async () => {
  const { phone, ...noPhone } = good;
  const res = await sendJson(`${api.url}/api/bookings`, "POST", noPhone);
  assert.equal(res.status, 400);
  const body = await res.json();
  assert.equal(typeof body.error, "string");
});

test("task 2: POST with a phone that is not Kenyan gives 400", async () => {
  for (const phone of ["12345", "0812345678", "07123456789", "+1 555 0100", "07ABCDEFGH"]) {
    const res = await sendJson(`${api.url}/api/bookings`, "POST", { ...good, phone });
    assert.equal(res.status, 400, `${phone} should be rejected`);
  }
  const list = await (await fetch(`${api.url}/api/bookings`)).json();
  assert.equal(list.length, 3, "bad bookings must not be saved");
});
