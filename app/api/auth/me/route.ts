import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/app/lib/auth-security";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const sessionId = request.cookies.get("tastybyte_session")?.value;
  const session = getSession(sessionId);

  if (!session) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }

  return NextResponse.json({
    authenticated: true,
    user: {
      userId: session.userId,
      email: session.email,
      name: session.name,
      role: session.role,
      expiresAt: session.expiresAt,
    },
  });
}

