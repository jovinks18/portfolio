"use client";

import { useState, type FormEvent, type KeyboardEvent } from "react";
import { profile } from "@/data/portfolioData";
import { WEB3FORMS_ENDPOINT, WEB3FORMS_KEY } from "@/lib/web3forms";

type Status = "idle" | "sending" | "sent" | "error";

/** "Get in touch" form. Sends through Web3Forms; ⌘/Ctrl + Enter submits. */
export default function ContactTile() {
  const [status, setStatus] = useState<Status>("idle");

  async function submit(form: HTMLFormElement) {
    if (status === "sending" || !form.reportValidity()) return;
    setStatus("sending");
    const data = new FormData(form);
    data.append("access_key", WEB3FORMS_KEY);
    data.append("subject", `Portfolio message from ${data.get("name")}`);
    data.append("from_name", "Portfolio");
    try {
      const res = await fetch(WEB3FORMS_ENDPOINT, { method: "POST", body: data });
      const json = (await res.json()) as { success?: boolean };
      if (!res.ok || !json.success) throw new Error("send failed");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void submit(e.currentTarget);
  };
  const onKeyDown = (e: KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const form = e.currentTarget.form;
    if (form && e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      void submit(form);
    }
  };

  return (
    <div className="flex h-full flex-col p-5">
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <h2 id="contact-heading" className="text-[15px] font-medium text-bn-fg">
          Get in touch
        </h2>
        <p className="text-xs text-bn-muted">Roles, ideas, or just hello.</p>
      </div>
      <form
        onSubmit={onSubmit}
        aria-labelledby="contact-heading"
        className="flex flex-1 flex-col overflow-hidden rounded-xl border border-bn-line bg-bn-raised"
      >
        <div className="grid grid-cols-2 divide-x divide-[color:var(--bn-line)] border-b border-bn-line">
          <label className="px-3 py-2.5">
            <span className="sr-only">Name</span>
            <input onKeyDown={onKeyDown} name="name" required autoComplete="name" placeholder="Name" className="bn-input" />
          </label>
          <label className="px-3 py-2.5">
            <span className="sr-only">Email</span>
            <input
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="Email"
              className="bn-input"
            />
          </label>
        </div>
        <label className="flex flex-1 px-3 py-2.5">
          <span className="sr-only">Message</span>
          <textarea
            onKeyDown={onKeyDown}
            name="message"
            required
            rows={3}
            placeholder="What's on your mind?"
            className="bn-input min-h-[72px] flex-1 resize-none"
          />
        </label>
        <div className="flex items-center justify-between gap-2 px-3 pb-3">
          <p className="text-[11px] text-bn-faint" aria-live="polite">
            {status === "sent" ? (
              <span className="text-bn-accent">Sent — I&apos;ll get back to you soon.</span>
            ) : status === "error" ? (
              <span>
                Couldn&apos;t send.{" "}
                <a href={profile.links.email} className="underline">
                  Email me instead
                </a>
              </span>
            ) : (
              <span className="hidden sm:inline">
                <kbd className="rounded border border-bn-line px-1 font-sans">⌘</kbd>{" "}
                <kbd className="rounded border border-bn-line px-1 font-sans">Enter</kbd> to send
              </span>
            )}
          </p>
          <button
            type="submit"
            disabled={status === "sending"}
            className="rounded-lg bg-bn-invert px-3 py-1.5 text-xs font-semibold text-bn-invert-fg transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            {status === "sending" ? "Sending…" : "Send ↑"}
          </button>
        </div>
      </form>
    </div>
  );
}
