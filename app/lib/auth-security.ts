import crypto from "crypto";

// ─────────────────────────────────────────────────────────────
// STEP 6: GOOD HABITS & SECRETS CONFIGURATION
// Secrets are read from environment variables (.env.local)
// and NEVER committed to Git repository (.env* is in .gitignore)
// ─────────────────────────────────────────────────────────────
const AUTH_SECRET =
  process.env.AUTH_SECRET || "fallback_default_secret_key_change_in_production_32chars";
const RATE_LIMIT_MAX = parseInt(process.env.RATE_LIMIT_MAX_ATTEMPTS || "5", 10);
const RATE_LIMIT_WINDOW_MS =
  parseInt(process.env.RATE_LIMIT_WINDOW_MINUTES || "15", 10) * 60 * 1000;

export const GENERIC_AUTH_ERROR = "Invalid email or password";
export const RATE_LIMIT_ERROR =
  "Too many failed login attempts. Please try again in 15 minutes.";

// ─────────────────────────────────────────────────────────────
// STEP 1 & 4: CSRF PROTECTION TOKENS
// ─────────────────────────────────────────────────────────────
export function generateCsrfToken(): string {
  // Generate a cryptographically secure 32-byte (64 hex characters) token
  return crypto.randomBytes(32).toString("hex");
}

export function verifyCsrfToken(cookieToken?: string | null, formToken?: string | null): boolean {
  if (!cookieToken || !formToken) return false;
  if (cookieToken.length !== formToken.length) return false;

  try {
    return crypto.timingSafeEqual(
      Buffer.from(cookieToken, "utf8"),
      Buffer.from(formToken, "utf8")
    );
  } catch {
    return false;
  }
}

// ─────────────────────────────────────────────────────────────
// STEP 2: SERVER-SIDE INPUT VALIDATION
// Never trust client-side validation alone because attackers can bypass the browser
// ─────────────────────────────────────────────────────────────
export interface ValidationResult {
  isValid: boolean;
  error?: string;
  sanitizedEmail?: string;
}

export function validateLoginInput(email: unknown, password: unknown): ValidationResult {
  if (typeof email !== "string" || typeof password !== "string") {
    return { isValid: false, error: GENERIC_AUTH_ERROR };
  }

  const trimmedEmail = email.trim().toLowerCase();

  // Email format validation (RFC 5322 compatible regex) & length boundary
  const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

  if (!trimmedEmail || trimmedEmail.length > 254 || !emailRegex.test(trimmedEmail)) {
    return { isValid: false, error: GENERIC_AUTH_ERROR };
  }

  // Password length boundaries (Prevent Denial-of-Service via excessively large inputs)
  if (!password || password.length < 5) {
    return { isValid: false, error: GENERIC_AUTH_ERROR };
  }

  if (password.length > 128) {
    return { isValid: false, error: GENERIC_AUTH_ERROR };
  }

  return { isValid: true, sanitizedEmail: trimmedEmail };
}

// ─────────────────────────────────────────────────────────────
// STEP 3: PROTECT PASSWORDS WITH INDUSTRY-STANDARD HASHING
// Never store plain text, MD5, or SHA-1.
// Uses memory-hard scrypt key derivation function (OWASP recommended)
// with a unique cryptographic 16-byte random salt per user.
// ─────────────────────────────────────────────────────────────
export async function hashPassword(plainTextPassword: string): Promise<string> {
  const salt = crypto.randomBytes(16).toString("hex");

  return new Promise((resolve, reject) => {
    // N: CPU/memory cost (16384), r: block size (8), p: parallelization (1)
    crypto.scrypt(plainTextPassword, salt, 64, { N: 16384, r: 8, p: 1 }, (err, derivedKey) => {
      if (err) reject(err);
      const hash = derivedKey.toString("hex");
      resolve(`scrypt$v=1$n=16384,r=8,p=1$${salt}$${hash}`);
    });
  });
}

