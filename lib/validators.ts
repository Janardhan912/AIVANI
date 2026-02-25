import { z } from "zod";

/** Turn a ZodError into a single user-friendly string */
export function formatZodErrors(error: z.ZodError): string {
  return error.issues
    .map((issue) => {
      const path = issue.path.length ? `${issue.path.join(".")}: ` : "";
      return `${path}${issue.message}`;
    })
    .join("; ");
}

export const registerSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(80, "Name must be at most 80 characters")
    .trim(),
  email: z
    .string()
    .email("Please enter a valid email address")
    .transform((e) => e.toLowerCase().trim()),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(72, "Password must be at most 72 characters")
    .regex(/[A-Z]/, "Password needs at least one uppercase letter")
    .regex(/[a-z]/, "Password needs at least one lowercase letter")
    .regex(/[0-9]/, "Password needs at least one digit")
});

export const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(1, "Password is required").max(72)
});

export const examSchema = z.object({
  college: z.string().min(2).max(120),
  subject: z.string().min(2).max(120),
  difficulty: z.enum(["easy", "medium", "hard"])
});

export const roadmapSchema = z.object({
  cgpa: z.number().min(0).max(10),
  skills: z.array(z.string()).max(30),
  interests: z.array(z.string()).max(30),
  targetRole: z.string().min(2).max(120)
});

export const chatSchema = z.object({
  message: z.string().min(1).max(4000)
});
