import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const COOKIE_NAME = "rajutin_session";
const secret = () => process.env.NEXTAUTH_SECRET || "rajutin-demo-secret-ganti-di-production";

const signature = (value: string) => createHmac("sha256", secret()).update(value).digest("base64url");

export const createSessionToken = (user: { id: string; name: string; email: string }) => {
  const payload = Buffer.from(JSON.stringify({ ...user, exp: Date.now() + 1000 * 60 * 60 * 12 })).toString("base64url");
  return `${payload}.${signature(payload)}`;
};

export const readSessionToken = (token?: string) => {
  if (!token) return null;
  const [payload, receivedSignature] = token.split(".");
  if (!payload || !receivedSignature) return null;
  const expectedSignature = signature(payload);
  const received = Buffer.from(receivedSignature);
  const expected = Buffer.from(expectedSignature);
  if (received.length !== expected.length || !timingSafeEqual(received, expected)) return null;
  try {
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString()) as { id: string; name: string; email: string; exp: number };
    return parsed.exp > Date.now() ? parsed : null;
  } catch { return null; }
};

export const getSession = async () => readSessionToken((await cookies()).get(COOKIE_NAME)?.value);

export const requireSession = async () => {
  const session = await getSession();
  if (!session) redirect("/login");
  return session;
};

export const sessionCookie = (token: string) => ({
  name: COOKIE_NAME, value: token,
  options: { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax" as const, path: "/", maxAge: 60 * 60 * 12 }
});

export const clearSessionCookie = { name: COOKIE_NAME, value: "", options: { httpOnly: true, path: "/", maxAge: 0 } };
