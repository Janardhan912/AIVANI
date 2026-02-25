import { NextResponse } from "next/server";
import { examSchema } from "@/lib/validators";
import { getCurrentUser } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rateLimiter";
import { extractTextFromPdf } from "@/lib/pdf";
import { generateExamPaper } from "@/lib/gemini";
import { prisma } from "@/lib/prisma";

export const maxDuration = 60;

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
    const rate = checkRateLimit(`exams:${user.id}:${ip}`);
    if (!rate.allowed) {
      return NextResponse.json(
        { success: false, message: "Too many requests." },
        { status: 429 }
      );
    }

    const formData = await req.formData();
    const college = formData.get("college");
    const subject = formData.get("subject");
    const difficulty = formData.get("difficulty");

    const parsed = examSchema.safeParse({ college, subject, difficulty });
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, message: "Invalid input" },
        { status: 400 }
      );
    }

    let sourceText: string | undefined;
    const file = formData.get("file");
    if (file && file instanceof File) {
      if (file.size > 5 * 1024 * 1024) {
        return NextResponse.json(
          { success: false, message: "File too large (max 5 MB)" },
          { status: 400 }
        );
      }
      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      sourceText = await extractTextFromPdf(buffer);
    }

    let paper: string;
    try {
      paper = await generateExamPaper({
        college: parsed.data.college,
        subject: parsed.data.subject,
        difficulty: parsed.data.difficulty,
        sourceText
      });
    } catch (err) {
      console.error("[Exams] Gemini error:", err);
      const reason = err instanceof Error ? err.message : "Unknown AI error";
      return NextResponse.json(
        { success: false, message: `AI generation failed: ${reason}` },
        { status: 502 }
      );
    }

    try {
      await prisma.examPaper.create({
        data: {
          userId: user.id,
          college: parsed.data.college,
          subject: parsed.data.subject,
          difficulty: parsed.data.difficulty,
          sourceSummary: sourceText?.slice(0, 300),
          content: paper
        }
      });
    } catch (err) {
      console.error("[Exams] DB save error:", err);
    }

    return NextResponse.json({ success: true, paper });
  } catch (err) {
    console.error("[Exams] Unexpected error:", err);
    return NextResponse.json(
      { success: false, message: "An unexpected server error occurred." },
      { status: 500 }
    );
  }
}
