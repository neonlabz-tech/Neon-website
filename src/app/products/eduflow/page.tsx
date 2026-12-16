import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  BarChart3,
  CalendarDays,
  Check,
  CreditCard,
  QrCode,
  Sparkles,
} from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ROUTES } from "@/constants/navigation";
import adminOverview from "../../../../public/images/products/eduflow/admin-overview.jpg";
import teacherPortal from "../../../../public/images/products/eduflow/teacher-portal.jpg";
import studentPortal from "../../../../public/images/products/eduflow/student-portal.jpg";
import { DemoButton, DemoDialog } from "./DemoDialog";
import { PortalCarousel, type HeroSlide } from "./PortalCarousel";
import { RevealSection } from "./RevealSection";
import styles from "./eduflow.module.css";

const title = "EduFlow Tuition Management Software";
const description = "See how EduFlow helps tuition institutes manage classes, attendance, fees, and reporting with separate portals for administrators, teachers, and students.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: ROUTES.eduflow },
  openGraph: {
    title,
    description,
    url: ROUTES.eduflow,
    images: [{ url: "/images/products/eduflow/admin-overview.jpg", alt: "EduFlow admin overview" }],
  },
};

const HERO_BADGES = [
  "3 Dedicated Portals",
  "QR Attendance",
  "Real-Time Fee Tracking",
  "Zero Paperwork",
];

const heroSlides: HeroSlide[] = [
  {
    id: "admin-overview",
    label: "Admin overview",
    image: adminOverview,
    alt: "EduFlow admin overview showing enrolment, attendance, income, and outstanding payments",
  },
  {
    id: "teacher-portal",
    label: "Teacher overview",
    image: teacherPortal,
    alt: "EduFlow teacher dashboard showing assigned batches, upcoming classes, and the class calendar",
  },
  {
    id: "student-portal",
    label: "Student overview",
    image: studentPortal,
    alt: "EduFlow student dashboard showing registered modules, assignments, attendance, and outstanding fees",
  },
];

const KEY_HIGHLIGHTS = [
  {
    icon: QrCode,
    title: "QR Attendance Check-In",
    description: "Instant student check-in at class entry with automatic attendance logs.",
  },
  {
    icon: CreditCard,
    title: "Automated Fee Tracking",
    description: "Record monthly payments, spot overdue balances, and eliminate ledger errors.",
  },
  {
    icon: CalendarDays,
    title: "Smart Batch Scheduling",
    description: "Keep teachers and students aligned with live class calendars and notices.",
  },
  {
    icon: BarChart3,
    title: "Revenue & Enrolment Analytics",
    description: "Monitor income, expenses, and batch growth from one real-time dashboard.",
  },
];

const plans = [
  {
    name: "Free",
    popular: false,
    ctaLabel: "Start Free",
    description: "For tutors getting their classes organised.",
    features: [
      "Student and class records",
      "Class schedules",
      "Manual attendance tracking",
      "Student portal for modules and classes",
    ],
  },
  {
    name: "Premium",
    popular: true,
    ctaLabel: "Book Premium Demo",
    description: "For tuition centres managing teachers and fees.",
    features: [
      "Everything in Free",
      "Teacher portal and batch management",
      "QR attendance check-in",
      "Tuition fee and payment tracking",
      "Notices and announcements",
    ],
  },
  {
    name: "Gold",
    popular: false,
    ctaLabel: "Request Gold Demo",
    description: "For institutes that need reporting across operations.",
    features: [
      "Everything in Premium",
      "Revenue and enrolment analytics",
      "Attendance and module performance trends",
      "Income and expense tracking",
      "Outstanding payment reporting",
    ],
  },
];

