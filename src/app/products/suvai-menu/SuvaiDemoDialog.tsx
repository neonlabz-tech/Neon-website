"use client";

import { CheckCircle2, X } from "lucide-react";
import { createContext, useContext, useRef, useState, type FormEvent, type ReactNode } from "react";
import { ActionPill } from "@/components/ui/ActionPill";
import type { ContactPayload } from "@/types";

const OpenTrial = createContext<((interest?: string) => void) | null>(null);
const fieldStyle =
  "w-full rounded-xl border border-[#0f0b24]/15 bg-[#faf9fe] px-3 py-2.5 text-sm text-[#0f0b24] focus-visible:outline-2 focus-visible:outline-[#6d3fea]";

export function SuvaiTrialButton({
  interest,
  label = "Start 30-day free trial",
}: {
  interest?: string;
  label?: string;
}) {
  const openTrial = useContext(OpenTrial);
  return <ActionPill label={label} onClick={() => openTrial?.(interest)} />;
}

export function SuvaiDemoDialog({
  children,
  businessTypes,
}: {
  children: ReactNode;
  businessTypes: string[];
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const sending = useRef(false);
  const [businessType, setBusinessType] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  function openTrial(selected = "") {
    if (!sending.current) {
      setBusinessType(selected);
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
    const shopName = get("shopName");
    const selectedType = get("businessType");
    const notes = get("notes");
    const payload: ContactPayload = {
      name: get("name"),
      email: get("email"),
      phone: get("phone"),
      subject: selectedType
        ? `Suvai Menu 30-day trial request - ${selectedType}`
        : "Suvai Menu 30-day trial request",
      message: [
        "I'd like to start a 30-day free trial of Suvai Menu.",
        shopName && `Shop / Restaurant name: ${shopName}`,
        selectedType && `Business type: ${selectedType}`,
        notes,
      ]
        .filter(Boolean)
        .join("\n\n"),
    };

    sending.current = true;
    setStatus("sending");
    setError("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(result.error || "Unable to send your request.");
      form.reset();
      setStatus("sent");
    } catch (err) {
      setStatus("idle");
      setError(err instanceof Error ? err.message : "Unable to send your request.");
    } finally {
      sending.current = false;
    }
  }

  return (
    <OpenTrial.Provider value={openTrial}>
      {children}
      <dialog
        ref={dialog}
        aria-labelledby="suvai-trial-title"
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current.close();
        }}
        className="m-auto w-[min(100%-2rem,30rem)] rounded-3xl border border-[#e5dafb] bg-white p-6 text-[#0f0b24] shadow-2xl backdrop:bg-[#0f0b24]/45"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] text-[#5b2ee0] uppercase">
              Suvai Menu · 30 Days Free
            </p>
            <h2 id="suvai-trial-title" className="mt-1 text-2xl font-medium tracking-[-0.03em]">
              Start your free trial
            </h2>
          </div>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            aria-label="Close trial form"
            className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full border border-[#0f0b24]/15 text-[#474269] hover:text-[#0f0b24]"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        {status === "sent" ? (
          <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-950">
            <p className="flex items-center gap-2 font-medium">
              <CheckCircle2 className="size-4 text-emerald-700" aria-hidden="true" />
              Request sent
            </p>
            <p className="mt-1 text-emerald-900">
              Thanks! We&apos;ll set up your Suvai Menu shop and reach out shortly.
            </p>
          </div>
        ) : (
          <form onSubmit={submit} className="mt-5 space-y-3.5">
            <div>
              <label htmlFor="suvai-name" className="mb-1 block text-xs font-medium text-[#474269]">
                Your name
              </label>
              <input id="suvai-name" name="name" required className={fieldStyle} />
            </div>
            <div>
              <label htmlFor="suvai-shop" className="mb-1 block text-xs font-medium text-[#474269]">
                Restaurant / Café / Shop name
              </label>
              <input id="suvai-shop" name="shopName" className={fieldStyle} />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="suvai-email" className="mb-1 block text-xs font-medium text-[#474269]">
                  Email
                </label>
                <input id="suvai-email" name="email" type="email" required className={fieldStyle} />
              </div>
              <div>
                <label htmlFor="suvai-phone" className="mb-1 block text-xs font-medium text-[#474269]">
                  Phone / WhatsApp
                </label>
                <input id="suvai-phone" name="phone" type="tel" className={fieldStyle} />
              </div>
            </div>
            <div>
              <label htmlFor="suvai-type" className="mb-1 block text-xs font-medium text-[#474269]">
                Business type
              </label>
              <select
                id="suvai-type"
                name="businessType"
                value={businessType}
                onChange={(event) => setBusinessType(event.target.value)}
                className={fieldStyle}
              >
                <option value="">Not sure yet</option>
                {businessTypes.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="suvai-notes" className="mb-1 block text-xs font-medium text-[#474269]">
                Notes (optional)
              </label>
              <textarea id="suvai-notes" name="notes" rows={2} className={fieldStyle} />
            </div>
            {error ? <p className="text-xs font-medium text-red-600">{error}</p> : null}
            <div className="pt-1">
              <ActionPill
                type="submit"
                disabled={status === "sending"}
                label={status === "sending" ? "Sending..." : "Request Free Trial"}
              />
            </div>
          </form>
        )}
      </dialog>
    </OpenTrial.Provider>
  );
}
