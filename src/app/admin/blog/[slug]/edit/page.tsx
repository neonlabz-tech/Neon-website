import { notFound } from "next/navigation";
import { requireBlogAdmin } from "@/lib/blog-admin";
import { listBlogPosts } from "@/lib/blog-store";
import { PostEditor } from "../../PostEditor";

export default async function EditArticle({ params }: {
  params: Promise<{ slug: string }>;
}) {
  await requireBlogAdmin();
  const { slug } = await params;
  const posts = await listBlogPosts(true);
  const post = posts.find((entry) => entry.slug === slug);
  if (!post) notFound();
  return <PostEditor post={post} candidates={posts.filter((entry) => entry.slug !== slug)} />;
}
