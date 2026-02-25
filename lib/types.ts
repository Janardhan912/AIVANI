export type Role = "student" | "admin";

export interface JwtPayload {
  userId: string;
  email: string;
  role: Role;
}