export default function EduFlowPage() {
  return (
    <DemoDialog plans={plans.map(({ name }) => name)}>
      <section className="overflow-x-clip border-b border-[#e5dafb] bg-[radial-gradient(ellipse_at_78%_28%,#e7dbff_0%,#f4eeff_58%,#fbf9ff_100%)]">
        <div className="mx-auto max-w-[1440px] px-4 pb-12 pt-28 sm:px-6 sm:pb-16 sm:pt-36 lg:px-10">
          <Link href={ROUTES.products} className="inline-flex items-center gap-2 text-sm font-medium text-[#5b2ee0] hover:underline">
            <ArrowLeft className="size-4" aria-hidden="true" /> Back to Products
          </Link>
          <div className="mt-7 grid items-center gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:gap-12">
            <div>
              <div className={styles.heroReveal}>
                <Eyebrow label="TUITION MANAGEMENT SOFTWARE" align="left" />
              </div>
              <h1 className={`${styles.heroReveal} ${styles.delay1} mt-4 text-5xl font-semibold tracking-[-0.055em] sm:text-7xl`}>
                <span className="neon-gradient-text">EduFlow</span>
              </h1>
              <p className={`${styles.heroReveal} ${styles.delay2} mt-4 text-lg font-medium text-[#0f0b24] sm:text-xl`}>
                Run your entire tuition institute from one smart platform.
              </p>
              <p className={`${styles.heroReveal} ${styles.delay2} mt-3 max-w-lg text-base leading-relaxed text-[#474269] sm:text-lg`}>
                Automate QR attendance, track monthly fees, and give admins, teachers, and students their own real-time portal - without spreadsheets.
              </p>
              <div className={`${styles.heroReveal} ${styles.delay3} mt-6 flex flex-wrap items-center gap-3`}>
                <DemoButton label="Book a Live Demo" />
                <a
                  href="https://tution-saas-fe.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#6d3fea]/25 bg-white/85 px-4 py-2.5 text-sm font-medium text-[#5b2ee0] transition-colors hover:bg-[#eee7ff]"
                >
                  Visit Live Site <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              </div>
              <ul className={`${styles.heroReveal} ${styles.delay4} mt-6 flex flex-wrap gap-2`} aria-label="EduFlow highlights">
                {HERO_BADGES.map((badge) => (
                  <li
                    key={badge}
                    className="rounded-full border border-[#6d3fea]/20 bg-white/80 px-3.5 py-1.5 text-xs font-medium text-[#5b2ee0] shadow-xs"
                  >
                    {badge}
                  </li>
                ))}
              </ul>
            </div>
            <div className={`${styles.heroReveal} ${styles.delay2} relative`}>
              <div
                aria-hidden="true"
                className={`${styles.ambientGlow} pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-[#6d3fea]/25 via-[#8c2bff]/15 to-[#c312fb]/20 blur-2xl`}
              />
              <PortalCarousel slides={heroSlides} />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[#e5dafb]/70 bg-white py-14 sm:py-20" aria-labelledby="highlights-heading">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-10">
          <div className="text-center">
            <Eyebrow label="KEY CAPABILITIES" />
            <h2 id="highlights-heading" className="mx-auto mt-4 max-w-2xl text-3xl font-medium tracking-[-0.04em] text-[#0f0b24] sm:text-4xl">
              Everything Your Institute Needs to{" "}
              <span className="neon-gradient-text">Scale Smoothly</span>
            </h2>
          </div>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {KEY_HIGHLIGHTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <RevealSection key={item.title} delayMs={idx * 80} className="flex">
                  <article className={`${styles.card} flex w-full flex-col rounded-3xl p-5 sm:p-6`}>
                    <span className="inline-flex size-11 items-center justify-center rounded-2xl border border-[#6d3fea]/15 bg-[#f6f4fc] text-[#6d3fea]">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 text-lg font-medium tracking-[-0.02em] text-[#0f0b24]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#474269]">
                      {item.description}
                    </p>
                  </article>
                </RevealSection>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-[#e5dafb] bg-[#f1ebfc] py-14 sm:py-20" aria-labelledby="plans-heading">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-10">
          <Eyebrow label="FLEXIBLE PLANS" align="left" />
          <h2 id="plans-heading" className="mb-7 mt-4 text-3xl font-medium tracking-[-0.04em] text-[#0f0b24] sm:mb-9 sm:text-4xl">
            Plans That <span className="neon-gradient-text">Grow With Your Institute</span>
          </h2>
          <div className="grid gap-4 md:grid-cols-3 lg:gap-6">
            {plans.map(({ name, popular, ctaLabel, description: planDescription, features }, idx) => (
              <RevealSection key={name} delayMs={idx * 90} className="flex">
                <article
                  data-plan={name}
                  className={`${styles.card} relative flex w-full flex-col rounded-3xl p-5 sm:p-6 lg:p-7 ${popular ? "md:-translate-y-2" : ""}`}
                >
                  {popular ? (
                    <span className="mb-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-gradient-to-r from-[#6d3fea] to-[#8c2bff] px-3 py-1 text-xs font-medium text-white shadow-sm">
                      <Sparkles className="size-3.5" aria-hidden="true" />
                      Most Popular
                    </span>
                  ) : null}
                  <h3 className="text-2xl font-medium tracking-[-0.03em] text-[#0f0b24]">{name}</h3>
                  <p className="mt-2 min-h-10 text-sm leading-relaxed text-[#474269]">{planDescription}</p>
                  <ul className="mb-6 mt-5 flex-1 space-y-3 border-t border-[#6d3fea]/10 pt-5 text-sm text-[#474269]">
                    {features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 size-4 shrink-0 text-[#6d3fea]" aria-hidden="true" />{feature}
                      </li>
                    ))}
                  </ul>
                  <div><DemoButton plan={name} label={ctaLabel} /></div>
                </article>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>
    </DemoDialog>
  );
}
