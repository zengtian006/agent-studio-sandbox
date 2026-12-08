import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { createApp } from "../src/app.js";

let server;
let base;

before(async () => {
  server = createApp().listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  base = `http://127.0.0.1:${server.address().port}`;
});

after(() => server.close());

const login = (body) =>
  fetch(`${base}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

test("health check", async () => {
  const res = await fetch(`${base}/health`);
  assert.equal(res.status, 200);
});

test("valid credentials log in", async () => {
  const res = await login({ username: "alice", password: "wonderland" });
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { ok: true, user: "alice" });
});

test("wrong password is rejected", async () => {
  const res = await login({ username: "alice", password: "nope" });
  assert.equal(res.status, 401);
});

test("unknown user is rejected", async () => {
  const res = await login({ username: "mallory", password: "x" });
  assert.equal(res.status, 401);
});

test("missing fields are a bad request", async () => {
  const res = await login({ username: "alice" });
  assert.equal(res.status, 400);
});
