import { NextResponse } from "next/server";
import type { ContactPayload } from "@/types";
import { validateContactPayload } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const validation = validateContactPayload(body);

    if (!validation.valid) {
      return NextResponse.json(
        { ok: false, error: validation.error },
        { status: 400 }
      );
    }

    const { name, phone, email, subject, message } = validation.data;
    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY?.trim();
    if (!accessKey) {
      return NextResponse.json(
        { ok: false, error: "The enquiry form is temporarily unavailable." },
        { status: 503 }
      );
    }

    const web3Res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      signal: AbortSignal.timeout(12000),
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: accessKey,
        from_name: "NeonLabz Website",
        subject: `[NeonLabz Inquiry] ${subject}`,
        name,
        phone,
        email,
        message: message || "(No message body)",
      }),
    }).catch(() => null);

    const web3Data = (await web3Res?.json().catch(() => null)) as {
      success?: boolean;
      message?: string;
    } | null | undefined;

    if (!web3Res?.ok || web3Data?.success !== true) {
      return NextResponse.json(
        {
          ok: false,
          error:
            web3Data?.message ||
            "Unable to forward email right now. Please contact us via WhatsApp or info@theneonlabz.com.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
