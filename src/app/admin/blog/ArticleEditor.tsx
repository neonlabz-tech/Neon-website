"use client";

import type { JSONContent } from "@tiptap/core";
import { EditorContent, useEditor, useEditorState } from "@tiptap/react";
import {
  AlignCenter, AlignLeft, AlignRight, Bold, Italic, Link2, List, ListOrdered,
  Redo2, Table2, Underline, Undo2, type LucideIcon,
} from "lucide-react";
import { useState } from "react";
import { blogArticleExtensions } from "@/lib/blog-article";

function FormatButton({ label, icon: Icon, onClick, active, disabled }: {
  label: string;
  icon?: LucideIcon;
  onClick: () => void;
  active?: boolean;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={active}
      disabled={disabled}
      onMouseDown={(event) => event.preventDefault()}
      onClick={onClick}
      className="blog-format-button"
    >
      {Icon ? <Icon className="size-4" aria-hidden="true" /> : label}
    </button>
  );
}

export function ArticleEditor({ content }: { content: JSONContent }) {
  const [serialized, setSerialized] = useState(() => JSON.stringify(content));
  const [link, setLink] = useState<string | null>(null);
  const [invalidLink, setInvalidLink] = useState(false);
  const editor = useEditor({
    extensions: blogArticleExtensions,
    content,
    immediatelyRender: false,
    editorProps: {
      attributes: {
        class: "blog-prose blog-editor-body",
        role: "textbox",
        "aria-labelledby": "article-heading",
        "aria-multiline": "true",
      },
    },
    onUpdate: ({ editor: updated }) => setSerialized(JSON.stringify(updated.getJSON())),
  });

  const state = useEditorState({
    editor,
    selector: ({ editor: current }) => current && ({
      block: current.isActive("heading", { level: 2 }) ? "h2" :
        current.isActive("heading", { level: 3 }) ? "h3" : "paragraph",
      alignLeft: current.isActive({ textAlign: "left" }) ||
        (!current.isActive({ textAlign: "center" }) && !current.isActive({ textAlign: "right" })),
      alignCenter: current.isActive({ textAlign: "center" }),
      alignRight: current.isActive({ textAlign: "right" }),
      bold: current.isActive("bold"),
      italic: current.isActive("italic"),
      underline: current.isActive("underline"),
      bulletList: current.isActive("bulletList"),
      orderedList: current.isActive("orderedList"),
      link: current.isActive("link"),
      table: current.isActive("table"),
      canUndo: current.can().undo(),
      canRedo: current.can().redo(),
      canMergeOrSplit: current.can().mergeOrSplit(),
    }),
  });

  function applyLink() {
    if (!editor || link === null) return;
    const href = link.trim();
    const command = editor.chain().focus().extendMarkRange("link");
    if (href ? command.setLink({ href }).run() : command.unsetLink().run()) {
      setInvalidLink(false);
      setLink(null);
    } else {
      setInvalidLink(true);
    }
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--color-border-strong)] bg-white">
      <input name="articleContent" type="hidden" value={serialized} readOnly />
      {editor && state && (
        <div className="border-b border-[var(--color-border)] bg-[var(--color-surface-faint)]">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 p-2 sm:px-3" role="group" aria-label="Article formatting">
            <div className="flex items-center gap-0.5">
              <FormatButton icon={Undo2} label="Undo" disabled={!state.canUndo} onClick={() => editor.chain().focus().undo().run()} />
              <FormatButton icon={Redo2} label="Redo" disabled={!state.canRedo} onClick={() => editor.chain().focus().redo().run()} />
            </div>
            <select
              className="blog-format-button border border-[var(--color-border)] bg-white"
              aria-label="Text style"
              value={state.block}
              onChange={({ target }) => {
                const command = editor.chain().focus();
                if (target.value === "paragraph") command.setParagraph().run();
                else command.setHeading({ level: target.value === "h2" ? 2 : 3 }).run();
              }}
            >
              <option value="paragraph">Paragraph</option>
              <option value="h2">Heading 2</option>
              <option value="h3">Heading 3</option>
            </select>
            <div className="flex items-center gap-0.5 border-l border-[var(--color-border)] pl-2">
              <FormatButton icon={Bold} label="Bold" active={state.bold} onClick={() => editor.chain().focus().toggleBold().run()} />
              <FormatButton icon={Italic} label="Italic" active={state.italic} onClick={() => editor.chain().focus().toggleItalic().run()} />
              <FormatButton icon={Underline} label="Underline" active={state.underline} onClick={() => editor.chain().focus().toggleUnderline().run()} />
              <FormatButton icon={Link2} label="Add or edit link" active={state.link || link !== null} onClick={() => {
                setInvalidLink(false);
                setLink(link === null ? editor.getAttributes("link").href ?? "" : null);
              }} />
            </div>
            <div className="flex items-center gap-0.5 border-l border-[var(--color-border)] pl-2">
              <FormatButton icon={List} label="Bulleted list" active={state.bulletList} onClick={() => editor.chain().focus().toggleBulletList().run()} />
              <FormatButton icon={ListOrdered} label="Numbered list" active={state.orderedList} onClick={() => editor.chain().focus().toggleOrderedList().run()} />
            </div>
            <div className="flex items-center gap-0.5 border-l border-[var(--color-border)] pl-2">
              <FormatButton icon={AlignLeft} label="Align left" active={state.alignLeft} onClick={() => editor.chain().focus().setTextAlign("left").run()} />
              <FormatButton icon={AlignCenter} label="Align center" active={state.alignCenter} onClick={() => editor.chain().focus().setTextAlign("center").run()} />
              <FormatButton icon={AlignRight} label="Align right" active={state.alignRight} onClick={() => editor.chain().focus().setTextAlign("right").run()} />
            </div>
            <FormatButton icon={Table2} label="Insert table" disabled={state.table} onClick={() => editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()} />
          </div>
          {link !== null && (
            <div className="flex flex-wrap items-center gap-2 border-t border-[var(--color-border)] p-3">
              <input
                aria-label="Link URL"
                value={link}
                onChange={({ target }) => { setLink(target.value); setInvalidLink(false); }}
                onKeyDown={(event) => {
                  if (event.key === "Enter") { event.preventDefault(); applyLink(); }
                  if (event.key === "Escape") { setLink(null); editor.commands.focus(); }
                }}
                placeholder="https://example.com"
                className="blog-admin-input min-w-36 flex-1"
                autoFocus
              />
              <FormatButton label="Apply link" onClick={applyLink} />
              {state.link && <FormatButton label="Remove link" onClick={() => {
                editor.chain().focus().extendMarkRange("link").unsetLink().run();
                setLink(null);
              }} />}
              <FormatButton label="Cancel" onClick={() => { setLink(null); editor.commands.focus(); }} />
              {invalidLink && <p className="w-full text-sm text-red-700" role="alert">Enter a valid link.</p>}
            </div>
          )}
          {state.table && (
            <div className="flex flex-wrap items-center gap-1 border-t border-[var(--color-border)] p-2 sm:px-3" role="group" aria-label="Table formatting">
              <FormatButton label="Add row" onClick={() => editor.chain().focus().addRowAfter().run()} />
              <FormatButton label="Add column" onClick={() => editor.chain().focus().addColumnAfter().run()} />
              <FormatButton label="Remove row" onClick={() => editor.chain().focus().deleteRow().run()} />
              <FormatButton label="Remove column" onClick={() => editor.chain().focus().deleteColumn().run()} />
              <FormatButton label="Header row" onClick={() => editor.chain().focus().toggleHeaderRow().run()} />
              <FormatButton label="Merge or split cells" disabled={!state.canMergeOrSplit} onClick={() => editor.chain().focus().mergeOrSplit().run()} />
              <FormatButton label="Remove table" onClick={() => editor.chain().focus().deleteTable().run()} />
            </div>
          )}
        </div>
      )}
      <EditorContent editor={editor} />
    </div>
  );
}
