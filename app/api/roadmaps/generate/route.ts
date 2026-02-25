import { NextResponse } from "next/server";
import { roadmapSchema, formatZodErrors } from "@/lib/validators";
import { getCurrentUser } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rateLimiter";
import { generateCareerRoadmap } from "@/lib/gemini";
import { prisma } from "@/lib/prisma";

export const maxDuration = 60;

export async function POST(req: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { success: false, message: "You must be logged in to generate a roadmap." },
        { status: 401 }
      );
    }

    const ip = req.headers.get("x-forwarded-for") ?? "unknown";
    const rate = checkRateLimit(`roadmap:${user.id}:${ip}`);
    if (!rate.allowed) {
      return NextResponse.json(
        { success: false, message: "Too many requests. Please wait a minute." },
        { status: 429 }
      );
    }

    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        { success: false, message: "Invalid request body." },
        { status: 400 }
      );
    }

    const parsed = roadmapSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, message: formatZodErrors(parsed.error) },
        { status: 400 }
      );
    }

    let roadmap: string;
    try {
      roadmap = await generateCareerRoadmap(parsed.data);
    } catch (err) {
      console.error("[Roadmap] Gemini error:", err);
      const reason = err instanceof Error ? err.message : "Unknown AI error";
      return NextResponse.json(
        { success: false, message: `AI generation failed: ${reason}` },
        { status: 502 }
      );
    }

    try {
      await prisma.careerRoadmap.create({
        data: {
          userId: user.id,
          cgpa: parsed.data.cgpa,
          skills: JSON.stringify(parsed.data.skills),
          interests: JSON.stringify(parsed.data.interests),
          targetRole: parsed.data.targetRole,
          content: roadmap
        }
      });
    } catch (err) {
      console.error("[Roadmap] DB save error:", err);
    }

    return NextResponse.json({ success: true, roadmap });
  } catch (err) {
    console.error("[Roadmap] Unexpected error:", err);
    return NextResponse.json(
      { success: false, message: "An unexpected server error occurred." },
      { status: 500 }
    );
  }
}
