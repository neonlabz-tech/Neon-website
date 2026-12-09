"use client";

import { CheckCircle2, X } from "lucide-react";
import { createContext, useContext, useRef, useState, type FormEvent, type ReactNode } from "react";
import { ActionPill } from "@/components/ui/ActionPill";
import type { ContactPayload } from "@/types";

const OpenDemo = createContext<((plan?: string) => void) | null>(null);
const fieldStyle = "w-full rounded-xl border border-[#0f0b24]/15 bg-[#faf9fe] px-3 py-2.5 text-sm text-[#0f0b24] placeholder:font-normal placeholder:text-[#645e8a] focus-visible:outline-2 focus-visible:outline-[#6d3fea]";

export function DemoButton({ plan, label = "Request a demo" }: { plan?: string; label?: string }) {
  const openDemo = useContext(OpenDemo);
  return <ActionPill label={label} onClick={() => openDemo?.(plan)} />;
}

export function DemoDialog({ children, plans }: { children: ReactNode; plans: string[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const sending = useRef(false);
  const [plan, setPlan] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  function openDemo(selectedPlan = "") {
    if (!sending.current) {
      setPlan(selectedPlan);
      setStatus("idle");
      setError("");
    }
    dialog.current?.showModal();
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    const get = (name: string) => String(fields.get(name) ?? "").trim();
    const institute = get("institute");
    const selectedPlan = get("plan");
    const notes = get("notes");
    const payload: ContactPayload = {
      name: get("name"),
      email: get("email"),
      phone: get("phone"),
      subject: selectedPlan ? `EduFlow demo request - ${selectedPlan}` : "EduFlow demo request",
      message: [
        "I'd like an EduFlow demo.",
        institute && `Tuition institute: ${institute}`,
        selectedPlan && `Plan of interest: ${selectedPlan}`,
        notes,
      ].filter(Boolean).join("\n\n"),
    };

    sending.current = true;
    setStatus("sending");
    setError("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(15000),
      });
      const result = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || result.ok !== true) {
        setError(result.error ?? "Unable to send your request. Please try again.");
        setStatus("idle");
        return;
      }
      form.reset();
      setStatus("sent");
    } catch {
      setError("Unable to confirm delivery. Please try again.");
      setStatus("idle");
    } finally {
      sending.current = false;
    }
  }

  return (
    <OpenDemo.Provider value={openDemo}>
      {children}
      <dialog
        ref={dialog}
        aria-labelledby="eduflow-demo-heading"
        className="fixed inset-0 m-auto max-h-[calc(100dvh_-_2rem)] w-[calc(100%_-_2rem)] max-w-xl overflow-y-auto rounded-3xl border border-[#6d3fea]/15 bg-white p-0 shadow-2xl backdrop:bg-[#17102c]/65 backdrop:backdrop-blur-sm"
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}
      >
        <div className="p-5 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <h2 id="eduflow-demo-heading" className="text-2xl font-medium tracking-[-0.035em] text-[#0f0b24] sm:text-3xl">Request an EduFlow demo</h2>
            <button type="button" aria-label="Close demo form" onClick={() => dialog.current?.close()} className="inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#f6f4fc] text-[#5b2ee0] hover:bg-[#eee7ff] focus-visible:outline-2 focus-visible:outline-[#6d3fea]">
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>
          {status === "sent" ? (
            <div className="mt-6 rounded-2xl bg-[#f6f4fc] p-5" role="status">
              <p className="flex items-center gap-2 font-medium text-[#0f0b24]"><CheckCircle2 className="size-5 text-[#6d3fea]" aria-hidden="true" />Demo request sent</p>
              <p className="mt-2 text-sm text-[#474269]">We’ll get in touch to arrange your demo.</p>
            </div>
          ) : (
            <form method="post" onSubmit={submit} className="mt-5 space-y-4">
              <fieldset disabled={status === "sending"} className="grid gap-4 text-sm font-medium text-[#0f0b24] sm:grid-cols-2">
                <label className="grid gap-1.5">Full name<input className={fieldStyle} name="name" autoComplete="name" placeholder="Your full name" maxLength={120} required /></label>
                <label className="grid gap-1.5">Email<input className={fieldStyle} name="email" type="email" autoComplete="email" placeholder="you@institute.com" maxLength={254} required /></label>
                <label className="grid gap-1.5">Phone<input className={fieldStyle} name="phone" type="tel" autoComplete="tel" placeholder="+94 7X XXX XXXX" maxLength={32} required /></label>
                <label className="grid gap-1.5">Tuition institute (optional)<input className={fieldStyle} name="institute" autoComplete="organization" placeholder="e.g. Apex Academy" maxLength={160} /></label>
                <label className="grid gap-1.5 sm:col-span-2">
                  Plan of interest
                  <select className={fieldStyle} name="plan" value={plan} onChange={(event) => setPlan(event.target.value)}>
                    <option value="">Help me choose</option>
                    {plans.map((name) => <option key={name} value={name}>{name}</option>)}
                  </select>
                </label>
                <label className="grid gap-1.5 sm:col-span-2">Your questions (optional)<textarea className={fieldStyle} name="notes" rows={3} placeholder="Tell us about your student count, branches, or any questions..." maxLength={2000} /></label>
              </fieldset>
              {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-800" role="alert">{error}</p>}
              <ActionPill type="submit" label={status === "sending" ? "Sending…" : "Send demo request"} disabled={status === "sending"} />
            </form>
          )}
        </div>
      </dialog>
    </OpenDemo.Provider>
  );
}
