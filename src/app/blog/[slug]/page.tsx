import type { Metadata } from "next";
import { cache } from "react";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { renderToReactElement } from "@tiptap/static-renderer/pm/react";
import { ROUTES } from "@/constants/navigation";
import { blogArticleExtensions } from "@/lib/blog-article";
import { listBlogPosts } from "@/lib/blog-store";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { CtaConnectBanner } from "@/components/sections/shared/CtaConnectBanner";

export const dynamic = "force-dynamic";

const getPosts = cache(() => listBlogPosts());

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = (await getPosts()).find((p) => p.slug === slug);
  if (!post) return { title: "Insights" };
  const url = `${ROUTES.blog}/${post.slug}`;
  return {
    title: post.seoTitle,
    description: post.excerpt,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: post.seoTitle,
      description: post.excerpt,
      images: [{ url: post.image, alt: post.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.seoTitle,
      description: post.excerpt,
      images: [{ url: post.image, alt: post.imageAlt }],
    },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const posts = await getPosts();
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }
  const relatedPosts = post.relatedSlugs.flatMap((relatedSlug) => {
    const related = posts.find((entry) => entry.slug === relatedSlug);
    return related ? [related] : [];
  });

  return (
    <div className="relative overflow-x-clip bg-white pt-28 sm:pt-36">
      <article className="mx-auto w-full max-w-[1440px] px-4 pb-16 sm:px-6 lg:px-10 2xl:max-w-[1560px]">
        <Link
          href={ROUTES.blog}
          className="inline-flex items-center gap-2 text-sm text-[#474269] transition-colors hover:text-[#0f0b24]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Insights</span>
        </Link>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-6">
            <Eyebrow label={post.category} align="left" />
            <h1 className="mt-5 text-3xl font-medium tracking-[-0.03em] text-[#0f0b24] sm:text-5xl lg:text-[46px] lg:leading-[1.08]">
              {post.title}
            </h1>
            <div className="mt-4 flex items-center gap-4 font-mono text-xs text-[#645e8a]">
              <span>{post.date}</span>
              <span>•</span>
              <span>{post.readTime}</span>
            </div>
            <p className="mt-5 text-base leading-relaxed text-[#474269] sm:text-lg">
              {post.excerpt}
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="glass-card-strong overflow-hidden rounded-3xl p-3 sm:p-4">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#0f0b24]/[0.08] bg-[#f6f4fc]">
                <Image
                  src={post.image}
                  alt={post.imageAlt}
                  unoptimized={post.image.startsWith("/api/blog-cover/")}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {post.articleContent ? (
          <div className="glass-card-strong mt-10 rounded-3xl p-5 sm:p-10">
            <div className="blog-prose mx-auto max-w-4xl">
              {renderToReactElement({ content: post.articleContent, extensions: blogArticleExtensions })}
            </div>
          </div>
        ) : (
          <div className="glass-card-strong mt-10 grid grid-cols-1 gap-8 rounded-3xl p-7 sm:p-10 lg:grid-cols-2 lg:gap-10">
            {post.sections.map((section) => (
              <section key={section.heading} className="space-y-3">
                <h2 className="text-xl font-medium text-[#0f0b24] sm:text-2xl">
                  {section.heading}
                </h2>
                <p className="whitespace-pre-line text-sm leading-relaxed text-[#474269] sm:text-base">
                  {section.body}
                </p>
              </section>
            ))}
          </div>
        )}
        <section className="mt-12" aria-labelledby="related-articles">
          <h2 id="related-articles" className="text-2xl font-medium text-[#0f0b24]">
            Related articles
          </h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {relatedPosts.map((related) => (
              <Link
                key={related.slug}
                href={`${ROUTES.blog}/${related.slug}`}
                className="glass-card-strong group overflow-hidden rounded-2xl"
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image
                    src={related.image}
                    alt=""
                    unoptimized={related.image.startsWith("/api/blog-cover/")}
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="space-y-2 p-5">
                  <h3 className="font-medium text-[#0f0b24] group-hover:underline">
                    {related.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#474269]">
                    {related.excerpt}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </article>

      <CtaConnectBanner />
    </div>
  );
}
