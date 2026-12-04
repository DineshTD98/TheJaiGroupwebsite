import assert from "node:assert/strict";
import { once } from "node:events";
import { after, before, test } from "node:test";
import { createApp } from "../src/app.js";
import { hashAdminPassword, verifyAdminPassword } from "../src/auth/adminPassword.js";
import { createAdminToken } from "../src/routes/requireAdmin.js";

let server;
let origin;

before(async () => {
  server = createApp().listen(0);
  await once(server, "listening");
  origin = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  await new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
});

test("admin route uses the /tjg namespace", async () => {
  const response = await fetch(`${origin}/tjg/blogs/admin-verify`);
  assert.equal(response.status, 401);
  assert.deepEqual(await response.json(), { message: "A valid admin token is required" });
});

test("CORS allows the Vite loopback origin", async () => {
  const response = await fetch(`${origin}/tjg/health`, {
    method: "OPTIONS",
    headers: {
      origin: "http://127.0.0.1:5173",
      "access-control-request-method": "POST",
    },
  });
  assert.equal(response.status, 204);
  assert.equal(response.headers.get("access-control-allow-origin"), "http://127.0.0.1:5173");
});

test("admin token authorizes protected /tjg routes", async () => {
  const token = createAdminToken();
  const response = await fetch(`${origin}/tjg/blogs/admin-verify`, {
    headers: { "x-admin-token": token },
  });
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { authenticated: true });
});

test("admin password is stored as a salted hash", async () => {
  const password = "test-admin-password";
  const hash = await hashAdminPassword(password);
  assert.notEqual(hash, password);
  assert.equal(await verifyAdminPassword(password, hash), true);
  assert.equal(await verifyAdminPassword("wrong-password", hash), false);
});

