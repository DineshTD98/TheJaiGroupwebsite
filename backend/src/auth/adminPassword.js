import { randomBytes, scrypt as scryptCallback, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";

const scrypt = promisify(scryptCallback);
const SCRYPT_OPTIONS = { N: 32768, r: 8, p: 1, maxmem: 64 * 1024 * 1024 };
const SALT_BYTES = 16;
const KEY_BYTES = 64;

export async function hashAdminPassword(password) {
  const salt = randomBytes(SALT_BYTES);
  const key = await scrypt(password, salt, KEY_BYTES, SCRYPT_OPTIONS);
  return `scrypt-v1$${salt.toString("base64url")}$${Buffer.from(key).toString("base64url")}`;
}

export async function verifyAdminPassword(password, encodedHash) {
  if (typeof password !== "string" || typeof encodedHash !== "string") return false;
  const [version, saltText, keyText, extra] = encodedHash.split("$");
  if (version !== "scrypt-v1" || !saltText || !keyText || extra !== undefined) return false;

  const salt = Buffer.from(saltText, "base64url");
  const expectedKey = Buffer.from(keyText, "base64url");
  if (salt.length !== SALT_BYTES || expectedKey.length !== KEY_BYTES) return false;

  const actualKey = Buffer.from(await scrypt(password, salt, KEY_BYTES, SCRYPT_OPTIONS));
  return timingSafeEqual(actualKey, expectedKey);
}
