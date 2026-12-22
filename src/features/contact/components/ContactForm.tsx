"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { WarningCircle } from "@phosphor-icons/react";
import { ThemeText } from "@/components/ui/ThemeText";
import { CONTACT_FORM, PERSON } from "@/lib/constants";

type Status = "idle" | "sending" | "sent" | "error";

const CARD = "card flex flex-col gap-4";
const FIELD_WRAP = "flex flex-col gap-1.5";
const LABEL = "label";

// Shown after a successful send. Focus moves to its heading so keyboard and screen-reader users
// are not left on the submit button, which no longer exists.
const SentStatus = ({ onReset }: { onReset: () => void }) => {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <div className={CARD} role="status">
      <h3 ref={headingRef} tabIndex={-1} className="font-display text-xl font-semibold outline-none">
        {CONTACT_FORM.sentHeading}
      </h3>
      <p className="rounded-box bg-tint p-4">{CONTACT_FORM.sentBody}</p>
      <button type="button" onClick={onReset} className="link inline-flex min-h-11 items-center cursor-pointer self-start text-sm">
        {CONTACT_FORM.sendAnother}
      </button>
    </div>
  );
};

// Messages go through Web3Forms (https://web3forms.com). Its access key is designed to be public;
// it decides which inbox receives the messages.
export const ContactForm = () => {
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Hidden spam trap: people never tick it, bots often do
    if (data.get("botcheck")) return;

    setStatus("sending");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY,
          subject: `Portfolio message from ${data.get("name")}`,
          from_name: "Portfolio contact form",
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.success === false) throw new Error(result.message || `HTTP ${response.status}`);

      form.reset();
      setStatus("sent");
    } catch (error) {
      console.error("Contact form failed:", error);
      setStatus("error");
    }
  };

  if (status === "sent") return <SentStatus onReset={() => setStatus("idle")} />;

  return (
    <form onSubmit={handleSubmit} aria-label={CONTACT_FORM.label} className={CARD}>
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <div className="grid gap-4 sm:grid-cols-2">
        <div className={FIELD_WRAP}>
          <label htmlFor="contact-name" className={LABEL}>
            {CONTACT_FORM.name}
          </label>
          <input id="contact-name" name="name" type="text" required autoComplete="name" className="field" />
        </div>
        <div className={FIELD_WRAP}>
          <label htmlFor="contact-email" className={LABEL}>
            {CONTACT_FORM.email}
          </label>
          <input id="contact-email" name="email" type="email" required autoComplete="email" className="field" />
        </div>
      </div>
      <div className={FIELD_WRAP}>
        <label htmlFor="contact-message" className={LABEL}>
          {CONTACT_FORM.message}
        </label>
        <textarea id="contact-message" name="message" required rows={4} className="field resize-y" />
      </div>

      {status === "error" && (
        <p role="alert" className="flex gap-2.5 rounded-box bg-tint px-3.5 py-3 text-sm">
          <WarningCircle aria-hidden="true" size={20} weight="fill" className="shrink-0 text-stop" />
          <span>
            {CONTACT_FORM.error}{" "}
            <a href={`mailto:${PERSON.email}`} className="link">
              {PERSON.email}
            </a>
            .
          </span>
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="btn btn-primary self-start"
      >
        {status === "sending" ? CONTACT_FORM.sending : <ThemeText text={CONTACT_FORM.send} />}
      </button>
    </form>
  );
};
