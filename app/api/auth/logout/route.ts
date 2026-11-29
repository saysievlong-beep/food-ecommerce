import { NextRequest, NextResponse } from "next/server";
import { destroySession } from "@/app/lib/auth-security";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const sessionId = request.cookies.get("tastybyte_session")?.value;

  // Invalidate server session state
  if (sessionId) {
    destroySession(sessionId);
  }

  const response = NextResponse.json({
    success: true,
    message: "Logged out successfully",
  });

  // Expire cookies immediately
  response.cookies.set("tastybyte_session", "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });

  response.cookies.set("tastybyte_csrf", "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });

  return response;
}

