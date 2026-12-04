"use server";

import { randomUUID } from "node:crypto";
import { MongoServerError } from "mongodb";
import { getSchema } from "@tiptap/core";
import { notFound, redirect } from "next/navigation";
import { endAdminSession, requireBlogAdmin, startAdminSession } from "@/lib/blog-admin";
import { blogArticleExtensions } from "@/lib/blog-article";
import { deleteBlogPost, listBlogPosts, makeCover, saveBlogPost } from "@/lib/blog-store";

const articleSchema = getSchema(blogArticleExtensions);

function field(form: FormData, name: string) {
  const value = form.get(name);
  return typeof value === "string" ? value.trim() : "";
}

export async function login(form: FormData) {
  const password = form.get("password");
  if (typeof password !== "string" || !(await startAdminSession(field(form, "email"), password))) {
    redirect("/admin/login?error=1");
  }
  redirect("/admin/blog");
}

export async function logout() {
  await endAdminSession();
  redirect("/admin/login");
}

function readArticle(content: string) {
  if (content.length > 350_000) return null;
  try {
    const document = articleSchema.nodeFromJSON(JSON.parse(content));
    if (document.type !== articleSchema.topNodeType) return null;
    document.check();
    const text = document.textBetween(0, document.content.size, " ", " ").trim();
    return text && text.length <= 25_000 ? { content: document.toJSON(), text } : null;
  } catch {
    return null;
  }
}

function imageType(data: ArrayBuffer) {
  const bytes = Buffer.from(data);
  if (bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) return "image/png";
  if (bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255) return "image/jpeg";
  if (bytes.toString("ascii", 0, 4) === "RIFF" && bytes.toString("ascii", 8, 12) === "WEBP") return "image/webp";
  return null;
}

export async function saveArticle(existingSlug: string | null, form: FormData) {
  await requireBlogAdmin();
  const posts = await listBlogPosts(true);
  const existing = posts.find(({ slug }) => slug === existingSlug);
  if (existingSlug && !existing) notFound();

  const title = field(form, "title");
  const slug = existingSlug ?? field(form, "slug").toLowerCase();
  const seoTitle = field(form, "seoTitle");
  const category = field(form, "category");
  const excerpt = field(form, "excerpt");
  const article = readArticle(field(form, "articleContent"));
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slug.length > 100 ||
      !title || title.length > 150 || !category || category.length > 60 ||
      !seoTitle || seoTitle.length > 100 || !excerpt || excerpt.length > 300) {
    return "Check the required fields and their length limits.";
  }
  if (!article) return "Add article text and keep it under 25,000 characters.";

  const upload = form.get("cover");
  let cover;
  let image = existing?.image;
  if (upload instanceof File && upload.size) {
    if (upload.size > 5 * 1024 * 1024) return "Choose a JPEG, PNG, or WebP cover up to 5 MB.";
    const bytes = await upload.arrayBuffer();
    const type = imageType(bytes);
    if (!type) return "Choose a JPEG, PNG, or WebP cover up to 5 MB.";
    const version = randomUUID();
    cover = makeCover(bytes, type, version);
    image = `/api/blog-cover/${slug}?v=${version}`;
  }
  if (!image) return "Choose a cover image.";
  const imageAlt = cover ? "" : existing?.imageAlt ?? "";
  if (!existingSlug && posts.some((post) => post.slug === slug)) return "That blog URL is already in use.";

  const selected = new Set(form.getAll("related"));
  const relatedSlugs = posts.filter((post) => post.slug !== slug && selected.has(post.slug)).map((post) => post.slug);
  const words = article.text.split(/\s+/).length;
  const date = existing?.date ?? new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Colombo", month: "long", day: "numeric", year: "numeric",
  }).format(new Date());
  const status = field(form, "status") === "published" ? "published" : "draft";

  try {
    await saveBlogPost({ slug, title, seoTitle, category, excerpt, imageAlt, image,
      sections: [], articleContent: article.content, relatedSlugs,
      date, readTime: `${Math.max(1, Math.ceil(words / 200))} min read`, status,
    }, existingSlug === null, cover);
  } catch (error) {
    if (error instanceof MongoServerError && error.code === 11000) return "That blog URL is already in use.";
    return "Could not save this post. Check the MongoDB connection and try again.";
  }
  return null;
}

export async function removeArticle(slug: string, form: FormData) {
  await requireBlogAdmin();
  if (field(form, "confirmDelete") !== "yes") redirect(`/admin/blog/${slug}/edit`);
  const post = (await listBlogPosts(true)).find((entry) => entry.slug === slug);
  if (post) await deleteBlogPost(post);
  redirect("/admin/blog");
}
