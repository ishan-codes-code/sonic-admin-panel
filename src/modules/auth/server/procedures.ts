import { compare } from "bcryptjs";
import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { LoginInput } from "../schemas";
import { setSession } from "@/lib/auth";

export async function loginProcedure(input: LoginInput) {
  // 1. Find user
  const [user] = await db
    .select()
    .from(users)
    .where(eq(users.email, input.email))
    .limit(1);

  if (!user) {
    throw new Error("Invalid credentials");
  }

  // 2. Check password
  const isPasswordValid = await compare(input.password, user.passwordHash);
  if (!isPasswordValid) {
    throw new Error("Invalid credentials");
  }

  // 3. Check email verification
  if (!user.emailVerified) {
    throw new Error("Please verify your email before signing in");
  }

  // 4. Check role (Only Admin)
  if (user.role !== "admin") {
    throw new Error("Unauthorized: Admin access required");
  }

  // 5. Create session
  await setSession({
    userId: user.id,
    role: user.role as any,
  }, input.rememberMe);

  return {
    success: true,
    user: {
      id: user.id,
      email: user.email,
      role: user.role,
      name: user.name,
    },
  };
}
