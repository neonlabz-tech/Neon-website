import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Coffee,
  Croissant,
  CupSoda,
  Hotel,
  QrCode,
  ShieldCheck,
  Store,
  UtensilsCrossed,
  Zap,
} from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ROUTES } from "@/constants/navigation";
import heroPreview from "../../../../public/images/products/suvai-menu/hero.jpg";
import liveDemoPreview from "../../../../public/images/products/suvai-menu/live-demo.jpg";
import { RevealSection } from "../eduflow/RevealSection";
import { SuvaiDemoDialog, SuvaiTrialButton } from "./SuvaiDemoDialog";
import { SuvaiShowcaseCarousel, type SuvaiHeroSlide } from "./SuvaiShowcaseCarousel";
import styles from "./suvai-menu.module.css";

const title = "Suvai Menu — QR Digital Menu & Table Ordering";
const description =
  "QR digital menu and table ordering for restaurants, cafés, coffee shops, and tea shops in Tamil, English, and Sinhala — with zero app installs and cash-friendly ordering.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: ROUTES.suvaiMenu },
  openGraph: {
    title,
    description,
    url: ROUTES.suvaiMenu,
    images: [
      {
        url: "/images/products/suvai-menu/hero.jpg",
        alt: "Suvai Menu multilingual QR digital menu",
      },
    ],
  },
};

const HERO_BADGES = [
  "30 Days Free Trial",
  "Tamil · English · Sinhala",
  "No App to Install",
  "Cash Friendly",
];

const HERO_SLIDES: SuvaiHeroSlide[] = [
  {
    id: "customer-menu",
    label: "Customer QR Menu",
    image: heroPreview,
    alt: "Suvai Menu QR digital menu showing Tamil interface, table QR code, and order status badges",
  },
  {
    id: "live-demo",
    label: "Brand & Theme Demo",
    image: liveDemoPreview,
    alt: "Suvai Menu interactive live demo showing language switcher and shop colour picker",
  },
];

const KEY_CAPABILITIES = [
  {
    icon: QrCode,
    title: "Scan. See. Done.",
    description:
      "Customers open your menu in seconds right in their phone browser—no app store downloads or logins required.",
  },
  {
    icon: UtensilsCrossed,
    title: "Order From the Table",
    description:
      "Each table gets a unique secret QR code. Guests place orders and track live status from Sent to Served, paying in cash.",
  },
  {
    icon: Zap,
    title: "Edit in Seconds",
    description:
      "Update prices, add daily specials, swap dish photos, or hide sold-out items from your dashboard with immediate effect.",
  },
  {
    icon: ShieldCheck,
    title: "Your Brand, Safe by Design",
    description:
      "Pick your brand colour and cover photo with isolated per-shop data and unguessable table codes.",
  },
];

const BUSINESS_TYPES = [
  { icon: UtensilsCrossed, name: "Restaurants", detail: "Full dine-in menus with table-by-table QR ordering." },
  { icon: Coffee, name: "Cafés & Coffee Shops", detail: "Showcase espresso drinks, pastries, and daily specials." },
  { icon: Store, name: "Tea Shops", detail: "Fast multilingual browsing in Tamil, English, and Sinhala." },
  { icon: Croissant, name: "Bakeries & Sweet Shops", detail: "Highlight fresh batches and hide sold-out trays in one tap." },
  { icon: CupSoda, name: "Juice Bars & Ice Cream", detail: "Visual photo menus with customisable sizes and flavours." },
  { icon: Hotel, name: "Hotels & Food Courts", detail: "Manage multiple outlets with their own menus and QR codes." },
];

const ONBOARDING_STEPS = [
  {
    step: "01",
    title: "We set you up",
    description: "Share your shop name and we create your dedicated menu address and dashboard login.",
  },
  {
    step: "02",
    title: "Add your menu",
    description: "Upload dish photos, set prices in LKR, and enter names in Tamil, English, and Sinhala.",
  },
  {
    step: "03",
    title: "Print the QR",
    description: "Place your unique QR codes on each table and start taking orders the same afternoon.",
  },
];

const STATS = [
  { value: "3", label: "Languages (Tamil, English, Sinhala)" },
  { value: "0 apps", label: "To install for customers" },
  { value: "30 days", label: "Free trial with guided setup" },
  { value: "100%", label: "Menu under your control" },
];

