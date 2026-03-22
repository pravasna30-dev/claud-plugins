/**
 * Demo: Vulnerable API Endpoint
 * ─────────────────────────────────────────────
 * This file contains OWASP Top 10 vulnerabilities that the
 * security-guidance hook would flag:
 *
 *   - Command injection via child_process
 *   - SQL injection via string concatenation
 *   - XSS via unescaped template literals
 *   - Path traversal via unvalidated user input
 *   - Insecure deserialization
 *
 * The security-guidance hook fires automatically when you edit
 * files — no slash command needed.
 *
 * NOTE: This file is INTENTIONALLY insecure for demonstration.
 * See the "SECURE VERSIONS" section at the bottom for fixes.
 */

import { exec } from "child_process"; // intentionally insecure for demo
import { readFile } from "fs/promises";
import { join } from "path";

// VULNERABILITY: Command injection
// User input is passed directly to shell execution
export function pingHost(hostname: string): Promise<string> {
  return new Promise((resolve, reject) => {
    // An attacker could pass: "google.com; rm -rf /"
    exec(`ping -c 4 ${hostname}`, (error, stdout) => {
      if (error) reject(error);
      else resolve(stdout);
    });
  });
}

// VULNERABILITY: SQL injection
// String concatenation instead of parameterized queries
export async function searchUsers(
  db: any,
  searchTerm: string
): Promise<any[]> {
  // An attacker could pass: "'; DROP TABLE users; --"
  const query = `SELECT * FROM users WHERE name LIKE '%${searchTerm}%'`;
  return db.query(query);
}

// VULNERABILITY: Path traversal
// User input used in file path without sanitization
export async function getDocument(filename: string): Promise<string> {
  // An attacker could pass: "../../etc/passwd"
  const filepath = join("/app/documents", filename);
  return readFile(filepath, "utf-8");
}

// VULNERABILITY: XSS via template literal
// User input rendered in HTML without escaping
export function renderProfile(username: string, bio: string): string {
  // An attacker could set bio to: <script>alert('xss')</script>
  return `
    <div class="profile">
      <h1>${username}</h1>
      <p>${bio}</p>
    </div>
  `;
}

// VULNERABILITY: Insecure deserialization
// Deserializing untrusted data can lead to RCE
export function loadConfig(serializedData: string): any {
  // eval() on user-controlled data is extremely dangerous
  return eval("(" + serializedData + ")");
}

// VULNERABILITY: Hardcoded credentials
const DATABASE_CONFIG = {
  host: "prod-db.internal",
  user: "admin",
  password: "p@ssw0rd123!",
  database: "production",
};

/**
 * SECURE VERSIONS (what you should do instead):
 *
 * 1. Command injection: Use execFile() with argument array
 *    execFile('ping', ['-c', '4', hostname], ...)
 *
 * 2. SQL injection: Use parameterized queries
 *    db.query('SELECT * FROM users WHERE name LIKE ?', [`%${searchTerm}%`])
 *
 * 3. Path traversal: Validate and resolve path, check it's within allowed dir
 *    const resolved = path.resolve('/app/documents', filename);
 *    if (!resolved.startsWith('/app/documents/')) throw new Error('Invalid');
 *
 * 4. XSS: Use a template engine with auto-escaping or sanitize with DOMPurify
 *
 * 5. Deserialization: Use JSON.parse() instead of eval()
 *
 * 6. Credentials: Use environment variables or a secrets manager
 */

export { DATABASE_CONFIG };
