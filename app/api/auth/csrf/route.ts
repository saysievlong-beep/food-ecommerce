import { NextResponse } from "next/server";
import { generateCsrfToken } from "@/app/lib/auth-security";

export const dynamic = "force-dynamic";

export async function GET() {
  const csrfToken = generateCsrfToken();

  const response = NextResponse.json({
    success: true,
    csrfToken,
  });

  // Set CSRF token in an HttpOnly, SameSite=Lax, Secure cookie
  response.cookies.set("tastybyte_csrf", csrfToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 3600, // 1 hour validity
  });

  return response;
}

