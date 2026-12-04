"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition, type FormEvent, type ReactNode } from "react";
import { saveArticle } from "../actions";

export function ArticleForm({ slug, children }: { slug: string | null; children: ReactNode }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const notice = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (error) notice.current?.focus();
  }, [error]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const submitter = (event.nativeEvent as SubmitEvent).submitter;
    const form = new FormData(event.currentTarget, submitter ?? undefined);

    setError(null);
    startTransition(async () => {
      try {
        const message = await saveArticle(slug, form);
        if (!message) {
          router.push("/admin/blog");
          router.refresh();
          return;
        }
        setError(message);
      } catch {
        setError("Could not save this post. Try again.");
      }
    });
  }

  return (
    <form method="post" onSubmit={submit} aria-busy={pending}>
      {error && <p ref={notice} tabIndex={-1} role="alert" className="mb-4 rounded-xl bg-red-50 p-4 text-sm text-red-800">{error}</p>}
      {pending && <p role="status" className="mb-4 text-sm text-[var(--color-text-soft)]">Saving post…</p>}
      <fieldset disabled={pending} className="grid min-w-0 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_19.5rem] xl:gap-8">
        {children}
      </fieldset>
    </form>
  );
}
