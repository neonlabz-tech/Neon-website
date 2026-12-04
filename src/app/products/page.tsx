import type { Metadata } from "next";
import Image from "next/image";
import { ActionPill } from "@/components/ui/ActionPill";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ROUTES } from "@/constants/navigation";
import adminOverview from "../../../public/images/products/eduflow/admin-overview.png";

const description = "Explore software products from Neon Labz, starting with EduFlow for tutors and tuition institutes.";

export const metadata: Metadata = {
  title: "Software Products",
  description,
  alternates: { canonical: ROUTES.products },
};

export default function ProductsPage() {
  return (
    <div className="bg-[#faf9fe]">
      <header className="bg-white px-4 pb-12 pt-28 text-center sm:px-6 sm:pb-16 sm:pt-36">
        <Eyebrow label="NEON LABZ" />
        <h1 className="mt-5 text-4xl font-medium tracking-[-0.045em] text-[#32166b] sm:text-6xl">Software Products</h1>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#54476d] sm:text-lg">{description}</p>
      </header>

      <section className="mx-auto max-w-[1240px] px-4 py-12 sm:px-6 sm:py-16 lg:px-10" aria-labelledby="eduflow-card-title">
        <article className="glass-card-strong grid items-center gap-7 rounded-3xl p-5 sm:p-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-10">
          <div className="space-y-4">
            <Eyebrow label="TUITION MANAGEMENT" align="left" />
            <h2 id="eduflow-card-title" className="text-3xl font-medium tracking-[-0.04em] text-[#4f28c9] sm:text-5xl">EduFlow</h2>
            <p className="max-w-md text-base leading-relaxed text-[#54476d]">
              Manage students, classes, attendance, and fees with dedicated portals for administrators, teachers, and students.
            </p>
            <ActionPill href={ROUTES.eduflow} label="Explore EduFlow" />
          </div>
          <div className="overflow-hidden rounded-2xl border border-[#6d3fea]/15 bg-[#f6f4fc] p-2 sm:p-3">
            <Image
              src={adminOverview}
              alt="EduFlow administrator overview showing enrolment, attendance, fees, and upcoming classes"
              sizes="(max-width: 1023px) 94vw, 56vw"
              className="h-auto w-full rounded-xl"
            />
          </div>
        </article>
      </section>
    </div>
  );
}
