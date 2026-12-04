import { ArrowLeft, ImagePlus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { getArticleContent } from "@/lib/blog-article";
import type { ManagedPost } from "@/lib/blog-store";
import { removeArticle } from "../actions";
import { ArticleEditor } from "./ArticleEditor";
import { ArticleForm } from "./ArticleForm";

export function PostEditor({ post, candidates }: {
  post?: ManagedPost;
  candidates: ManagedPost[];
}) {
  return (
    <>
      <header className="mb-7">
        <Link href="/admin/blog" className="blog-admin-back"><ArrowLeft className="size-4" />All posts</Link>
        <h1 className="blog-admin-title mt-3">{post ? "Edit article" : "New article"}</h1>
      </header>
      <ArticleForm slug={post?.slug ?? null}>
        <section className="glass-card-strong min-w-0 space-y-6 rounded-3xl p-4 sm:p-7">
          <label className="blog-admin-label">
            Title
            <input className="blog-admin-input text-lg font-medium" name="title" maxLength={150} defaultValue={post?.title} placeholder="Enter the post title" required />
          </label>
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="blog-admin-label">
              URL slug
              <input className="blog-admin-input" name="slug" pattern="[a-zA-Z0-9]+(-[a-zA-Z0-9]+)*" maxLength={100} defaultValue={post?.slug} readOnly={Boolean(post)} placeholder="my-blog-post" required />
            </label>
            <label className="blog-admin-label">
              Category
              <input className="blog-admin-input" name="category" maxLength={60} defaultValue={post?.category} required />
            </label>
          </div>
          <div className="grid gap-2.5">
            <h2 id="article-heading" className="text-sm font-medium">Article</h2>
            <ArticleEditor content={getArticleContent(post)} />
          </div>
        </section>

        <aside className="min-w-0 space-y-4">
          <section className="glass-card rounded-2xl p-5" aria-labelledby="publish-heading">
            <div className="mb-4 flex items-center justify-between gap-2">
              <h2 id="publish-heading" className="font-semibold">Publishing</h2>
              <span className="blog-admin-status" data-status={post?.status ?? "draft"}>{post?.status ?? "draft"}</span>
            </div>
            <div className="grid gap-2">
              {post?.status === "published" ? (
                <>
                  <button type="submit" name="status" value="published" className="blog-admin-primary">Update post</button>
                  <button type="submit" name="status" value="draft" className="blog-admin-secondary">Unpublish to draft</button>
                </>
              ) : (
                <>
                  <button type="submit" name="status" value="draft" className="blog-admin-secondary">Save draft</button>
                  <button type="submit" name="status" value="published" className="blog-admin-primary">Publish post</button>
                </>
              )}
            </div>
          </section>
          <section className="glass-card space-y-4 rounded-2xl p-5" aria-labelledby="cover-heading">
            <h2 id="cover-heading" className="flex items-center gap-2 font-semibold"><ImagePlus className="size-4 text-[var(--color-brand)]" />Cover image</h2>
            {post && (
              <Image className="aspect-video w-full rounded-xl border border-[var(--color-border)] object-cover" src={post.image} alt={post.imageAlt} width={300} height={169} unoptimized />
            )}
            <label className="blog-admin-label">
              {post ? "Replace image" : "Upload image"}
              <input className="blog-admin-input text-xs" type="file" name="cover" accept="image/png,image/jpeg,image/webp" required={!post} />
              <span className="text-xs font-normal text-[var(--color-text-muted)]">JPEG, PNG, or WebP up to 5 MB.</span>
            </label>
          </section>
          <section className="glass-card space-y-4 rounded-2xl p-5" aria-labelledby="seo-heading">
            <h2 id="seo-heading" className="font-semibold">Search appearance</h2>
            <label className="blog-admin-label">SEO title<input className="blog-admin-input" name="seoTitle" maxLength={100} defaultValue={post?.seoTitle} required /></label>
            <label className="blog-admin-label">Excerpt and SEO description<textarea className="blog-admin-input" name="excerpt" rows={4} maxLength={300} defaultValue={post?.excerpt} required /></label>
          </section>
          {!!candidates.length && (
            <section className="glass-card rounded-2xl p-5" aria-labelledby="related-heading">
              <h2 id="related-heading" className="mb-3 font-semibold">Related posts</h2>
              <div className="grid max-h-56 gap-3 overflow-y-auto pr-1">
                {candidates.map((candidate) => (
                  <label key={candidate.slug} className="flex items-start gap-2.5 text-sm text-[var(--color-text-soft)]">
                    <input className="mt-1 accent-[var(--color-brand)]" type="checkbox" name="related" value={candidate.slug} defaultChecked={post?.relatedSlugs.includes(candidate.slug)} />
                    {candidate.title}
                  </label>
                ))}
              </div>
            </section>
          )}
        </aside>
      </ArticleForm>
      {post && (
        <details className="mt-6 rounded-2xl border border-red-200 bg-white p-5">
          <summary className="cursor-pointer text-sm font-medium text-red-700">Delete article</summary>
          <form action={removeArticle.bind(null, post.slug)} className="mt-4 flex flex-wrap items-center gap-4">
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="confirmDelete" value="yes" required />Confirm permanent removal from the blog</label>
            <button type="submit" className="rounded-lg bg-red-700 px-4 py-2 font-medium text-white">Delete article</button>
          </form>
        </details>
      )}
    </>
  );
}
