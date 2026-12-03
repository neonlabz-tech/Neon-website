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

    const web3Res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: "e8a43d04-2b3e-4e5b-a895-e6843121f54c",
        from_name: "NeonLabz Website",
        subject: `[NeonLabz Inquiry] ${subject}`,
        name,
        phone,
        email,
        message: message || "(No message body)",
      }),
    });

    const web3Data = (await web3Res.json()) as {
      success?: boolean;
      message?: string;
    };

    if (!web3Res.ok || !web3Data.success) {
      return NextResponse.json(
        {
          ok: false,
          error:
            web3Data.message ||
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
