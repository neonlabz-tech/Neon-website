import { requireBlogAdmin } from "@/lib/blog-admin";
import { listBlogPosts } from "@/lib/blog-store";
import { PostEditor } from "../PostEditor";

export default async function NewArticle() {
  await requireBlogAdmin();
  return <PostEditor candidates={await listBlogPosts(true)} />;
}
