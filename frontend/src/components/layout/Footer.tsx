import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full py-14 mt-auto border-t-2 border-edge">
      <div className="max-w-[650px] mx-auto px-4 flex flex-col items-center text-center">
        <h3 className="font-display text-lg font-semibold text-ink mb-6">
          Find and follow me over here
        </h3>

        <div className="flex items-center gap-4 mb-8">
          <Link
            href="https://x.com/autisticadhdco"
            className="px-5 py-2.5 rounded-full bg-card border-2 border-edge font-extrabold text-sm text-ink-soft transition-all duration-300 hover:border-primary hover:text-ink hover:-translate-y-0.5"
          >
            Twitter
          </Link>
          <Link
            href="https://www.instagram.com/autisticadhdco/"
            className="px-5 py-2.5 rounded-full bg-card border-2 border-edge font-extrabold text-sm text-ink-soft transition-all duration-300 hover:border-primary hover:text-ink hover:-translate-y-0.5"
          >
            Instagram
          </Link>
        </div>

        <div className="text-sm font-bold text-ink-faint">
          <p>©{new Date().getFullYear()} AuDHD.co</p>
        </div>
      </div>
    </footer>
  );
}
