import crypto from "node:crypto";

const adminTokens = new Map();
const ADMIN_TOKEN_TTL_MS = 8 * 60 * 60 * 1000;

export function createAdminToken() {
  const now = Date.now();
  for (const [token, expiresAt] of adminTokens) {
    if (expiresAt <= now) adminTokens.delete(token);
  }
  const token = crypto.randomBytes(32).toString("hex");
  adminTokens.set(token, now + ADMIN_TOKEN_TTL_MS);
  return token;
}

export function requireAdmin(req, res, next) {
  const token = req.get("x-admin-token");
  const expiresAt = token ? adminTokens.get(token) : undefined;
  if (!expiresAt || expiresAt <= Date.now()) {
    if (token) adminTokens.delete(token);
    res.status(401).json({ message: "A valid admin token is required" });
    return;
  }
  next();
}
