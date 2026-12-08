"use server";

// Sends the contact form to my inbox through Resend (https://resend.com).
// Env:
//   RESEND_API_KEY  required
//   CONTACT_TO      inbox receiving the requests (defaults to my email)
//   CONTACT_FROM    sender; "onboarding@resend.dev" works without a verified
//                   domain, but only to the Resend account's own email
const TO = process.env.CONTACT_TO || "leopold.pelissier@gmail.com";
const FROM = process.env.CONTACT_FROM || "Leopold.dev <onboarding@resend.dev>";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value, max) {
  return String(value || "").trim().slice(0, max);
}

function escapeHtml(text) {
  return text.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

export async function sendContact(_prevState, formData) {
  // Honeypot: real visitors never see or fill this field
  if (formData.get("company_website")) return { status: "success" };

  const name = clean(formData.get("name"), 120);
  const contact = clean(formData.get("contact"), 160);
  const message = clean(formData.get("message"), 4000);
  const lang = clean(formData.get("lang"), 5);

  if (!name || !contact || !message) return { status: "invalid" };

  if (!process.env.RESEND_API_KEY) {
    console.error("[contact] RESEND_API_KEY is not set");
    return { status: "error" };
  }

  const isEmail = EMAIL_RE.test(contact);
  const text = `Nom : ${name}\nContact : ${contact}\nLangue : ${lang}\n\n${message}`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: FROM,
        to: [TO],
        subject: `Nouveau contact : ${name}`,
        text,
        html: `<pre style="font-family:inherit;white-space:pre-wrap">${escapeHtml(text)}</pre>`,
        ...(isEmail && { reply_to: contact }),
      }),
    });

    if (!res.ok) {
      console.error("[contact] Resend error", res.status, await res.text());
      return { status: "error" };
    }
    return { status: "success" };
  } catch (err) {
    console.error("[contact] send failed", err);
    return { status: "error" };
  }
}
