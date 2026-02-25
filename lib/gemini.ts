import { GoogleGenerativeAI } from "@google/generative-ai";

/**
 * Shared Gemini AI helper for the entire application.
 *
 * ┌──────────────────────────┬────────────────────────────────────┬───────┬─────────┐
 * │ Model                    │ Best for                           │ Speed │ Quality │
 * ├──────────────────────────┼────────────────────────────────────┼───────┼─────────┤
 * │ gemini-2.5-flash     ✅  │ Best price/perf, text generation   │ ⚡⚡⚡  │ ★★★★    │
 * │ gemini-2.5-pro           │ Complex reasoning, best output     │ ⚡⚡   │ ★★★★★   │
 * │ gemini-2.5-flash-lite    │ Maximum speed, lowest cost         │ ⚡⚡⚡⚡ │ ★★★     │
 * │ gemini-2.0-flash-001     │ Legacy stable                      │ ⚡⚡⚡  │ ★★★     │
 * │ gemini-3-flash-preview   │ Frontier, multimodal + agentic     │ ⚡⚡⚡  │ ★★★★★   │
 * └──────────────────────────┴────────────────────────────────────┴───────┴─────────┘
 *
 * Selected: gemini-2.5-flash — best balance of quality, speed, and cost.
 * Retired/INVALID: gemini-1.5-flash, gemini-1.5-pro, gemini-1.0-pro
 */
const MODEL_NAME = "gemini-2.5-flash";

function getClient() {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
        throw new Error(
            "GEMINI_API_KEY is not set. Add it to your .env.local file."
        );
    }
    return new GoogleGenerativeAI(apiKey);
}

/**
 * Core function: send a prompt to Gemini and get a text response.
 * Used by all features — roadmap, exam, and chat.
 */
export async function generateAIResponse(prompt: string): Promise<string> {
    const genAI = getClient();
    const model = genAI.getGenerativeModel({ model: MODEL_NAME });

    console.log(`[Gemini] Sending request to ${MODEL_NAME}...`);

    const result = await model.generateContent(prompt);
    const response = result.response;
    const text = response.text();

    if (!text || text.trim().length === 0) {
        throw new Error("Gemini returned an empty response.");
    }

    console.log(`[Gemini] Response received (${text.length} chars)`);
    return text;
}

// ── Domain-specific helpers ────────────────────────────────────

export async function generateCareerRoadmap(params: {
    cgpa: number;
    skills: string[];
    interests: string[];
    targetRole: string;
}): Promise<string> {
    const prompt = `You are a senior career coach with 15+ years of experience advising university students.

Student profile:
- CGPA: ${params.cgpa}
- Current Skills: ${params.skills.join(", ") || "Not specified"}
- Interests: ${params.interests.join(", ") || "Not specified"}
- Target Role: ${params.targetRole}

Generate a detailed, step-by-step career roadmap including:
1. Career path overview — what roles to target in 0-6 months, 6-12 months, 1-2 years
2. Skill improvement plan — which skills to learn or strengthen, in priority order
3. Recommended certifications and online courses (include platform names)
4. Internship and project roadmap — practical projects to build and where to intern
5. Personalized advice and timeline — month-by-month action plan

Format using markdown with clear headings (##), bullet points, and bold text for emphasis.
Be specific, actionable, and realistic.`;

    return generateAIResponse(prompt);
}

export async function generateExamPaper(params: {
    college: string;
    subject: string;
    difficulty: string;
    sourceText?: string;
}): Promise<string> {
    const prompt = `You are an expert university examiner. Generate realistic exam question papers that follow academic standards.

College: ${params.college}
Subject: ${params.subject}
Difficulty: ${params.difficulty}

Previous year paper extracts (optional):
${params.sourceText ?? "N/A"}

Generate a full exam paper with:
- University header and exam metadata (time, marks)
- Section A: Multiple choice or very short answer questions (1-2 marks each)
- Section B: Short answer questions (5 marks each)
- Section C: Long answer / essay questions (10 marks each)
- Clear question numbering, marks allocation, and instructions

Format using markdown with clear headings and structure.`;

    return generateAIResponse(prompt);
}

export async function generateChatReply(
    history: { role: string; content: string }[],
    input: string
): Promise<string> {
    const contextMessages = history
        .slice(-10)
        .map((m) => `${m.role === "user" ? "Student" : "Mentor"}: ${m.content}`)
        .join("\n\n");

    const prompt = `You are an AI assistant specialized in exams, study planning, and career guidance for university students.

${contextMessages ? `Previous conversation:\n${contextMessages}\n\n` : ""}Student's latest message: ${input}

Respond helpfully, concisely, and in markdown format. Be encouraging and specific.`;

    return generateAIResponse(prompt);
}
