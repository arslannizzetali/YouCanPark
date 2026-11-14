import { NextResponse } from "next/server";

import { createSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { hashPassword } from "@/lib/password";

function str(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  const fullName = str(body?.fullName);
  const phoneNumber = str(body?.phoneNumber);
  const email = str(body?.email).toLowerCase();
  const password = typeof body?.password === "string" ? body.password : "";

  if (!fullName || !phoneNumber || !/^\S+@\S+\.\S+$/.test(email) || password.length < 6) {
    return NextResponse.json(
      { error: "Fill in every field; the password needs at least 6 characters." },
      { status: 400 }
    );
  }

  if (await prisma.user.findUnique({ where: { email } })) {
    return NextResponse.json(
      { error: "An account with this email already exists." },
      { status: 409 }
    );
  }

  // Self sign-up always creates a driver account; admins are seeded.
  const user = await prisma.user.create({
    data: { fullName, phoneNumber, email, passwordHash: hashPassword(password), role: "user" }
  });

  await createSession(user.id);
  return NextResponse.json({ role: user.role }, { status: 201 });
}