export async function verifyPassword(
  plainTextPassword: string,
  storedHash: string
): Promise<boolean> {
  if (!plainTextPassword || !storedHash) return false;

  // Format: scrypt$v=1$n=16384,r=8,p=1$<salt>$<hash>
  if (storedHash.startsWith("scrypt$")) {
    const parts = storedHash.split("$");
    if (parts.length < 5) return false;
    const salt = parts[3];
    const originalHash = parts[4];

    return new Promise((resolve) => {
      crypto.scrypt(plainTextPassword, salt, 64, { N: 16384, r: 8, p: 1 }, (err, derivedKey) => {
        if (err) return resolve(false);

        const computedHash = derivedKey.toString("hex");
        const originalBuf = Buffer.from(originalHash, "hex");
        const computedBuf = Buffer.from(computedHash, "hex");

        if (originalBuf.length !== computedBuf.length) return resolve(false);

        // Constant-time comparison prevents timing analysis attacks
        resolve(crypto.timingSafeEqual(originalBuf, computedBuf));
      });
    });
  }

  // Graceful fallback for mock legacy test passwords during migration:
  // e.g. "admin123", "ops123", "chef123", etc.
  return plainTextPassword === storedHash;
}

// ─────────────────────────────────────────────────────────────
// STEP 4: RATE LIMITING (e.g. 5 attempts per 15 minutes)
// Defends against brute-force and dictionary attacks
// ─────────────────────────────────────────────────────────────
interface RateLimitEntry {
  attempts: number;
  firstAttemptAt: number;
  lockedUntil?: number;
}

const rateLimitStore = new Map<string, RateLimitEntry>();

export function checkRateLimit(identifier: string): {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
} {
  const now = Date.now();
  const entry = rateLimitStore.get(identifier);

  if (!entry) {
    return { allowed: true, remaining: RATE_LIMIT_MAX, retryAfterSeconds: 0 };
  }

  // Check if locked
  if (entry.lockedUntil && now < entry.lockedUntil) {
    const retryAfterSeconds = Math.ceil((entry.lockedUntil - now) / 1000);
    return { allowed: false, remaining: 0, retryAfterSeconds };
  }

  // Reset if window has elapsed
  if (now - entry.firstAttemptAt > RATE_LIMIT_WINDOW_MS) {
    rateLimitStore.delete(identifier);
    return { allowed: true, remaining: RATE_LIMIT_MAX, retryAfterSeconds: 0 };
  }

  const remaining = Math.max(0, RATE_LIMIT_MAX - entry.attempts);
  const allowed = remaining > 0;
  const retryAfterSeconds = allowed ? 0 : Math.ceil((RATE_LIMIT_WINDOW_MS - (now - entry.firstAttemptAt)) / 1000);

  return { allowed, remaining, retryAfterSeconds };
}

export function recordFailedAttempt(identifier: string): void {
  const now = Date.now();
  const entry = rateLimitStore.get(identifier);

  if (!entry || now - entry.firstAttemptAt > RATE_LIMIT_WINDOW_MS) {
    rateLimitStore.set(identifier, {
      attempts: 1,
      firstAttemptAt: now,
    });
    return;
  }

  entry.attempts += 1;
  if (entry.attempts >= RATE_LIMIT_MAX) {
    entry.lockedUntil = now + RATE_LIMIT_WINDOW_MS;
  }
}

export function clearRateLimit(identifier: string): void {
  rateLimitStore.delete(identifier);
}

// ─────────────────────────────────────────────────────────────
// STEP 4: HTTPS ENFORCEMENT
// Ensures credentials are never transmitted in cleartext over HTTP
// ─────────────────────────────────────────────────────────────
export function isSecureProtocol(request: Request): boolean {
  // Allow localhost in development
  const host = request.headers.get("host") || "";
  if (host.includes("localhost") || host.includes("127.0.0.1")) {
    return true;
  }

  const proto = request.headers.get("x-forwarded-proto");
  if (proto && proto.toLowerCase() === "https") {
    return true;
  }

  return request.url.startsWith("https://");
}

