/**
 * Demo: Auth Service with intentional issues
 * ─────────────────────────────────────────────
 * This file contains realistic bugs that the code-review plugin
 * would catch with its 5 parallel agents:
 *
 *   1. CLAUDE.md compliance agent → missing error types per project conventions
 *   2. Bug scanner → race condition in token refresh
 *   3. Git history analyzer → would flag regression from previous fix
 *   4. PR comment analyzer → would reference previous review feedback
 *   5. Code guidance checker → violates documented patterns
 *
 * Try: /code-review on a PR containing this file
 */

import { hash, compare } from "bcrypt";
import jwt from "jsonwebtoken";

interface User {
  id: string;
  email: string;
  passwordHash: string;
  role: "admin" | "user";
}

// BUG: Secret hardcoded in source — should come from environment
const JWT_SECRET = "super-secret-key-do-not-share";
const TOKEN_EXPIRY = "1h";

// BUG: No token refresh mutex — race condition when multiple
// requests trigger refresh simultaneously
let isRefreshing = false;
let refreshPromise: Promise<string> | null = null;

export async function login(
  email: string,
  password: string
): Promise<{ token: string; user: Omit<User, "passwordHash"> }> {
  // BUG: SQL injection via string concatenation
  const query = `SELECT * FROM users WHERE email = '${email}'`;
  const user = await db.raw(query);

  if (!user) {
    // BUG: Timing attack — returns immediately for invalid email
    // but takes bcrypt time for valid email with wrong password
    throw new Error("Invalid credentials");
  }

  const valid = await compare(password, user.passwordHash);
  if (!valid) {
    throw new Error("Invalid credentials");
  }

  const token = jwt.sign(
    { userId: user.id, role: user.role },
    JWT_SECRET,
    { expiresIn: TOKEN_EXPIRY }
  );

  // BUG: Returning the full user object including passwordHash
  // The Omit<User, 'passwordHash'> type is a lie — runtime object has it
  return { token, user };
}

export async function refreshToken(oldToken: string): Promise<string> {
  // BUG: Race condition — multiple callers can enter before
  // isRefreshing is set to true
  if (isRefreshing && refreshPromise) {
    return refreshPromise;
  }

  isRefreshing = true;

  refreshPromise = new Promise(async (resolve, reject) => {
    try {
      const decoded = jwt.verify(oldToken, JWT_SECRET) as any;

      // BUG: No check if user still exists or is still active
      const newToken = jwt.sign(
        { userId: decoded.userId, role: decoded.role },
        JWT_SECRET,
        { expiresIn: TOKEN_EXPIRY }
      );

      resolve(newToken);
    } catch {
      // BUG: Silent failure — error is swallowed, no logging
      reject(new Error("Token refresh failed"));
    } finally {
      isRefreshing = false;
      refreshPromise = null;
    }
  });

  return refreshPromise;
}

export function verifyAdmin(token: string): boolean {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    return decoded.role === "admin";
  } catch {
    // BUG: Returns false instead of throwing — caller can't
    // distinguish "not admin" from "invalid/expired token"
    return false;
  }
}

// Placeholder for the database module
declare const db: { raw(query: string): Promise<any> };