export default function SuvaiMenuPage() {
  return (
    <SuvaiDemoDialog businessTypes={BUSINESS_TYPES.map(({ name }) => name)}>
      <section className="overflow-x-clip border-b border-[#e5dafb] bg-[radial-gradient(ellipse_at_78%_28%,#e7dbff_0%,#f4eeff_58%,#fbf9ff_100%)]">
        <div className="mx-auto max-w-[1440px] px-4 pb-12 pt-28 sm:px-6 sm:pb-16 sm:pt-36 lg:px-10">
          <Link
            href={ROUTES.products}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#5b2ee0] hover:underline"
          >
            <ArrowLeft className="size-4" aria-hidden="true" /> Back to Products
          </Link>
          <div className="mt-7 grid items-center gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-12">
            <div>
              <div className={styles.heroReveal}>
                <Eyebrow label="QR DIGITAL MENU & TABLE ORDERING" align="left" />
              </div>
              <h1
                className={`${styles.heroReveal} ${styles.delay1} mt-4 text-5xl font-semibold tracking-[-0.055em] sm:text-7xl`}
              >
                <span className="neon-gradient-text">Suvai Menu</span>
              </h1>
              <p
                className={`${styles.heroReveal} ${styles.delay2} mt-4 text-lg font-medium text-[#0f0b24] sm:text-xl`}
              >
                Your menu, one scan away — in Tamil, English, and Sinhala.
              </p>
              <p
                className={`${styles.heroReveal} ${styles.delay2} mt-3 max-w-lg text-base leading-relaxed text-[#474269] sm:text-lg`}
              >
                A digital QR menu and table-ordering platform for restaurants, cafés, coffee shops, and tea shops. Customers browse and order from their browser while you stay in control of every price and photo.
              </p>
              <div className={`${styles.heroReveal} ${styles.delay3} mt-6 flex flex-wrap items-center gap-3`}>
                <SuvaiTrialButton label="Start 30-Day Free Trial" />
                <a
                  href="https://suvai-menu.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#6d3fea]/25 bg-white/85 px-4 py-2.5 text-sm font-medium text-[#5b2ee0] transition-colors hover:bg-[#eee7ff]"
                >
                  Visit Live Site <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              </div>
              <ul
                className={`${styles.heroReveal} ${styles.delay4} mt-6 flex flex-wrap gap-2`}
                aria-label="Suvai Menu highlights"
              >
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
              <SuvaiShowcaseCarousel slides={HERO_SLIDES} />
            </div>
          </div>
        </div>
      </section>

      <section
        className="border-t border-[#e5dafb]/70 bg-white py-14 sm:py-20"
        aria-labelledby="capabilities-heading"
      >
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-10">
          <div className="text-center">
            <Eyebrow label="KEY CAPABILITIES" />
            <h2
              id="capabilities-heading"
              className="mx-auto mt-4 max-w-2xl text-3xl font-medium tracking-[-0.04em] text-[#0f0b24] sm:text-4xl"
            >
              Everything a Shop Needs.{" "}
              <span className="neon-gradient-text">Nothing It Doesn&apos;t.</span>
            </h2>
          </div>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {KEY_CAPABILITIES.map((item, idx) => {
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

      <section
        className="border-t border-[#e5dafb]/70 bg-[#fcfaff] py-14 sm:py-20"
        aria-labelledby="industries-heading"
      >
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-10">
          <Eyebrow label="MADE FOR FOOD & BEVERAGE" align="left" />
          <h2
            id="industries-heading"
            className="mt-4 text-3xl font-medium tracking-[-0.04em] text-[#0f0b24] sm:text-4xl"
          >
            Whatever You Serve, <span className="neon-gradient-text">Your Menu Fits.</span>
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {BUSINESS_TYPES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <RevealSection key={item.name} delayMs={idx * 60} className="flex">
                  <article className={`${styles.card} flex w-full items-start gap-4 rounded-2xl p-5`}>
                    <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl border border-[#6d3fea]/15 bg-[#f6f4fc] text-[#6d3fea]">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-base font-medium text-[#0f0b24]">{item.name}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#474269]">{item.detail}</p>
                    </div>
                  </article>
                </RevealSection>
              );
            })}
          </div>
        </div>
      </section>

      <section
        className="border-y border-[#e5dafb] bg-[#f1ebfc] py-14 sm:py-20"
        aria-labelledby="how-it-works-heading"
      >
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-10">
          <Eyebrow label="LIVE IN ONE AFTERNOON" align="left" />
          <h2
            id="how-it-works-heading"
            className="mb-8 mt-4 text-3xl font-medium tracking-[-0.04em] text-[#0f0b24] sm:text-4xl"
          >
            Simple Setup. <span className="neon-gradient-text">30-Day Free Trial.</span>
          </h2>

          <div className="grid gap-4 md:grid-cols-3 lg:gap-6">
            {ONBOARDING_STEPS.map(({ step, title: stepTitle, description: stepDesc }, idx) => (
              <RevealSection key={step} delayMs={idx * 90} className="flex">
                <article className={`${styles.card} flex w-full flex-col rounded-3xl p-5 sm:p-6`}>
                  <span className="font-mono text-xs font-semibold tracking-wider text-[#6d3fea]">
                    STEP {step}
                  </span>
                  <h3 className="mt-2 text-xl font-medium tracking-[-0.03em] text-[#0f0b24]">
                    {stepTitle}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#474269]">{stepDesc}</p>
                </article>
              </RevealSection>
            ))}
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-[#ded3fa] bg-white/85 px-5 py-4 text-center shadow-xs"
              >
                <p className="text-2xl font-semibold tracking-[-0.03em] text-[#4f28c9] sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs font-medium text-[#54476d]">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[#cbb7fa] bg-white p-6 shadow-sm sm:p-8">
            <div>
              <h3 className="text-2xl font-medium tracking-[-0.03em] text-[#0f0b24]">
                Ready to take your menu digital?
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#474269] sm:text-base">
                Start your free 30-day trial — we&apos;ll set up your shop with you.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <SuvaiTrialButton label="Start Free 30-Day Trial" />
              <a
                href="https://suvai-menu.vercel.app/#demo"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#6d3fea]/20 bg-[#f6f4fc] px-4 py-2.5 text-sm font-medium text-[#5b2ee0] transition-colors hover:bg-[#eee7ff]"
              >
                Try Live Demo <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </SuvaiDemoDialog>
  );
}
