import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { registerSchema, formatZodErrors } from "@/lib/validators";
import { hashPassword, setAuthCookie, signJwt } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rateLimiter";

export async function POST(req: Request) {
  try {
    const ip = req.headers.get("x-forwarded-for") ?? "unknown";
    const rate = checkRateLimit(`register:${ip}`);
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

    const parsed = registerSchema.safeParse(body);
    if (!parsed.success) {
      const message = formatZodErrors(parsed.error);
      console.warn("[Register] Validation failed:", message);
      return NextResponse.json({ error: message }, { status: 400 });
    }

    const { name, email, password } = parsed.data;

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json(
        { error: "An account with this email already exists." },
        { status: 409 }
      );
    }

    const passwordHash = await hashPassword(password);
    const user = await prisma.user.create({
      data: { name, email, passwordHash }
    });

    const token = signJwt({
      userId: user.id,
      email: user.email,
      role: user.role as "student" | "admin"
    });
    await setAuthCookie(token);

    console.log("[Register] User created:", user.email);

    return NextResponse.json(
      {
        success: true,
        user: { id: user.id, name: user.name, email: user.email }
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[Register] Unexpected error:", err);

    // Handle Prisma unique constraint violation (race condition)
    if (
      err instanceof Error &&
      err.message.includes("Unique constraint failed")
    ) {
      return NextResponse.json(
        { error: "An account with this email already exists." },
        { status: 409 }
      );
    }

    return NextResponse.json(
      { error: "An unexpected error occurred. Please try again." },
      { status: 500 }
    );
  }
}
