import NewsletterForm from "@/components/forms/NewsletterForm";
import FadeInSection from "@/components/FadeInSection";

const CHIP_COLORS = ["bg-chip-yellow", "bg-chip-coral", "bg-chip-teal", "bg-chip-blue"];

const benefits = [
  {
    title: "Expert Insights",
    description:
      "Get the latest research and professional advice on ADHD and autism.",
    emoji: "🧠",
  },
  {
    title: "Practical Strategies",
    description: "Learn actionable tips and techniques for daily challenges.",
    emoji: "💡",
  },
  {
    title: "Community Stories",
    description:
      "Read inspiring stories from others in the neurodivergent community.",
    emoji: "👥",
  },
  {
    title: "Resource Updates",
    description: "Stay informed about new tools, apps, and support services.",
    emoji: "🛠️",
  },
  {
    title: "Early Access",
    description: "Be the first to know about upcoming events and resources.",
    emoji: "🎯",
  },
  {
    title: "Exclusive Content",
    description: "Receive subscriber-only guides and worksheets.",
    emoji: "🎁",
  },
];

export default function NewsletterPage() {
  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full py-20 px-4 relative overflow-hidden">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-primary opacity-50 animate-glow-pulse" />
        <FadeInSection>
          <div className="max-w-4xl mx-auto text-center relative">
            <h1 className="font-display text-5xl md:text-6xl font-bold text-ink mb-6 leading-tight">
              Your Weekly Guide to
              <span className="highlight-marker block mt-2 w-fit mx-auto">
                Living with ADHD
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-ink-soft font-medium mb-10 max-w-2xl mx-auto">
              Get practical tips, latest research, and community stories delivered
              straight to your inbox.
            </p>
            <div className="max-w-md mx-auto">
              <NewsletterForm label="Get your weekly guide" />
              <p className="mt-4 text-sm font-semibold text-ink-faint">
                Join our community of neurodivergent individuals and allies. No
                spam, unsubscribe anytime.
              </p>
            </div>
          </div>
        </FadeInSection>
      </section>

      {/* Benefits Grid */}
      <section className="w-full py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <FadeInSection>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink text-center mb-12">
              What You'll Get
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {benefits.map((benefit, i) => (
                <div
                  key={benefit.title}
                  className="bg-card border-2 border-edge p-6 rounded-[22px] transition-all duration-300 hover:-translate-y-1 hover:shadow-card hover:border-primary"
                >
                  <div
                    className={`w-12 h-12 rounded-xl ${CHIP_COLORS[i % CHIP_COLORS.length]} flex items-center justify-center text-2xl mb-4`}
                  >
                    {benefit.emoji}
                  </div>
                  <h3 className="font-display text-xl font-semibold text-ink mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-ink-soft font-medium">{benefit.description}</p>
                </div>
              ))}
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* Closing CTA band */}
      <section className="w-full bg-white py-16 px-4">
        <FadeInSection>
          <div className="max-w-5xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            <div className="flex flex-col gap-2 text-center md:text-left">
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink">
                Let's figure this out together
              </h2>
              <p className="text-base font-bold text-ink-soft">
                Join our community and get weekly insights that make a difference.
              </p>
            </div>
            <div className="w-full max-w-md mx-auto md:mx-0 md:w-[380px] shrink-0">
              <NewsletterForm label="Get your weekly guide" />
              <p className="mt-4 text-sm font-semibold text-ink-faint">
                You'll receive one newsletter per week. No spam, ever.
              </p>
            </div>
          </div>
        </FadeInSection>
      </section>
    </div>
  );
}
