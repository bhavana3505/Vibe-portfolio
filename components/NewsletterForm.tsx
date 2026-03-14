"use client";

import { FormEvent, useState } from "react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success">("idle");

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!email.trim()) return;

    // Simulate submission only – no external integrations.
    console.log("Newsletter signup:", email);
    setStatus("success");
    setEmail("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-xl flex flex-col gap-4 md:flex-row md:items-center"
    >
      <div className="flex-1">
        <label className="sr-only" htmlFor="newsletter-email">
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email to stay in the loop"
          className="w-full rounded-full border border-secondary/50 bg-primary px-5 py-3 text-sm md:text-base text-accent placeholder:text-accent/40 outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/40 transition-all"
        />
      </div>
      <button
        type="submit"
        className="mt-1 md:mt-0 inline-flex items-center justify-center rounded-full border border-secondary bg-secondary px-6 py-3 text-xs md:text-sm font-semibold uppercase tracking-[0.25em] text-primary hover:bg-primary hover:text-secondary hover:border-secondary transition-colors"
      >
        Subscribe
      </button>
      {status === "success" && (
        <p className="w-full text-xs md:text-sm text-secondary/80 md:ml-4 md:w-auto">
          You&apos;re in. Watch your inbox for new ideas.
        </p>
      )}
    </form>
  );
}

