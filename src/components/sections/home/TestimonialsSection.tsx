"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Quote, Star } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { CLIENT_TESTIMONIALS } from "@/data/testimonials";

const STEP_INTERVAL_MS = 3200;

export function TestimonialsSection() {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const resetTimerRef = useRef<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [centeredIndex, setCenteredIndex] = useState(0);

  const updateCenteredCard = useCallback(() => {
    const container = scrollRef.current;
    if (!container) return;

    const cards = container.querySelectorAll<HTMLElement>("article");
    if (cards.length === 0) return;

    const containerCenter = container.scrollLeft + container.clientWidth / 2;
    let closestIdx = 0;
    let minDist = Infinity;

    cards.forEach((card, idx) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const dist = Math.abs(containerCenter - cardCenter);
      if (dist < minDist) {
        minDist = dist;
        closestIdx = idx;
      }
    });

    setCenteredIndex(closestIdx);
  }, []);

  const getStepSize = (container: HTMLDivElement) => {
    const cards = container.querySelectorAll<HTMLElement>("article");
    if (cards.length >= 2) {
      return cards[1].offsetLeft - cards[0].offsetLeft;
    }
    return cards[0] ? cards[0].offsetWidth + 20 : 370;
  };

  useEffect(() => {
    updateCenteredCard();
    window.addEventListener("resize", updateCenteredCard);
    return () => window.removeEventListener("resize", updateCenteredCard);
  }, [updateCenteredCard]);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches || isPaused) return;

    const container = scrollRef.current;
    if (!container) return;

    const timer = window.setInterval(() => {
      if (document.hidden || motionQuery.matches) return;

      const step = getStepSize(container);
      const halfWidth = container.scrollWidth / 2;
      if (step <= 0 || halfWidth <= 0) return;

      const currentIdx = Math.round(container.scrollLeft / step);
      const nextLeft = (currentIdx + 1) * step;

      container.scrollTo({ left: nextLeft, behavior: "smooth" });

      if (nextLeft >= halfWidth) {
        if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current);
        resetTimerRef.current = window.setTimeout(() => {
          if (container.scrollLeft >= halfWidth - 2) {
            container.scrollTo({
              left: container.scrollLeft - halfWidth,
              behavior: "auto",
            });
            updateCenteredCard();
          }
        }, 550);
      }
    }, STEP_INTERVAL_MS);

    return () => {
      window.clearInterval(timer);
      if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current);
    };
  }, [isPaused, updateCenteredCard]);

  const handleScroll = () => {
    const container = scrollRef.current;
    if (!container) return;

    const halfWidth = container.scrollWidth / 2;
    if (halfWidth > 0 && isPaused && container.scrollLeft >= halfWidth) {
      container.scrollTo({
        left: container.scrollLeft - halfWidth,
        behavior: "auto",
      });
    }

    updateCenteredCard();
  };

  return (
    <section
      id="testimonials"
      aria-label="Client Testimonials"
      className="relative bg-white py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 2xl:max-w-[1560px]">
        <div className="text-center">
          <Eyebrow label="CLIENT TESTIMONIALS" />
          <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-bold tracking-[-0.03em] text-[#0f0b24] sm:text-4xl lg:text-5xl">
            Trusted by{" "}
            <span className="neon-gradient-text">Happy Clients</span>
          </h2>
        </div>

        <div className="relative mt-6 sm:mt-8">
          {/* Soft edge fade masks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-20 w-8 bg-gradient-to-r from-white to-transparent sm:w-16 lg:w-24"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-20 w-8 bg-gradient-to-l from-white to-transparent sm:w-16 lg:w-24"
          />

          <div
            ref={scrollRef}
            onScroll={handleScroll}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={() => setIsPaused(true)}
            onTouchEnd={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) {
                setIsPaused(false);
              }
            }}
            className="flex snap-x snap-mandatory flex-nowrap items-stretch gap-5 overflow-x-auto px-4 py-8 [scrollbar-width:none] sm:px-8 [&::-webkit-scrollbar]:hidden"
          >
            {[0, 1].map((groupIndex) =>
              CLIENT_TESTIMONIALS.map((item, itemIdx) => {
                const flatIndex =
                  groupIndex * CLIENT_TESTIMONIALS.length + itemIdx;
                const isCentered = flatIndex === centeredIndex;

                return (
                  <article
                    key={`${groupIndex}-${item.id}`}
                    aria-hidden={groupIndex === 1 || undefined}
                    className={`glass-card relative flex w-[300px] shrink-0 snap-center flex-col justify-between rounded-3xl !border-[1.5px] p-5 transition-all duration-500 ease-out sm:w-[340px] sm:p-6 lg:w-[350px] ${
                      isCentered
                        ? "z-10 scale-[1.04] opacity-100 !border-[#6d3fea]/60 shadow-[0_24px_54px_-16px_rgba(109,63,234,0.22)]"
                        : "z-0 scale-[0.94] !border-[#6d3fea]/20 opacity-75 hover:opacity-95"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <div
                          className="flex items-center gap-1"
                          aria-label={`${item.rating} out of 5 stars`}
                        >
                          {Array.from({ length: item.rating }).map((_, i) => (
                            <Star
                              key={i}
                              className="h-4 w-4 fill-amber-400 text-amber-400"
                            />
                          ))}
                          <span className="ml-2 font-mono text-xs font-semibold text-[#5b2ee0]">
                            5.0
                          </span>
                        </div>

                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#0f0b24]/[0.08] bg-[#f6f4fc] text-[#6d3fea]">
                          <Quote className="h-4 w-4" />
                        </span>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-[#474269] sm:text-base">
                        &ldquo;{item.quote}&rdquo;
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-[#0f0b24]/[0.08] pt-4">
                      <div>
                        <h3 className="text-sm font-semibold text-[#0f0b24] sm:text-base">
                          {item.client}
                        </h3>
                        <p className="text-xs text-[#645e8a]">
                          {item.projectType}
                        </p>
                      </div>

                      <span className="shrink-0 whitespace-nowrap rounded-full border border-[#6d3fea]/20 bg-[#f6f4fc] px-3 py-1 text-[11px] font-medium text-[#5b2ee0]">
                        Verified Client
                      </span>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
