import { NextResponse } from "next/server";
import { sendEmail } from "@/lib/mail";

export async function GET() {
  try {
    await sendEmail({
      to: "supportroyalzahra@gmail.com",
      subject: "Royal Zahra Email Test",
      html: `
        <h2>Email is working 🎉</h2>

        <p>Your Gmail SMTP has been configured successfully.</p>
      `,
    });

    return NextResponse.json({
      success: true,
      message: "Email sent successfully.",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to send email.",
      },
      {
        status: 500,
      }
    );
  }
}