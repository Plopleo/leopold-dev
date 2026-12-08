"use client";

import { startTransition, useActionState, useEffect, useRef } from "react";
import { sendContact } from "../actions/contact";

const DIALOG_ID = "contact-dialog";

function openDialog() {
  document.getElementById(DIALOG_ID)?.showModal();
}

export function ContactButton({ label, className = "" }) {
  return (
    <button type="button" onClick={openDialog} className={`btn btn-primary ${className}`}>
      {label}
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="size-5" aria-hidden="true">
        <path fillRule="evenodd" d="M3 10a.75.75 0 0 1 .75-.75h10.638L10.23 5.29a.75.75 0 1 1 1.04-1.08l5.5 5.25a.75.75 0 0 1 0 1.08l-5.5 5.25a.75.75 0 1 1-1.04-1.08l4.158-3.96H3.75A.75.75 0 0 1 3 10Z" clipRule="evenodd" />
      </svg>
    </button>
  );
}

export function ContactDialog({ t, lang }) {
  const [state, formAction, pending] = useActionState(sendContact, { status: "idle" });
  const formRef = useRef(null);

  // leopold.dev/fr#contact opens the form directly (handy in prospecting emails)
  useEffect(() => {
    if (window.location.hash === "#contact") openDialog();
  }, []);

  useEffect(() => {
    if (state.status === "success") formRef.current?.reset();
  }, [state]);

  // Submit through onSubmit rather than action={...}: React resets action
  // forms after every submit, which would wipe the message when sending fails.
  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => formAction(formData));
  }

  return (
    <dialog id={DIALOG_ID} className="modal modal-bottom sm:modal-middle">
      <div className="modal-box">
        <form method="dialog">
          <button className="btn btn-sm btn-circle btn-ghost absolute right-3 top-3" aria-label={t.close}>
            ✕
          </button>
        </form>

        {state.status === "success" ? (
          <div className="py-6 text-center">
            <div className="flex justify-center mb-4">
              <span className="flex items-center justify-center size-12 rounded-full bg-success text-success-content">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6" aria-hidden="true">
                  <path fillRule="evenodd" d="M19.916 4.626a.75.75 0 0 1 .208 1.04l-9 13.5a.75.75 0 0 1-1.154.114l-6-6a.75.75 0 0 1 1.06-1.06l5.353 5.353 8.493-12.74a.75.75 0 0 1 1.04-.207Z" clipRule="evenodd" />
                </svg>
              </span>
            </div>
            <h3 className="text-xl font-bold">{t.successTitle}</h3>
            <p className="mt-2 text-base-content/80">{t.successText}</p>
            <form method="dialog" className="mt-6">
              <button className="btn">{t.close}</button>
            </form>
          </div>
        ) : (
          <>
            <h3 className="text-xl font-bold pr-8">{t.title}</h3>
            <p className="mt-1 text-sm text-base-content/70">{t.subtitle}</p>

            <form ref={formRef} onSubmit={handleSubmit} className="mt-5 flex flex-col gap-4">
              <input type="hidden" name="lang" value={lang} />
              {/* Honeypot, hidden from humans */}
              <input type="text" name="company_website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

              <label className="flex flex-col gap-1">
                <span className="text-sm font-medium">{t.name}</span>
                <input name="name" required maxLength={120} autoComplete="name" className="input w-full" />
              </label>

              <label className="flex flex-col gap-1">
                <span className="text-sm font-medium">{t.contact}</span>
                <input name="contact" required maxLength={160} autoComplete="email" placeholder={t.contactPlaceholder} className="input w-full" />
              </label>

              <label className="flex flex-col gap-1">
                <span className="text-sm font-medium">{t.message}</span>
                <textarea name="message" required maxLength={4000} rows={4} placeholder={t.messagePlaceholder} className="textarea w-full" />
              </label>

              {(state.status === "error" || state.status === "invalid") && (
                <div role="alert" className="alert alert-error text-sm">
                  {state.status === "invalid" ? t.invalid : t.error}
                </div>
              )}

              <button type="submit" disabled={pending} className="btn btn-primary w-full">
                {pending && <span className="loading loading-spinner loading-sm" />}
                {pending ? t.sending : t.submit}
              </button>
              <p className="text-xs text-center text-base-content/60">
                {t.privacy}{" "}
                <a href={`/${lang}/legal`} className="link">{t.legalLink}</a>
              </p>
            </form>
          </>
        )}
      </div>
      <form method="dialog" className="modal-backdrop">
        <button aria-label={t.close}>close</button>
      </form>
    </dialog>
  );
}
