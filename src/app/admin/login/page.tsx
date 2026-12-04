import { redirect } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { isBlogAdmin } from "@/lib/blog-admin";
import { login } from "../actions";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  if (await isBlogAdmin()) redirect("/admin/blog");
  const { error } = await searchParams;
  return (
    <form action={login} className="glass-card-strong mx-auto mt-4 grid max-w-md gap-5 rounded-3xl p-6 sm:mt-10 sm:p-9">
      <div>
        <Eyebrow label="NEON LABZ INSIGHTS" align="left" />
        <h1 className="blog-admin-title mt-4">Blog admin login</h1>
      </div>
      {error && <p role="alert" className="text-sm text-red-700">Unable to sign in. Check your email and password.</p>}
      <label className="blog-admin-label">
        Email
        <input className="blog-admin-input" type="email" name="email" autoComplete="username" required />
      </label>
      <label className="blog-admin-label">
        Password
        <input className="blog-admin-input" type="password" name="password" autoComplete="current-password" required />
      </label>
      <button type="submit" className="blog-admin-primary mt-1">Sign in <ArrowRight className="size-4" /></button>
    </form>
  );
}
