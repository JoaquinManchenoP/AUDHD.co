"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

type NewsletterFormProps = {
  customFields?: Record<string, string>;
  redirectOnSuccess?: boolean;
  label?: string;
};

export default function NewsletterForm({
  customFields,
  redirectOnSuccess = false,
  label = "Your email",
}: NewsletterFormProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  useEffect(() => {
    if (customFields?.lead_source) {
      console.log("[Newsletter] lead_source:", customFields.lead_source);
    }
  }, [customFields]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    console.log("[Newsletter] Submitted email:", email);
    if (customFields?.lead_source) {
      console.log("[Newsletter] Submitting with lead_source:", customFields.lead_source);
    }

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, custom_fields: customFields }),
      });

      if (!res.ok) {
        const text = await res.text();
        let err: any = {};
        try {
          err = JSON.parse(text);
        } catch {
          err = { raw: text };
        }
        console.error("[Newsletter] Subscription failed:", err);
        setStatus("error");
        return;
      }

      setStatus("success");
      setEmail("");
      
      // Redirect to thank you page if enabled
      if (redirectOnSuccess) {
        setTimeout(() => {
          router.push("/thank-you");
        }, 500);
      }
    } catch (error) {
      console.error("[Newsletter] Unexpected error:", error);
      setStatus("error");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <label
        htmlFor={`newsletter-email-${label}`}
        className="block mb-2 text-xs sm:text-sm font-extrabold text-[#5c5c5c]"
      >
        {label}
      </label>
      <div className="flex flex-col gap-3">
        <motion.div
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
        >
          <input
            id={`newsletter-email-${label}`}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="w-full px-4 sm:px-[18px] py-3 text-sm sm:text-base bg-card border-2 border-[#EFEFE9] rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
            required
          />
        </motion.div>
        <motion.button
          type="submit"
          disabled={status === "loading"}
          whileHover={{ scale: 1.02, y: -1 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          className="w-full px-3 sm:px-4 py-3 text-sm sm:text-base font-extrabold text-ink bg-primary rounded-2xl hover:shadow-lg transition-shadow duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {status === "loading" ? "Subscribing..." : "Subscribe"}
        </motion.button>
      </div>

      {status === "idle" && (
        <p className="mt-2 text-xs sm:text-sm font-semibold text-ink-faint">
          No spam. Unsubscribe anytime.
        </p>
      )}

      {status === "success" && (
        <motion.p
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-2 text-xs sm:text-sm font-bold text-[#2f9e5e]"
        >
          Thanks for subscribing! Check your email.
        </motion.p>
      )}

      {status === "error" && (
        <motion.p
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-2 text-xs sm:text-sm font-bold text-[#e0554a]"
        >
          Something went wrong. Please try again.
        </motion.p>
      )}
    </form>
  );
}
