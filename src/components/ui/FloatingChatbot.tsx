"use client";

import React, { useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { RotateCcw, Send, Sparkles, X } from "lucide-react";
import { COMPANY_INFO, FAQS } from "@/data/company";
import { ROUTES } from "@/constants/navigation";
import styles from "./FloatingChatbot.module.css";

const avatar = "/images/brand/neon-chatbot-avatar.png";

interface ChatMessage {
  id: string;
  sender: "bot" | "user";
  text: string;
  showContactLink?: boolean;
}

const INITIAL_MESSAGE: ChatMessage = {
  id: "welcome",
  sender: "bot",
  text: "Hi! How can I help? Choose an FAQ below or type your question.",
};

const STOP_WORDS = new Set([
  "a",
  "an",
  "and",
  "are",
  "can",
  "do",
  "does",
  "for",
  "how",
  "i",
  "in",
  "is",
  "it",
  "labz",
  "neon",
  "of",
  "on",
  "or",
  "the",
  "to",
  "we",
  "what",
  "with",
  "you",
  "your",
]);

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length > 1 && !STOP_WORDS.has(word));
}

function findFaqReply(input: string): { text: string; showContactLink?: boolean } {
  const trimmed = input.trim().toLowerCase();
  if (/^(hi|hello|hey|good morning|good afternoon|good evening)\b/.test(trimmed)) {
    return {
      text: "Hello! How can I help you today? You can ask about Neon Labz services, timelines, support, or how to get started.",
    };
  }

  const queryTokens = tokenize(trimmed);
  if (queryTokens.length > 0) {
    let bestScore = 0;
    let bestFaq = FAQS[0];

    for (const faq of FAQS) {
      const hayTokens = new Set([
        ...tokenize(faq.question),
        ...tokenize(faq.answer),
      ]);
      let score = 0;
      for (const token of queryTokens) {
        if (hayTokens.has(token)) {
          score += 2;
        } else {
          for (const hay of hayTokens) {
            if (hay.includes(token) || token.includes(hay)) {
              score += 1;
              break;
            }
          }
        }
      }
      if (score > bestScore) {
        bestScore = score;
        bestFaq = faq;
      }
    }

    if (bestScore >= 2) {
      return { text: bestFaq.answer };
    }
  }

  return {
    text: `I couldn't find an exact match in our FAQs. You can pick one of the questions below, or reach our team directly at ${COMPANY_INFO.email}.`,
    showContactLink: true,
  };
}