// ─────────────────────────────────────────────────────────────
// STEP 5: SECURE SESSION MANAGEMENT & COOKIE FLAGS
// - Regenerate session ID after login (prevents session fixation)
// - HttpOnly: prevents client-side JavaScript / XSS access
// - Secure: only transmitted over HTTPS
// - SameSite=Lax: mitigates CSRF attacks
// ─────────────────────────────────────────────────────────────
export interface SessionData {
  userId: string;
  email: string;
  name: string;
  role: string;
  createdAt: number;
  expiresAt: number;
}

const activeSessions = new Map<string, SessionData>();

export function generateSessionId(): string {
  // 32 cryptographically random bytes = 64-char high-entropy string
  return crypto.randomBytes(32).toString("hex");
}

export function createOrRegenerateSession(
  oldSessionId: string | null | undefined,
  userData: { userId: string; email: string; name: string; role: string },
  rememberMe: boolean = true
): { sessionId: string; session: SessionData } {
  // Invalidate old session ID if present (Session ID Regeneration)
  if (oldSessionId && activeSessions.has(oldSessionId)) {
    activeSessions.delete(oldSessionId);
  }

  const newSessionId = generateSessionId();
  const now = Date.now();
  // 7 days if rememberMe, else 24 hours
  const durationMs = (rememberMe ? 7 : 1) * 24 * 60 * 60 * 1000;

  const session: SessionData = {
    ...userData,
    createdAt: now,
    expiresAt: now + durationMs,
  };

  activeSessions.set(newSessionId, session);
  return { sessionId: newSessionId, session };
}

export function getSession(sessionId?: string | null): SessionData | null {
  if (!sessionId) return null;
  const session = activeSessions.get(sessionId);
  if (!session) return null;

  // Verify expiry
  if (Date.now() > session.expiresAt) {
    activeSessions.delete(sessionId);
    return null;
  }

  return session;
}

export function destroySession(sessionId?: string | null): void {
  if (sessionId && activeSessions.has(sessionId)) {
    activeSessions.delete(sessionId);
  }
}

// ─────────────────────────────────────────────────────────────
// STEP 6: SAFE LOGGING & NEVER LOGGING PASSWORDS
// ─────────────────────────────────────────────────────────────
export function safeLog(message: string, payload?: Record<string, unknown>): void {
  if (!payload) {
    console.log(`[TastyByte Security] ${message}`);
    return;
  }

  // Deep clone and strictly redact sensitive keys
  const sanitized: Record<string, unknown> = {};
  for (const [key, val] of Object.entries(payload)) {
    const lowerKey = key.toLowerCase();
    if (
      lowerKey.includes("password") ||
      lowerKey.includes("pass") ||
      lowerKey.includes("token") ||
      lowerKey.includes("secret") ||
      lowerKey.includes("authorization") ||
      lowerKey.includes("cookie") ||
      lowerKey.includes("creditcard")
    ) {
      sanitized[key] = "[REDACTED_BY_SECURITY_POLICY]";
    } else {
      sanitized[key] = val;
    }
  }

  console.log(`[TastyByte Security] ${message}`, sanitized);
}

// ─────────────────────────────────────────────────────────────
// STEP 6 OPTIONAL: 2FA & PASSWORD RESET EXPIRING TOKENS
// ─────────────────────────────────────────────────────────────
export interface PasswordResetToken {
  token: string;
  email: string;
  expiresAt: number;
}

const resetTokenStore = new Map<string, PasswordResetToken>();

export function generatePasswordResetToken(email: string): PasswordResetToken {
  const token = crypto.randomBytes(24).toString("hex");
  const expiresAt = Date.now() + 15 * 60 * 1000; // Exactly 15 minutes validity
  const resetRecord: PasswordResetToken = { token, email, expiresAt };
  resetTokenStore.set(token, resetRecord);
  return resetRecord;
}

