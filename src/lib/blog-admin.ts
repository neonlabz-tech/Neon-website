import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const sessionCookie = "neon_blog_admin";
const sessionSeconds = 8 * 60 * 60;

function equal(left: string, right: string) {
  const a = Buffer.from(left);
  const b = Buffer.from(right);
  return a.length === b.length && timingSafeEqual(a, b);
}

function sign(expiry: string) {
  const secret = process.env.BLOG_ADMIN_SESSION_SECRET;
  const username = process.env.BLOG_ADMIN_EMAIL;
  const password = process.env.BLOG_ADMIN_PASSWORD;
  if (!secret || secret.length < 32 || !username || !password || password.length < 16) return null;
  return createHmac("sha256", secret)
    .update(JSON.stringify([expiry, username, password]))
    .digest("base64url");
}

export async function startAdminSession(email: string, password: string) {
  const expiry = String(Math.floor(Date.now() / 1000) + sessionSeconds);
  const signature = sign(expiry);
  if (!signature || !equal(email, process.env.BLOG_ADMIN_EMAIL ?? "") ||
      !equal(password, process.env.BLOG_ADMIN_PASSWORD ?? "")) return false;

  (await cookies()).set(sessionCookie, `${expiry}.${signature}`, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: sessionSeconds,
  });
  return true;
}

export async function isBlogAdmin() {
  const token = (await cookies()).get(sessionCookie)?.value;
  if (!token) return false;
  const [expiry, signature] = token.split(".");
  if (!expiry || !signature || !/^\d+$/.test(expiry) || Number(expiry) <= Date.now() / 1000) return false;
  const expected = sign(expiry);
  return Boolean(expected && equal(signature, expected));
}

export async function requireBlogAdmin() {
  if (!(await isBlogAdmin())) redirect("/admin/login");
}

export async function endAdminSession() {
  (await cookies()).delete(sessionCookie);
}