export function FloatingChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const askedQuestions = new Set(
    messages.filter((message) => message.sender === "user").map((message) => message.text.toLowerCase())
  );
  const remainingFaqs = FAQS.filter(({ question }) => !askedQuestions.has(question.toLowerCase()));
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const nextIdRef = useRef(0);

  useEffect(() => {
    if (isOpen) {
      endRef.current?.scrollIntoView({ behavior: "smooth" });
      inputRef.current?.focus();
    }
  }, [isOpen, messages]);

  useEffect(() => {
    if (!isOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setIsOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  function addExchange(questionText: string, reply: { text: string; showContactLink?: boolean }) {
    const id = ++nextIdRef.current;
    setMessages((prev) => [
      ...prev,
      { id: `u-${id}`, sender: "user", text: questionText },
      {
        id: `b-${id}`,
        sender: "bot",
        text: reply.text,
        showContactLink: reply.showContactLink,
      },
    ]);
  }

  function handleFaqClick(question: string, answer: string) {
    addExchange(question, { text: answer });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    const reply = findFaqReply(trimmed);
    addExchange(trimmed, reply);
    setInput("");
  }

  function handleReset() {
    setMessages([INITIAL_MESSAGE]);
    setInput("");
  }

  return (
    <aside
      aria-label="Neon Labz FAQ Chatbot"
      className="fixed right-5 bottom-5 z-50 flex flex-col items-end gap-3 sm:right-7 sm:bottom-7"
    >
      {isOpen ? (
        <section
          role="dialog"
          aria-label="Neon Labz Assistant"
          className="flex h-[min(76vh,34rem)] w-[min(calc(100vw-2.5rem),23.5rem)] flex-col overflow-hidden rounded-3xl border border-[#6d3fea]/20 bg-white shadow-[0_24px_64px_-12px_rgba(15,11,36,0.28)]"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-3 bg-gradient-to-r from-[#4f28c9] via-[#6d3fea] to-[#8c2bff] px-4 py-3.5 text-white">
            <div className="flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-full bg-white/15 ring-1 ring-white/25">
                <Image src={avatar} alt="" width={34} height={34} className="size-[34px] object-contain" />
              </span>
              <div>
                <h2 className="text-sm font-semibold tracking-[-0.01em]">
                  Neon Labz Assistant
                </h2>
                <p className="flex items-center gap-1.5 text-[11px] text-white/80">
                  <span className="size-1.5 rounded-full bg-emerald-300" />
                  FAQ Support
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleReset}
                aria-label="Reset conversation"
                title="Reset chat"
                className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/15 hover:text-white"
              >
                <RotateCcw className="size-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close chatbot"
                className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/15 hover:text-white"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="min-h-0 flex-1 space-y-3 overflow-y-auto bg-[#faf9fe] px-4 py-3.5">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                    msg.sender === "user"
                      ? "rounded-br-md bg-[#6d3fea] text-white shadow-xs"
                      : "rounded-bl-md border border-[#6d3fea]/12 bg-white text-[#0f0b24] shadow-xs"
                  }`}
                >
                  <p>{msg.text}</p>
                  {msg.showContactLink ? (
                    <Link
                      href={ROUTES.contact}
                      onClick={() => setIsOpen(false)}
                      className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#5b2ee0] hover:underline"
                    >
                      Go to Contact Page →
                    </Link>
                  ) : null}
                </div>
              </div>
            ))}

            {/* Quick FAQ suggestions */}
            {remainingFaqs.length > 0 && <div className="pt-1">
              <p className="mb-2 flex items-center gap-1 text-[11px] font-semibold tracking-[0.06em] text-[#54476d] uppercase">
                <Sparkles className="size-3 text-[#6d3fea]" aria-hidden="true" />
                Frequently Asked Questions
              </p>
              <div className="flex flex-wrap gap-1.5">
                {remainingFaqs.map((faq) => (
                  <button
                    key={faq.question}
                    type="button"
                    onClick={() => handleFaqClick(faq.question, faq.answer)}
                    className="cursor-pointer rounded-xl border border-[#6d3fea]/20 bg-white px-2.5 py-1.5 text-left text-xs font-medium text-[#4f28c9] transition-colors hover:border-[#6d3fea]/45 hover:bg-[#f3edff]"
                  >
                    {faq.question}
                  </button>
                ))}
              </div>
            </div>}
            <div ref={endRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-[#0f0b24]/10 bg-white px-3 py-2.5"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask a question..."
              aria-label="Ask a question"
              className="flex-1 rounded-full border border-[#0f0b24]/15 bg-[#faf9fe] px-3.5 py-2 text-xs text-[#0f0b24] placeholder:text-[#645e8a] focus-visible:outline-2 focus-visible:outline-[#6d3fea]"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              aria-label="Send message"
              className="inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-gradient-to-tr from-[#6d3fea] to-[#9b5cff] text-white shadow-sm transition-transform hover:scale-105 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Send className="size-4" aria-hidden="true" />
            </button>
          </form>
        </section>
      ) : null}

      {/* Floating Launcher Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close Neon Labz FAQ chatbot" : "Open Neon Labz FAQ chatbot"}
        className={`${styles.launcher} relative flex cursor-pointer items-center justify-center text-white transition-transform duration-200 motion-safe:hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9b5cff] ${
          isOpen
            ? "size-14 rounded-full bg-gradient-to-tr from-[#5b2ee0] to-[#9b5cff] shadow-lg sm:size-15"
            : "size-28 rounded-3xl sm:size-32"
        }`}
      >
        {isOpen ? (
          <Image src={avatar} alt="" width={56} height={56} className="size-[92%] object-contain" />
        ) : (
          <>
            <span aria-hidden="true" className="pointer-events-none absolute inset-x-5 bottom-3 h-5 rounded-full bg-[#713eff]/55 blur-lg" />
            <span aria-hidden="true" className={`${styles.mascot} relative block size-full drop-shadow-[0_6px_10px_rgba(46,18,104,0.35)]`} />
          </>
        )}

        {!isOpen ? (
          <span
            role="tooltip"
            className={`${styles.greeting} pointer-events-none absolute right-[85%] inline-flex items-center whitespace-nowrap rounded-full border border-white/20 bg-[#0f0b24]/90 px-3.5 py-1.5 text-xs font-semibold text-white shadow-xl backdrop-blur-md`}
          >
            <span className="mr-1.5 h-2 w-2 rounded-full bg-[#9b5cff]" />
            Hi! How can I help?
          </span>
        ) : null}
      </button>
    </aside>
  );
}
