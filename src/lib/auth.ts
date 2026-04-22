import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { JWTPayload } from "@/modules/auth/types";

const secretKey = process.env.JWT_SECRET || "default-secret";
const key = new TextEncoder().encode(secretKey);

export const AUTH_COOKIE_NAME = "sonic_auth_token";

export async function encrypt(payload: JWTPayload, expiresAt: string | number | Date = "2h") {
  return await new SignJWT(payload as any)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(expiresAt)
    .sign(key);
}

export async function decrypt(token: string): Promise<JWTPayload | null> {
  try {
    const { payload } = await jwtVerify(token, key, {
      algorithms: ["HS256"],
    });
    return payload as unknown as JWTPayload;
  } catch (error) {
    return null;
  }
}

export async function getSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;
  if (!token) return null;
  return await decrypt(token);
}

export async function setSession(payload: JWTPayload, rememberMe: boolean = false) {
  const expires = rememberMe ? "7d" : "2h";
  const maxAge = rememberMe ? 60 * 60 * 24 * 7 : 60 * 60 * 2;
  
  const token = await encrypt(payload, expires);
  const cookieStore = await cookies();
  
  cookieStore.set(AUTH_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge,
  });
}

export async function removeSession() {
  const cookieStore = await cookies();
  cookieStore.delete(AUTH_COOKIE_NAME);
}
