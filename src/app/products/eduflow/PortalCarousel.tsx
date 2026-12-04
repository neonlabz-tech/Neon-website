"use client";

import Image, { type StaticImageData } from "next/image";
import {
  ArrowUpRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Shield,
} from "lucide-react";
import { useEffect, useState } from "react";
import styles from "./eduflow.module.css";

type Portal = {
  id: string;
  name: string;
  title: string;
  description: string;
  icon: "admin" | "teacher" | "student";
  highlights: string[];
  image: StaticImageData;
  alt: string;
  caption: string;
};

const PORTAL_ICONS = {
  admin: Shield,
  teacher: GraduationCap,
  student: BookOpen,
} as const;

const sideArrowStyle =
  "inline-flex size-9 cursor-pointer items-center justify-center rounded-full border border-[#6d3fea]/20 bg-white/90 text-[#5b2ee0] shadow-md backdrop-blur-sm transition-all hover:scale-105 hover:bg-[#eee7ff] focus-visible:outline-2 focus-visible:outline-[#6d3fea] sm:size-10";

export function PortalCarousel({ portals }: { portals: Portal[] }) {
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const active = portals[index];

  useEffect(() => {
    if (hovered) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setIndex((current) => (current + 1) % portals.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [hovered, index, portals.length]);

  function goTo(next: number) {
    setIndex((next + portals.length) % portals.length);
  }

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label="EduFlow portal previews"
      className={`${styles.card} rounded-3xl p-3 sm:p-5 lg:p-6`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3 sm:mb-4">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Choose a portal">
          {portals.map((portal, position) => {
            const Icon = PORTAL_ICONS[portal.icon];
            const isActive = index === position;
            return (
              <button
                key={portal.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => goTo(position)}
                className="relative inline-flex cursor-pointer items-center gap-2 overflow-hidden rounded-full border border-[#6d3fea]/15 bg-[#f6f4fc] px-3 py-2 text-sm font-medium text-[#5b2ee0] transition-colors hover:bg-[#eee7ff] focus-visible:outline-2 focus-visible:outline-[#6d3fea] aria-pressed:border-[#6d3fea] aria-pressed:bg-[#6d3fea] aria-pressed:text-white sm:px-4"
              >
                <Icon className="size-4" aria-hidden="true" />
                <span>{portal.name}</span>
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
      </div>
      <div className="relative">
        <div className="overflow-hidden rounded-2xl border border-[#6d3fea]/15 bg-[#f6f4fc]">
          <div className="flex transition-transform duration-500 ease-out motion-reduce:transition-none" style={{ transform: `translateX(-${index * 100}%)` }}>
            {portals.map((portal, position) => (
              <div key={portal.id} className="relative aspect-[2/1] w-full shrink-0" aria-hidden={index !== position}>
                <Image src={portal.image} alt={portal.alt} fill sizes="(max-width: 1280px) 94vw, 1160px" className="object-contain" />
              </div>
            ))}
          </div>
        </div>
        <button
          type="button"
          className={`${sideArrowStyle} absolute top-1/2 left-2 z-10 -translate-y-1/2 sm:left-3`}
          aria-label="Previous portal"
          onClick={() => goTo(index - 1)}
        >
          <ChevronLeft className="size-4 sm:size-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          className={`${sideArrowStyle} absolute top-1/2 right-2 z-10 -translate-y-1/2 sm:right-3`}
          aria-label="Next portal"
          onClick={() => goTo(index + 1)}
        >
          <ChevronRight className="size-4 sm:size-5" aria-hidden="true" />
        </button>
      </div>
      <div className="flex flex-wrap items-start justify-between gap-3 px-1 pb-2 pt-4 sm:gap-6 sm:px-2 sm:pt-5" aria-live={hovered ? "polite" : "off"}>
        <div key={active.id} className={styles.portalTextReveal}>
          <h3 className="text-xl font-medium tracking-[-0.025em] text-[#0f0b24] sm:text-2xl">{active.title}</h3>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#474269] sm:text-base">{active.description}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {active.highlights.map((highlight) => (
              <span
                key={highlight}
                className="rounded-full border border-[#6d3fea]/15 bg-[#f6f4fc] px-3 py-1 text-xs font-medium text-[#5b2ee0]"
              >
                {highlight}
              </span>
            ))}
          </div>
        </div>
        <a href={active.image.src} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-medium text-[#5b2ee0] hover:underline" aria-label={`View full-size ${active.caption.toLowerCase()} screenshot in a new tab`}>
          View full size <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
