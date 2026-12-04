import { isBlogAdmin } from "@/lib/blog-admin";
import { blogCollection } from "@/lib/blog-store";

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  if (!process.env.MONGODB_URI) return new Response(null, { status: 404 });
  const { slug } = await params;
  const post = await blogCollection().findOne(
    { _id: slug, deleted: { $ne: true } },
    { projection: { status: 1, cover: 1 } },
  );
  if (!post?.cover || (post.status !== "published" && !(await isBlogAdmin()))) {
    return new Response(null, { status: 404 });
  }
  return new Response(Uint8Array.from(post.cover.data.value()), {
    headers: {
      "Content-Type": post.cover.type,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
