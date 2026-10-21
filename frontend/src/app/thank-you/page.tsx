import Link from "next/link";
import { Metadata } from "next";
import FadeInSection from "@/components/FadeInSection";

export const metadata: Metadata = {
  title: "Thanks for Subscribing! | AuDHD.co",
  description: "Your subscription has been confirmed. Check your email!",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ThankYouPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] rounded-full bg-primary opacity-40 animate-glow-pulse" />
      <FadeInSection>
        <div className="max-w-lg w-full text-center relative">
          {/* Envelope Icon */}
          <div className="flex justify-center mb-8">
            <div className="relative w-24 h-24 rounded-[22px] bg-white border-2 border-edge shadow-float flex items-center justify-center">
              <svg
                width="52"
                height="40"
                viewBox="0 0 120 90"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Envelope body */}
                <rect
                  x="5"
                  y="15"
                  width="110"
                  height="70"
                  rx="4"
                  fill="white"
                  stroke="#ffd559"
                  strokeWidth="4"
                />
                {/* Envelope flap */}
                <path
                  d="M5 15 L60 55 L115 15"
                  stroke="#ffd559"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </svg>
            </div>
          </div>

          {/* Main heading */}
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-ink mb-4">
            Check Your Email!
          </h1>

          {/* Subheading */}
          <p className="text-lg sm:text-xl text-ink-soft font-medium mb-3">
            Your resource is on the way
          </p>
          <p className="text-lg sm:text-xl text-ink-soft font-medium mb-10">
            Make sure to check your spam folder.
          </p>

          {/* Go Home Button */}
          <Link
            href="/"
            className="inline-block px-8 py-3.5 text-base sm:text-lg font-extrabold text-ink bg-primary rounded-2xl transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 active:scale-95"
          >
            Home
          </Link>
        </div>
      </FadeInSection>
    </div>
  );
}
