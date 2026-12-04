import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, LogOut, Plus } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { requireBlogAdmin } from "@/lib/blog-admin";
import { listBlogPosts } from "@/lib/blog-store";
import { logout } from "../actions";

export default async function AdminBlogPage() {
  await requireBlogAdmin();
  const posts = await listBlogPosts(true);

  return (
    <div className="mx-auto max-w-5xl">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Eyebrow label="NEON LABZ INSIGHTS" align="left" />
          <h1 className="blog-admin-title mt-4">Manage blog posts</h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <form action={logout}><button type="submit" className="blog-admin-secondary"><LogOut className="size-4" />Sign out</button></form>
          <Link href="/admin/blog/new" className="blog-admin-primary"><Plus className="size-4" />Add post</Link>
        </div>
      </div>
      <ul className="glass-card-strong mt-7 divide-y divide-[var(--color-border)] rounded-3xl px-4 sm:px-6">
        {posts.map((post) => (
          <li key={post.slug} className="flex items-center gap-3 py-4 sm:gap-4">
            <Image src={post.image} alt="" width={96} height={56} unoptimized
              className="hidden h-14 w-24 shrink-0 rounded-lg border border-[var(--color-border)] object-cover sm:block" />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium sm:text-base">{post.title}</p>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <span className="blog-admin-status" data-status={post.status}>{post.status}</span>
                <span className="text-xs text-[var(--color-text-muted)]">{post.category}</span>
              </div>
            </div>
            <Link href={`/admin/blog/${post.slug}/edit`} className="blog-admin-secondary shrink-0">
              Edit<span className="sr-only"> {post.title}</span><ArrowUpRight className="hidden size-4 sm:block" />
            </Link>
          </li>
        ))}
        {!posts.length && <li className="py-6 text-[var(--color-text-soft)]">No posts yet.</li>}
      </ul>
    </div>
  );
}
