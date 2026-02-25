import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rateLimiter";
import { chatSchema } from "@/lib/validators";
import { prisma } from "@/lib/prisma";
import { generateChatReply } from "@/lib/gemini";
import { sanitizeMarkdown } from "@/utils/sanitize";

export const maxDuration = 60;

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ messages: [] });
  }
  const messages = await prisma.chatHistory.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "asc" },
    take: 50,
    select: { role: true, content: true }
  });
  return NextResponse.json({ messages });
}

export async function POST(req: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const ip = req.headers.get("x-forwarded-for") ?? "unknown";
    const rate = checkRateLimit(`chat:${user.id}:${ip}`);
    if (!rate.allowed) {
      return NextResponse.json(
        { success: false, message: "Too many requests." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const parsed = chatSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, message: "Invalid message" },
        { status: 400 }
      );
    }

    const historyDocs = await prisma.chatHistory.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "asc" },
      take: 20,
      select: { role: true, content: true }
    });

    let replyText: string;
    try {
      replyText = await generateChatReply(historyDocs, parsed.data.message);
    } catch (err) {
      console.error("[Chat] Gemini error:", err);
      const reason = err instanceof Error ? err.message : "Unknown AI error";
      return NextResponse.json(
        { success: false, message: `AI error: ${reason}` },
        { status: 502 }
      );
    }

    replyText = sanitizeMarkdown(replyText);

    await prisma.chatHistory.create({
      data: { userId: user.id, role: "user", content: parsed.data.message }
    });
    await prisma.chatHistory.create({
      data: { userId: user.id, role: "assistant", content: replyText }
    });

    return NextResponse.json({
      reply: { role: "assistant", content: replyText }
    });
  } catch (err) {
    console.error("[Chat] Unexpected error:", err);
    return NextResponse.json(
      { success: false, message: "An unexpected server error occurred." },
      { status: 500 }
    );
  }
}
