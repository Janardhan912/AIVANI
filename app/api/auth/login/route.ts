import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { loginSchema, formatZodErrors } from "@/lib/validators";
import {
  comparePassword,
  clearAuthCookie,
  setAuthCookie,
  signJwt
} from "@/lib/auth";
import { checkRateLimit } from "@/lib/rateLimiter";

export async function POST(req: Request) {
  try {
    const ip = req.headers.get("x-forwarded-for") ?? "unknown";
    const rate = checkRateLimit(`login:${ip}`);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a minute and try again." },
        { status: 429 }
      );
    }

    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid JSON body" },
        { status: 400 }
      );
    }

    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      const message = formatZodErrors(parsed.error);
      return NextResponse.json({ error: message }, { status: 400 });
    }

    const { email, password } = parsed.data;

    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase().trim() }
    });
    if (!user) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    const ok = await comparePassword(password, user.passwordHash);
    if (!ok) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    const token = signJwt({
      userId: user.id,
      email: user.email,
      role: user.role as "student" | "admin"
    });
    await setAuthCookie(token);

    console.log("[Login] Successful:", user.email);

    return NextResponse.json({
      success: true,
      user: { id: user.id, name: user.name, email: user.email }
    });
  } catch (err) {
    console.error("[Login] Unexpected error:", err);
    return NextResponse.json(
      { error: "An unexpected error occurred. Please try again." },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  try {
    await clearAuthCookie();
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[Logout] Error:", err);
    return NextResponse.json(
      { error: "Failed to log out." },
      { status: 500 }
    );
  }
}
