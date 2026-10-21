"use client";

import { motion } from "framer-motion";
import NewsletterForm from "@/components/forms/NewsletterForm";

export default function NewsletterAside() {
  return (
    <>
      {/* Newsletter - Desktop (fixed right) */}
      <div className="hidden md:block fixed top-[100px] right-4 sm:right-8 w-[280px] sm:w-[300px] z-10">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white border-2 border-edge shadow-card rounded-[22px] overflow-hidden"
        >
          <div className="bg-chip-yellow p-4 sm:p-6">
            <p className="text-sm sm:text-base font-bold text-ink mb-3">
              Get weekly strategies and lessons on ADHD and Autism straight to
              your inbox.
            </p>
            <p className="text-sm font-semibold text-ink-soft mb-2">
              Join here! (It's free)
            </p>
            <NewsletterForm />
          </div>
        </motion.div>
      </div>

      {/* Newsletter - Mobile (fixed bottom) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white shadow-float border-t-2 border-edge p-3 sm:p-4 z-10">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-chip-yellow rounded-2xl p-3 sm:p-4"
        >
          <p className="text-sm sm:text-base font-bold text-ink mb-3 text-center">
            For more strategies and lessons on ADHD and Autism, subscribe to my
            weekly newsletter.
          </p>
          <NewsletterForm />
        </motion.div>
      </div>
    </>
  );
}
