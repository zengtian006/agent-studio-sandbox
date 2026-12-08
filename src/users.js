import { createHash, timingSafeEqual } from "node:crypto";

// Demo users only. Passwords are stored as SHA-256 for the sake of the example.
const hash = (s) => createHash("sha256").update(s).digest();

const USERS = new Map([
  ["alice", hash("wonderland")],
  ["bob", hash("builder")],
]);

export function checkPassword(username, password) {
  const stored = USERS.get(username);
  if (!stored) return false;
  return timingSafeEqual(stored, hash(password));
}
