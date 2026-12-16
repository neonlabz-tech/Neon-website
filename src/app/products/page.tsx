import type { Metadata } from "next";
import Image from "next/image";
import { ActionPill } from "@/components/ui/ActionPill";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ROUTES } from "@/constants/navigation";
import adminOverview from "../../../public/images/products/eduflow/admin-overview.jpg";
import suvaiMenuPreview from "../../../public/images/products/suvai-menu/hero-preview.png";

const description =
  "Explore software products from Neon Labz, including EduFlow for tuition institutes and Suvai Menu for restaurants and cafés.";

export const metadata: Metadata = {
  title: "Software Products",
  description,
  alternates: { canonical: ROUTES.products },
};

const PRODUCT_CARDS = [
  {
    id: "eduflow",
    eyebrow: "TUITION MANAGEMENT",
    title: "EduFlow",
    description:
      "Manage students, classes, attendance, and fees with dedicated portals for administrators, teachers, and students.",
    href: ROUTES.eduflow,
    ctaLabel: "Explore EduFlow",
    image: adminOverview,
    alt: "EduFlow administrator overview showing enrolment, attendance, fees, and upcoming classes",
  },
  {
    id: "suvai-menu",
    eyebrow: "QR DIGITAL MENU & ORDERING",
    title: "Suvai Menu",
    description:
      "Digital QR menu and table ordering for restaurants, cafés, coffee shops, and tea shops — supporting Tamil, English, and Sinhala with instant menu updates and no app install.",
    href: ROUTES.suvaiMenu,
    ctaLabel: "Explore Suvai Menu",
    image: suvaiMenuPreview,
    alt: "Suvai Menu QR digital menu and table ordering preview in Tamil, English, and Sinhala",
  },
];

export default function ProductsPage() {
  return (
    <div className="bg-[#faf9fe]">
      <header className="bg-white px-4 pb-12 pt-28 text-center sm:px-6 sm:pb-16 sm:pt-36">
        <Eyebrow label="NEON LABZ" />
        <h1 className="mt-5 text-4xl font-medium tracking-[-0.045em] text-[#32166b] sm:text-6xl">Software Products</h1>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#54476d] sm:text-lg">{description}</p>
      </header>

      <section
        className="mx-auto max-w-[1240px] space-y-8 px-4 py-12 sm:space-y-10 sm:px-6 sm:py-16 lg:px-10"
        aria-label="Software Products"
      >
        {PRODUCT_CARDS.map((product) => (
          <article
            key={product.id}
            aria-labelledby={`${product.id}-card-title`}
            className="glass-card-strong grid items-center gap-7 rounded-3xl p-5 sm:p-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-10"
          >
            <div className="space-y-4">
              <Eyebrow label={product.eyebrow} align="left" />
              <h2 id={`${product.id}-card-title`} className="text-3xl font-medium tracking-[-0.04em] text-[#4f28c9] sm:text-5xl">
                {product.title}
              </h2>
              <p className="max-w-md text-base leading-relaxed text-[#54476d]">{product.description}</p>
              <ActionPill href={product.href} label={product.ctaLabel} />
            </div>
            <div className="overflow-hidden rounded-2xl border border-[#6d3fea]/15 bg-[#f6f4fc] p-2 sm:p-3">
              <Image
                src={product.image}
                alt={product.alt}
                sizes="(max-width: 1023px) 94vw, 56vw"
                className="h-auto w-full rounded-xl"
              />
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
