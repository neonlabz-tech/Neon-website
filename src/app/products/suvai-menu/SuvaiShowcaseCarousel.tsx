"use client";

import Image, { type StaticImageData } from "next/image";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import styles from "./suvai-menu.module.css";

export type SuvaiHeroSlide = {
  id: string;
  label: string;
  image: StaticImageData;
  alt: string;
};

const sideArrowStyle =
  "inline-flex size-8 cursor-pointer items-center justify-center rounded-full border border-[#6d3fea]/20 bg-white/90 text-[#5b2ee0] shadow-md backdrop-blur-sm transition-all hover:scale-105 hover:bg-[#eee7ff] focus-visible:outline-2 focus-visible:outline-[#6d3fea] sm:size-9";

export function SuvaiShowcaseCarousel({ slides }: { slides: SuvaiHeroSlide[] }) {
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const active = slides[index];

  useEffect(() => {
    if (hovered) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setIndex((current) => (current + 1) % slides.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [hovered, index, slides.length]);

  function goTo(next: number) {
    setIndex((next + slides.length) % slides.length);
  }

  return (
    <figure
      role="group"
      aria-roledescription="carousel"
      aria-label="Suvai Menu product previews"
      className={`${styles.card} relative overflow-hidden rounded-3xl p-2.5 sm:p-4`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="mb-2.5 flex items-center justify-between gap-3 rounded-xl border border-[#6d3fea]/10 bg-[#faf9fe] px-3 py-2">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-[#e2d8fc]" />
          <span className="size-2.5 rounded-full bg-[#cbb7fa]" />
          <span className="size-2.5 rounded-full bg-[#6d3fea]/60" />
        </div>
        <a
          href="https://suvai-menu.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-[#6d3fea]/15 bg-white px-3 py-0.5 font-mono text-[11px] font-medium text-[#5b2ee0] hover:underline"
        >
          suvai-menu.vercel.app
        </a>
        <span className="w-8" aria-hidden="true" />
      </div>

      <div className="relative">
        <div className="overflow-hidden rounded-xl border border-[#6d3fea]/15 bg-[#f6f4fc]">
          <div
            className="flex transition-transform duration-500 ease-out motion-reduce:transition-none"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {slides.map((slide, position) => (
              <div
                key={slide.id}
                className="relative aspect-[2/1] w-full shrink-0"
                aria-hidden={index !== position}
              >
                <a
                  href={slide.image.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={index === position ? 0 : -1}
                  className="block h-full w-full focus-visible:outline-2 focus-visible:outline-[#6d3fea]"
                  aria-label={`Open full-size ${slide.label.toLowerCase()} screenshot in a new tab`}
                >
                  <Image
                    src={slide.image}
                    alt={slide.alt}
                    fill
                    priority={position === 0}
                    sizes="(max-width: 1023px) 94vw, 59vw"
                    className="object-contain transition-transform duration-500 ease-out hover:scale-[1.015]"
                  />
                </a>
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          className={`${sideArrowStyle} absolute top-1/2 left-2 z-10 -translate-y-1/2 sm:left-3`}
          aria-label="Previous preview"
          onClick={() => goTo(index - 1)}
        >
          <ChevronLeft className="size-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          className={`${sideArrowStyle} absolute top-1/2 right-2 z-10 -translate-y-1/2 sm:right-3`}
          aria-label="Next preview"
          onClick={() => goTo(index + 1)}
        >
          <ChevronRight className="size-4" aria-hidden="true" />
        </button>
      </div>

      <figcaption className="flex flex-wrap items-center justify-between gap-2 px-1.5 pb-1 pt-2.5 sm:px-2">
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Select preview">
          {slides.map((slide, position) => {
            const isActive = index === position;
            return (
              <button
                key={slide.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => goTo(position)}
                className="relative cursor-pointer overflow-hidden rounded-full border border-[#6d3fea]/15 bg-[#f6f4fc] px-2.5 py-1 text-xs font-medium text-[#5b2ee0] transition-colors hover:bg-[#eee7ff] focus-visible:outline-2 focus-visible:outline-[#6d3fea] aria-pressed:border-[#6d3fea] aria-pressed:bg-[#6d3fea] aria-pressed:text-white"
              >
                <span>{slide.label}</span>
                {isActive ? (
                  <span
                    key={index}
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 bottom-0 h-0.5 bg-white/75 ${styles.progressBar} ${hovered ? styles.progressPaused : ""}`}
                  />
                ) : null}
              </button>
            );
          })}
        </div>
        <a
          href={active.image.src}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-medium text-[#5b2ee0] hover:underline"
          aria-label={`View full-size ${active.label.toLowerCase()} screenshot in a new tab`}
        >
          View full size <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </a>
      </figcaption>
    </figure>
  );
}