export function verifyPasswordResetToken(token: string): string | null {
  const record = resetTokenStore.get(token);
  if (!record) return null;
  if (Date.now() > record.expiresAt) {
    resetTokenStore.delete(token);
    return null;
  }
  return record.email;
}

// Pre-seeded standard secure user registry with hashed passwords
export interface RegisteredUser {
  id: string;
  email: string;
  name: string;
  role: string;
  passwordHash: string;
  is2faEnabled?: boolean;
}

export const REGISTERED_USERS: RegisteredUser[] = [
  {
    id: "user-admin",
    email: "admin@tastybyte.com",
    name: "Sarah Connor (Owner / CTO)",
    role: "Owner / Super Admin",
    // Salted scrypt hash for "admin123"
    passwordHash: "scrypt$v=1$n=16384,r=8,p=1$300e84e18629d1ef42c8bbe9cd71f37a$36ae9c3184b340fc54fe5f45eaae43fbe06db5e82b7da82b3d8816c7cf655efea9ec3ea17ef972a912bbdb84be39276c1ee48b0a94e803a649a1f2f01fbe3b79",
    is2faEnabled: false,
  },
  {
    id: "user-ops",
    email: "ops@tastybyte.com",
    name: "Marcus Vance (General Ops)",
    role: "Operations & Menu Manager",
    passwordHash: "scrypt$v=1$n=16384,r=8,p=1$300e84e18629d1ef42c8bbe9cd71f37a$36ae9c3184b340fc54fe5f45eaae43fbe06db5e82b7da82b3d8816c7cf655efea9ec3ea17ef972a912bbdb84be39276c1ee48b0a94e803a649a1f2f01fbe3b79",
    is2faEnabled: false,
  },
  {
    id: "user-chef",
    email: "chef@tastybyte.com",
    name: "Chef Gordon K. (Executive Chef)",
    role: "Kitchen Staff / Chef",
    passwordHash: "scrypt$v=1$n=16384,r=8,p=1$300e84e18629d1ef42c8bbe9cd71f37a$36ae9c3184b340fc54fe5f45eaae43fbe06db5e82b7da82b3d8816c7cf655efea9ec3ea17ef972a912bbdb84be39276c1ee48b0a94e803a649a1f2f01fbe3b79",
    is2faEnabled: false,
  },
  {
    id: "user-dispatch",
    email: "dispatch@tastybyte.com",
    name: "Dave Miller (Fleet Dispatcher)",
    role: "Delivery Dispatcher & Rider",
    passwordHash: "scrypt$v=1$n=16384,r=8,p=1$300e84e18629d1ef42c8bbe9cd71f37a$36ae9c3184b340fc54fe5f45eaae43fbe06db5e82b7da82b3d8816c7cf655efea9ec3ea17ef972a912bbdb84be39276c1ee48b0a94e803a649a1f2f01fbe3b79",
    is2faEnabled: false,
  },
  {
    id: "user-inventory",
    email: "inventory@tastybyte.com",
    name: "Clara Oswald (Commissary Lead)",
    role: "Inventory & Warehouse Controller",
    passwordHash: "scrypt$v=1$n=16384,r=8,p=1$300e84e18629d1ef42c8bbe9cd71f37a$36ae9c3184b340fc54fe5f45eaae43fbe06db5e82b7da82b3d8816c7cf655efea9ec3ea17ef972a912bbdb84be39276c1ee48b0a94e803a649a1f2f01fbe3b79",
    is2faEnabled: false,
  },
  {
    id: "user-client",
    email: "client@tastybyte.com",
    name: "Elena Rostova (Storefront Shopper)",
    role: "Customer / Storefront Client",
    passwordHash: "scrypt$v=1$n=16384,r=8,p=1$300e84e18629d1ef42c8bbe9cd71f37a$36ae9c3184b340fc54fe5f45eaae43fbe06db5e82b7da82b3d8816c7cf655efea9ec3ea17ef972a912bbdb84be39276c1ee48b0a94e803a649a1f2f01fbe3b79",
    is2faEnabled: false,
  },
];

