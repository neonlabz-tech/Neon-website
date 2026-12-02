"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import type { PortfolioItem } from "@/types";

interface RelatedCaseStudiesCarouselProps {
  items: PortfolioItem[];
}

export function RelatedCaseStudiesCarousel({
  items,
}: RelatedCaseStudiesCarouselProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const updateScrollButtons = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const maxScrollLeft = el.scrollWidth - el.clientWidth;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(maxScrollLeft - el.scrollLeft > 4);
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    updateScrollButtons();

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(updateScrollButtons);
      resizeObserver.observe(el);
    }

    el.addEventListener("scroll", updateScrollButtons, { passive: true });
    window.addEventListener("resize", updateScrollButtons, { passive: true });

    return () => {
      resizeObserver?.disconnect();
      el.removeEventListener("scroll", updateScrollButtons);
      window.removeEventListener("resize", updateScrollButtons);
    };
  }, [updateScrollButtons, items.length]);

  const scrollByCard = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;

    const firstCard = el.firstElementChild as HTMLElement | null;
    const step = firstCard ? firstCard.offsetWidth + 24 : el.clientWidth * 0.8;

    el.scrollBy({
      left: direction * step,
      behavior: "smooth",
    });
  };

  return (
    <div className="relative mt-9">
      {canPrev ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-10 bg-gradient-to-r from-white/90 to-transparent sm:block"
        />
      ) : null}
      {canNext ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-10 bg-gradient-to-l from-white/90 to-transparent sm:block"
        />
      ) : null}

      {canPrev || canNext ? (
        <>
          <button
            type="button"
            aria-label="Scroll related case studies left"
            disabled={!canPrev}
            onClick={() => scrollByCard(-1)}
            className="ios-glass-btn absolute top-1/2 left-2 z-20 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#0f0b24]/15 bg-white/95 text-[#0f0b24] shadow-[0_10px_28px_-6px_rgba(15,11,36,0.22)] transition-all hover:scale-105 hover:border-[#6d3fea]/40 hover:text-[#5b2ee0] disabled:pointer-events-none disabled:opacity-0 sm:-left-4 sm:h-11 sm:w-11 lg:-left-5"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Scroll related case studies right"
            disabled={!canNext}
            onClick={() => scrollByCard(1)}
            className="ios-glass-btn absolute top-1/2 right-2 z-20 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#0f0b24]/15 bg-white/95 text-[#0f0b24] shadow-[0_10px_28px_-6px_rgba(15,11,36,0.22)] transition-all hover:scale-105 hover:border-[#6d3fea]/40 hover:text-[#5b2ee0] disabled:pointer-events-none disabled:opacity-0 sm:-right-4 sm:h-11 sm:w-11 lg:-right-5"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </>
      ) : null}

      <div
        ref={scrollerRef}
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((work) => (
          <Link
            key={work.slug}
            href={`/portfolio/${work.slug}`}
            className="glass-card group flex w-[88%] shrink-0 snap-start flex-col overflow-hidden rounded-3xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#6d3fea]/35 sm:w-[72%] sm:p-6 md:w-[calc((100%-24px)/2)] lg:w-[calc((100%-48px)/3)]"
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#0f0b24]/[0.08] bg-[#f6f4fc]">
              <Image
                src={work.image}
                alt={work.projectTitle}
                fill
                sizes="(max-width: 768px) 88vw, (max-width: 1024px) 45vw, 31vw"
                className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <div className="mt-5 flex flex-1 flex-col justify-between">
              <div>
                <span className="rounded-full border border-[#0f0b24]/[0.08] bg-[#faf9fe] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-[#5b2ee0]">
                  {work.category}
                </span>
                <h3 className="mt-3.5 text-xl font-medium tracking-[-0.02em] text-[#0f0b24] group-hover:text-[#5b2ee0]">
                  {work.projectTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#474269]">
                  {work.tagline}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#0f0b24]/[0.08] pt-4">
                <div className="flex flex-wrap gap-2">
                  {work.metrics.slice(0, 2).map((metric) => (
                    <span
                      key={metric.label}
                      className="rounded-full border border-[#0f0b24]/[0.08] bg-[#faf9fe] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#474269]"
                    >
                      {metric.value}
                    </span>
                  ))}
                </div>

                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#5b2ee0]">
                  <span>Case Study</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
