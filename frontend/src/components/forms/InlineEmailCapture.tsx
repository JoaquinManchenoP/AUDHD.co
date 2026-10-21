"use client";

import { useState } from "react";

export default function InlineEmailCapture() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    console.log("[InlineEmailCapture] Submitted email:", email);
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        console.error("[InlineEmailCapture] Subscription failed:", err);
        return;
      }
      setEmail("");
    } catch (error) {
      console.error("[InlineEmailCapture] Unexpected error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="max-w-sm mx-auto" onSubmit={handleSubmit}>
      <div className="flex gap-3">
        <input
          type="email"
          id="email"
          name="email"
          required
          className="flex-1 px-3.5 py-2.5 bg-card border-2 border-[#EFEFE9] rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all placeholder-ink-faint text-sm"
          placeholder="your@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-primary text-ink font-extrabold py-2.5 px-4 rounded-xl hover:shadow-lg active:scale-[0.97] transition-all duration-300 text-sm whitespace-nowrap disabled:opacity-60"
        >
          {isSubmitting ? "Submitting..." : "Get Access"}
        </button>
      </div>
    </form>
  );
}
