import NewsletterForm from "@/components/forms/NewsletterForm";
import FadeInSection from "@/components/FadeInSection";

const challenges = ["Time Management", "Organization", "Focus and Concentration", "Emotional Regulation", "Task Completion"];
const strengths = ["Creativity", "Hyperfocus", "Problem-solving", "Adaptability", "Energy and Enthusiasm"];

export default function ADHDPage() {
  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full py-20 px-4 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-primary opacity-40 animate-glow-pulse" />
        <FadeInSection>
          <div className="max-w-4xl mx-auto text-center relative">
            <div className="inline-flex items-center gap-2 bg-chip-yellow px-4 py-2 rounded-full font-extrabold text-sm text-ink mb-6">
              🧭 A guide to getting unstuck
            </div>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-ink mb-6 leading-tight">
              Living With ADHD
              <span className="highlight-marker block mt-2 w-fit mx-auto">
                Your Guide to Success
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-ink-soft font-medium mb-10 max-w-2xl mx-auto">
              Discover strategies, tools, and community support to thrive with
              ADHD.
            </p>
            <div className="max-w-md mx-auto">
              <NewsletterForm />
            </div>
          </div>
        </FadeInSection>
      </section>

      {/* Content Sections */}
      <section className="w-full py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <FadeInSection>
            <div className="mb-16">
              <h2 className="font-display text-3xl font-semibold text-ink mb-6">
                Understanding ADHD
              </h2>
              <p className="text-ink-soft text-lg leading-relaxed font-medium max-w-2xl">
                ADHD is more than just difficulty focusing – it's a unique way
                of processing the world around us. Understanding how ADHD
                affects different aspects of life is the first step toward
                developing effective strategies.
              </p>
            </div>
          </FadeInSection>

          <FadeInSection delay={0.1}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
              <div className="bg-card border-2 border-edge rounded-[22px] p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-card hover:border-primary">
                <div className="w-11 h-11 rounded-xl bg-chip-coral flex items-center justify-center text-xl mb-4">
                  🌀
                </div>
                <h3 className="font-display text-xl font-semibold text-ink mb-4">
                  Common Challenges
                </h3>
                <ul className="space-y-2.5 text-ink-soft font-medium">
                  {challenges.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-ink-faint shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-card border-2 border-edge rounded-[22px] p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-card hover:border-primary">
                <div className="w-11 h-11 rounded-xl bg-chip-teal flex items-center justify-center text-xl mb-4">
                  ✨
                </div>
                <h3 className="font-display text-xl font-semibold text-ink mb-4">
                  Strengths
                </h3>
                <ul className="space-y-2.5 text-ink-soft font-medium">
                  {strengths.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary-deep shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full bg-ink py-16 px-4">
        <FadeInSection>
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-white mb-6">
              Get Weekly ADHD Tips and Strategies
            </h2>
            <p className="text-lg text-white/70 font-medium mb-8">
              Join our community and receive practical advice, success stories,
              and the latest research.
            </p>
            <div className="max-w-md mx-auto">
              <NewsletterForm />
            </div>
          </div>
        </FadeInSection>
      </section>
    </div>
  );
}
