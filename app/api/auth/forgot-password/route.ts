import { NextResponse } from "next/server";
import crypto from "crypto";

import { prisma } from "@/lib/prisma";
import { sendEmail } from "@/lib/mail";
import { siteUrl } from "@/lib/site-url";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const email = typeof body?.email === "string" ? body.email.trim() : "";

    if (!email) {
      return NextResponse.json(
        {
          success: false,
          message: "Email is required.",
        },
        {
          status: 400,
        }
      );
    }

    const normalizedEmail = email.toLowerCase();

    const user = await prisma.user.findUnique({
      where: {
        email: normalizedEmail,
      },
    });

    // Don't reveal whether the email exists
    if (!user) {
      return NextResponse.json({
        success: true,
        message:
          "If an account exists, a password reset link has been sent.",
      });
    }

    // Delete previous reset tokens
    await prisma.passwordResetToken.deleteMany({
      where: {
        email: normalizedEmail,
      },
    });

    // Create secure token
    const token = crypto.randomBytes(32).toString("hex");

    const expiresAt = new Date(
      Date.now() + 1000 * 60 * 60
    ); // 1 hour

    await prisma.passwordResetToken.create({
      data: {
        email: normalizedEmail,
        token,
        expiresAt,
      },
    });

    const resetLink = new URL(`/reset-password/${token}`, siteUrl).toString();

    await sendEmail({
      to: normalizedEmail,
      subject: "Reset your Royal Zahra password",
      html: `
        <h2>Password Reset</h2>

        <p>Hello ${user.fullName},</p>

        <p>You requested to reset your password.</p>

        <p>
          <a href="${resetLink}">
            Click here to reset your password
          </a>
        </p>

        <p>This link expires in 1 hour.</p>

        <p>If you didn't request this, you can safely ignore this email.</p>
      `,
    });

    return NextResponse.json({
      success: true,
      message: "If an account exists, a password reset link has been sent.",
    });
  } catch (error) {
    console.error("Password reset request failed:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to process your request right now. Please try again later.",
      },
      {
        status: 500,
      }
    );
  }
}