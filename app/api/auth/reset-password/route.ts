import { NextRequest, NextResponse } from "next/server";
import {
  generatePasswordResetToken,
  verifyPasswordResetToken,
  safeLog,
} from "@/app/lib/auth-security";

export const dynamic = "force-dynamic";

// Request password reset link (issues 15-minute expiring token)
export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json();

    if (!email || typeof email !== "string" || !email.includes("@")) {
      return NextResponse.json(
        { error: "Please provide a valid email address" },
        { status: 400 }
      );
    }

    const { token, expiresAt } = generatePasswordResetToken(email);

    safeLog("Password reset token generated", {
      email,
      expiresAt: new Date(expiresAt).toISOString(),
    });

    // In production, send via transactional email (SendGrid, AWS SES, Postmark)
    const resetUrl = `${
      process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"
    }/admin/login?reset_token=${token}`;

    return NextResponse.json({
      success: true,
      message:
        "If an account exists with this email, a secure password reset link valid for 15 minutes has been generated.",
      resetUrl,
      expiresInMinutes: 15,
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to process password reset request" },
      { status: 500 }
    );
  }
}

