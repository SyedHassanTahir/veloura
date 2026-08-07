import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";

import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
const {
  fullName,
  email,
  password,
} = await request.json();

const cleanedFullName = fullName?.trim();
const cleanedEmail = email?.trim().toLowerCase();
const cleanedPassword = password?.trim();
    // Validation
    if (!cleanedFullName || !cleanedEmail || !cleanedPassword) {
      return NextResponse.json(
        {
          message: "All fields are required.",
        },
        {
          status: 400,
        }
      );
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (!emailRegex.test(email)) {
  return NextResponse.json(
    {
      message: "Please enter a valid email address.",
    },
    {
      status: 400,
    }
  );
}

    // Check existing user
    const existingUser = await prisma.user.findUnique({
     where: {
  email: cleanedEmail,
}
    });

    if (existingUser) {
      return NextResponse.json(
        {
          message: "Email already exists.",
        },
        {
          status: 409,
        }
      );
    }
   const passwordRegex =
/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+=?-])[A-Za-z\d!@#$%^&*()_+=?-]{8,}$/;
if (!passwordRegex.test(cleanedPassword)) {
  return NextResponse.json(
    {
      message:
        "Password must contain at least 8 characters, one uppercase letter, one lowercase letter, one number, and one special character.",
    },
    {
      status: 400,
    }
  );
}
    // Hash password
  const hashedPassword = await bcrypt.hash(cleanedPassword, 10);
    // Create user
    await prisma.user.create({
  data: {
    fullName: cleanedFullName,
    email: cleanedEmail,
    password: hashedPassword,
  },
});

    return NextResponse.json(
      {
        message: "Account created successfully.",
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        message: "Something went wrong.",
      },
      {
        status: 500,
      }
    );
  }
}