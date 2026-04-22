export type UserRole = "user" | "admin";

export interface AuthUser {
  id: string;
  email: string;
  role: UserRole;
  name?: string;
}

export interface JWTPayload {
  userId: string;
  role: UserRole;
}
