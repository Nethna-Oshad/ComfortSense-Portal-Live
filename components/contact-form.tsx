"use client";
import { useState } from "react";
import { Send } from "lucide-react";
import { site } from "@/data/content";

const field =
  "w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-text outline-none transition placeholder:text-muted/70 focus:border-secondary focus:ring-4 focus:ring-secondary/10";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(String(data.get("subject") || "ComfortSense Enquiry"));
    const body = encodeURIComponent(
      `Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`
    );
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <form
      onSubmit={onSubmit}
      className="grid gap-4 rounded-2xl border border-border bg-surface p-6 shadow-xs md:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <input name="name" placeholder="Your name" required className={field} />
        <input name="email" type="email" placeholder="Your email" required className={field} />
      </div>
      <input name="subject" placeholder="Subject" required className={field} />
      <textarea name="message" rows={5} placeholder="Your message" required className={field} />
      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#03045e] py-3.5 text-sm font-semibold text-white transition hover:bg-[#0077b6] dark:bg-[#0077b6] dark:hover:bg-[#00b4d8] dark:hover:text-[#010214]"
      >
        <Send size={16} /> Send Message
      </button>
      <p className="text-center text-xs text-muted">
        {sent
          ? "Your email app opened. Press send there to finish."
          : "Your message will be directed to the ComfortSense research team."}
      </p>
    </form>
  );
}