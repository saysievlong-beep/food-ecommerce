import { NextRequest, NextResponse } from "next/server";
import {
  validateLoginInput,
  verifyCsrfToken,
  verifyPassword,
  checkRateLimit,
  recordFailedAttempt,
  clearRateLimit,
  isSecureProtocol,
  createOrRegenerateSession,
  generateCsrfToken,
  safeLog,
  GENERIC_AUTH_ERROR,
  RATE_LIMIT_ERROR,
  REGISTERED_USERS,
} from "@/app/lib/auth-security";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  // ── Step 4: HTTPS Enforcement ──
  if (!isSecureProtocol(request)) {
    return NextResponse.json(
      { error: "HTTPS connection is strictly required for authentication." },
      { status: 403 }
    );
  }

  // Extract client IP identifier for rate limiting
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    request.headers.get("x-real-ip") ||
    "127.0.0.1";

  // ── Step 4: Rate Limiting Check (5 attempts per 15 minutes) ──
  const rateLimitStatus = checkRateLimit(ip);
  if (!rateLimitStatus.allowed) {
    safeLog("Rate limit exceeded on login route", { ip });
    return NextResponse.json(
      {
        error: RATE_LIMIT_ERROR,
        retryAfter: rateLimitStatus.retryAfterSeconds,
      },
      {
        status: 429,
        headers: {
          "Retry-After": rateLimitStatus.retryAfterSeconds.toString(),
        },
      }
    );
  }

  // Parse request body (supports both JSON and standard form-data POST)
  let email = "";
  let password = "";
  let clientCsrfToken = "";
  let rememberMe = true;

  const contentType = request.headers.get("content-type") || "";

  try {
    if (contentType.includes("application/json")) {
      const body = await request.json();
      email = body.email;
      password = body.password;
      clientCsrfToken = body.csrf_token || request.headers.get("x-csrf-token") || "";
      rememberMe = body.rememberMe !== false;
    } else if (
      contentType.includes("application/x-www-form-urlencoded") ||
      contentType.includes("multipart/form-data")
    ) {
      const formData = await request.formData();
      email = (formData.get("email") as string) || "";
      password = (formData.get("password") as string) || "";
      clientCsrfToken = (formData.get("csrf_token") as string) || "";
      rememberMe = formData.get("rememberMe") !== "false";
    }
  } catch {
    return NextResponse.json({ error: "Malformed request payload" }, { status: 400 });
  }

  // ── Step 6: Safe Logging (NEVER log password) ──
  safeLog("Login attempt received", { ip, email, rememberMe });

  // ── Step 1: CSRF Token Verification ──
  const cookieCsrfToken = request.cookies.get("tastybyte_csrf")?.value;
  // If a cookie exists, verify match with timing-safe comparison
  if (cookieCsrfToken && !verifyCsrfToken(cookieCsrfToken, clientCsrfToken)) {
    recordFailedAttempt(ip);
    safeLog("CSRF token verification failed", { ip, email });
    return NextResponse.json(
      { error: "Invalid or expired security token. Please refresh and try again." },
      { status: 403 }
    );
  }

  // ── Step 2: Server-side Input Validation ──
  const validation = validateLoginInput(email, password);
  if (!validation.isValid) {
    recordFailedAttempt(ip);
    return NextResponse.json({ error: validation.error }, { status: 400 });
  }

  const sanitizedEmail = validation.sanitizedEmail!;

  // ── Step 3: Look Up User & Verify Password Hash ──
  const user = REGISTERED_USERS.find(
    (u) => u.email.toLowerCase() === sanitizedEmail.toLowerCase()
  );

  let isPasswordValid = false;

  if (user) {
    // Verify using salted memory-hard scrypt & timing-safe equal
    isPasswordValid = await verifyPassword(password, user.passwordHash);
  } else {
    // Dummy verification prevents timing attacks that reveal user existence
    await verifyPassword(
      password,
      "scrypt$v=1$n=16384,r=8,p=1$300e84e18629d1ef42c8bbe9cd71f37a$36ae9c3184b340fc54fe5f45eaae43fbe06db5e82b7da82b3d8816c7cf655efea9ec3ea17ef972a912bbdb84be39276c1ee48b0a94e803a649a1f2f01fbe3b79"
    );
  }

  // If user not found OR password invalid -> Return GENERIC error (Step 4)
  if (!user || !isPasswordValid) {
    recordFailedAttempt(ip);
    safeLog("Failed login authentication", { ip, email: sanitizedEmail });
    return NextResponse.json({ error: GENERIC_AUTH_ERROR }, { status: 401 });
  }

  // Authentication succeeded: clear rate limit counter
  clearRateLimit(ip);
  safeLog("Successful login authentication", { ip, userId: user.id, role: user.role });

  // ── Step 5: Regenerate Session ID & Set Secure Cookies ──
  const oldSessionId = request.cookies.get("tastybyte_session")?.value;
  const { sessionId, session } = createOrRegenerateSession(
    oldSessionId,
    {
      userId: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    },
    rememberMe
  );

  const newCsrfToken = generateCsrfToken();

  const response = NextResponse.json({
    success: true,
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    },
    csrfToken: newCsrfToken,
    message: "Authentication successful",
  });

  const isProd = process.env.NODE_ENV === "production";
  const maxAgeSeconds = rememberMe ? 7 * 24 * 60 * 60 : 24 * 60 * 60;

  // Set Session Cookie with strict security flags:
  // - HttpOnly: cannot be accessed by client JS / XSS
  // - Secure: only over HTTPS in production
  // - SameSite=Lax: prevents cross-site request forgery
  response.cookies.set("tastybyte_session", sessionId, {
    httpOnly: true,
    secure: isProd,
    sameSite: "lax",
    path: "/",
    maxAge: maxAgeSeconds,
  });

  // Set regenerated CSRF Cookie
  response.cookies.set("tastybyte_csrf", newCsrfToken, {
    httpOnly: true,
    secure: isProd,
    sameSite: "lax",
    path: "/",
    maxAge: 3600,
  });

  return response;
}

