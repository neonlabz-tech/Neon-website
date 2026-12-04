import type { JSONContent } from "@tiptap/core";
import StarterKit from "@tiptap/starter-kit";
import { TableKit } from "@tiptap/extension-table";
import TextAlign from "@tiptap/extension-text-align";
import type { BlogPost } from "@/types";

export const blogArticleExtensions = [
  StarterKit.configure({
    heading: { levels: [2, 3] },
    link: { openOnClick: false, enableClickSelection: true },
    codeBlock: false,
    code: false,
    blockquote: false,
    horizontalRule: false,
    strike: false,
  }),
  TextAlign.configure({ types: ["heading", "paragraph"], alignments: ["left", "center", "right"] }),
  TableKit.configure({ table: { resizable: true, renderWrapper: true } }),
];

export function getArticleContent(post?: BlogPost): JSONContent {
  if (post?.articleContent) return post.articleContent;

  const legacyContent = post?.sections.flatMap(({ heading, body }) => [
    { type: "heading", attrs: { level: 2 }, content: [{ type: "text", text: heading }] },
    ...body.split(/\r?\n\r?\n/).map((paragraph) => ({
      type: "paragraph",
      content: paragraph.split(/\r?\n/).flatMap((line, index) => [
        ...(index ? [{ type: "hardBreak" }] : []),
        ...(line ? [{ type: "text", text: line }] : []),
      ]),
    })),
  ]);

  return { type: "doc", content: legacyContent?.length ? legacyContent : [{ type: "paragraph" }] };
}
