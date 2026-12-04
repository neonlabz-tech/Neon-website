import { Binary, MongoClient } from "mongodb";
import { BLOG_POSTS } from "@/data/blog";
import type { BlogPost } from "@/types";

export type ManagedPost = BlogPost & { status: "draft" | "published" };
type Cover = { data: Binary; type: string; version: string };
type BlogRecord = ManagedPost & { _id: string; deleted?: boolean; cover?: Cover };

let client: MongoClient | undefined;
let seedPromise: Promise<void> | undefined;

export function blogCollection() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is required to manage blog posts.");
  client ??= new MongoClient(uri, { serverSelectionTimeoutMS: 5000 });
  return client.db(process.env.MONGODB_BLOG_DB || "neonlabz_website")
    .collection<BlogRecord>("blog_posts");
}

export async function listBlogPosts(includeDrafts = false): Promise<ManagedPost[]> {
  const originals: ManagedPost[] = BLOG_POSTS.map((post) => ({
    ...post,
    status: "published",
  }));
  if (!process.env.MONGODB_URI) return originals;

  const collection = blogCollection();
  if (includeDrafts) {
    // Import once on admin access. Existing edits and deletion markers always win.
    seedPromise ??= collection.bulkWrite(originals.map((post) => ({
      updateOne: {
        filter: { _id: post.slug },
        update: { $setOnInsert: post },
        upsert: true,
      },
    }))).then(() => undefined).catch((error: unknown) => {
      seedPromise = undefined;
      throw error;
    });
    await seedPromise;
  }

  const records = await collection.find({}, { projection: { cover: 0 } }).sort({ _id: 1 }).toArray();
  const posts = new Map(originals.map((post) => [post.slug, post]));
  for (const { _id, deleted, ...post } of records) {
    if (deleted) posts.delete(_id);
    else posts.set(_id, post);
  }
  return [...posts.values()].filter((post) => includeDrafts || post.status === "published");
}

export async function saveBlogPost(post: ManagedPost, creating: boolean, cover?: Cover) {
  const records = blogCollection();
  if (creating && BLOG_POSTS.some(({ slug }) => slug === post.slug)) {
    throw new Error("This URL is reserved by an existing article.");
  }
  if (creating) {
    await records.insertOne({ _id: post.slug, ...post, cover });
    return;
  }
  const seed = BLOG_POSTS.some(({ slug }) => slug === post.slug);
  const result = await records.updateOne(
    { _id: post.slug, deleted: { $ne: true } },
    { $set: cover ? { ...post, cover } : post },
    { upsert: seed },
  );
  if (!result.matchedCount && !result.upsertedCount) throw new Error("This post no longer exists.");
}

export async function deleteBlogPost(post: ManagedPost) {
  const records = blogCollection();
  if (BLOG_POSTS.some(({ slug }) => slug === post.slug)) {
    await records.replaceOne({ _id: post.slug }, { _id: post.slug, ...post, deleted: true }, { upsert: true });
    return;
  }
  await records.deleteOne({ _id: post.slug });
}

export function makeCover(data: ArrayBuffer, type: string, version: string): Cover {
  return { data: new Binary(new Uint8Array(data)), type, version };
}
