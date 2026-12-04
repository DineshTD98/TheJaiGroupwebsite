import assert from "node:assert/strict";
import { once } from "node:events";
import { after, before, test } from "node:test";
import { createApp } from "../src/app.js";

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

test("admin route uses the /TJG namespace", async () => {
  const response = await fetch(`${origin}/TJG/blogs/admin-verify`);
  assert.equal(response.status, 401);
  assert.deepEqual(await response.json(), { message: "A valid admin token is required" });
});

test("admin login issues a token accepted by protected /TJG routes", async () => {
  const previousPassword = process.env.ADMIN_PASSWORD;
  process.env.ADMIN_PASSWORD = "test-admin-password";
  try {
    const login = await fetch(`${origin}/TJG/blogs/admin-login`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ password: "test-admin-password" }),
    });
    assert.equal(login.status, 200);
    const { token } = await login.json();
    assert.equal(typeof token, "string");

    const verification = await fetch(`${origin}/TJG/blogs/admin-verify`, {
      headers: { "x-admin-token": token },
    });
    assert.equal(verification.status, 200);
    assert.deepEqual(await verification.json(), { authenticated: true });
  } finally {
    if (previousPassword === undefined) delete process.env.ADMIN_PASSWORD;
    else process.env.ADMIN_PASSWORD = previousPassword;
  }
});

