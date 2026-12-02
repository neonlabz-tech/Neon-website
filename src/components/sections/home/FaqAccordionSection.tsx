"use client";

import React, { useState } from "react";
import { ChevronRight } from "lucide-react";
import { FAQS } from "@/data/company";

export function FaqAccordionSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="faq"
      className="scroll-mt-10 bg-white py-16 sm:scroll-mt-6 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-10 2xl:max-w-[1400px]">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Heading & Subtitle */}
          <div className="lg:col-span-5">
            <h2 className="text-3xl font-bold tracking-[-0.03em] text-[#0f0b24] sm:text-4xl">
              Everything you{" "}
              <span className="neon-gradient-text">need to know</span>
            </h2>
            <p className="mt-3 text-sm text-[#645e8a] sm:text-base">
              Frequently asked questions
            </p>
          </div>

          {/* Right Column: Clean Minimal Accordion List */}
          <div className="divide-y divide-[#0f0b24]/[0.08] lg:col-span-7">
            {FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={faq.question} className="py-1">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleFaq(idx)}
                    className="group flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6d3fea]/45 sm:py-5"
                  >
                    <span className="text-sm font-medium text-[#0f0b24] transition-colors group-hover:text-[#5b2ee0] sm:text-base">
                      {faq.question}
                    </span>
                    <ChevronRight
                      className={`h-4 w-4 shrink-0 text-[#0f0b24] transition-transform duration-200 ${
                        isOpen ? "rotate-90 text-[#5b2ee0]" : ""
                      }`}
                    />
                  </button>

                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <p className="pb-5 pr-8 text-sm leading-relaxed text-[#474269]">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
