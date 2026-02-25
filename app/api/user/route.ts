import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { hashPassword } from "@/lib/auth";
import { z } from "zod";

const updateSchema = z.object({
    name: z.string().min(2).max(80).optional(),
    email: z.string().email().optional(),
    currentPassword: z.string().optional(),
    newPassword: z.string().min(8).max(72).optional()
});

export async function GET() {
    const user = await getCurrentUser();
    if (!user) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const stats = await Promise.all([
        prisma.examPaper.count({ where: { userId: user.id } }),
        prisma.careerRoadmap.count({ where: { userId: user.id } }),
        prisma.chatHistory.count({ where: { userId: user.id } })
    ]);

    return NextResponse.json({
        user,
        stats: {
            exams: stats[0],
            roadmaps: stats[1],
            chatMessages: stats[2]
        }
    });
}

export async function PATCH(req: Request) {
    const user = await getCurrentUser();
    if (!user) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const parsed = updateSchema.safeParse(body);
    if (!parsed.success) {
        return NextResponse.json({ error: "Invalid input" }, { status: 400 });
    }

    const updates: Record<string, string> = {};
    if (parsed.data.name) updates.name = parsed.data.name;
    if (parsed.data.email) updates.email = parsed.data.email;
    if (parsed.data.newPassword) {
        updates.passwordHash = await hashPassword(parsed.data.newPassword);
    }

    try {
        const updated = await prisma.user.update({
            where: { id: user.id },
            data: updates,
            select: { id: true, name: true, email: true, role: true }
        });
        return NextResponse.json({ success: true, user: updated });
    } catch (err) {
        console.error("[User] Update error:", err);
        return NextResponse.json(
            { error: "Failed to update profile" },
            { status: 500 }
        );
    }
}
