import Link from "next/link";
import NewsletterForm from "@/components/forms/NewsletterForm";
import NewsletterAside from "@/components/NewsletterAside";
import FadeInSection from "@/components/FadeInSection";

const STRAPI_URL = (
  process.env.STRAPI_URL ||
  process.env.NEXT_PUBLIC_STRAPI_URL ||
  "http://localhost:1337"
).replace(/\/+$/, "");

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
}

async function fetchPosts(): Promise<BlogPost[]> {
  try {
    // Try multiple collections in order of preference
    const collections = ["blog-posts", "main-guides", "mainGuide", "blogPost"];
    let posts: any[] = [];

    for (const collection of collections) {
      try {
        const res = await fetch(`${STRAPI_URL}/api/${collection}?populate=*`, {
          next: { revalidate: 60 },
        });
        if (res.ok) {
          const data = await res.json();
          posts = data.data || [];
          console.log(
            `✅ Successfully fetched from ${collection}:`,
            posts.length,
            "posts"
          );
          break;
        } else if (res.status === 404) {
          // Silently skip 404s to avoid console spam
          continue;
        }
      } catch (error) {
        console.log(`❌ Error fetching ${collection}:`, error);
      }
    }

    if (posts.length === 0) {
      console.log("⚠️ No posts found in any collection");
    }

    return posts;
  } catch (e) {
    console.error("Failed to fetch blog posts:", e);
    return [];
  }
}

export default async function BlogPage() {
  console.log("🚀 Blog page component is rendering...");
  const posts = await fetchPosts();

  return (
    <div className="max-w-[1050px] mx-auto px-4 py-6 sm:py-8 md:py-16">
      {/* Title (match About page style, centered) */}
      <div className="mb-8 sm:mb-12 md:mb-16 w-full text-center">
        <h1 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold text-ink">
          <span className="highlight-marker">Blog</span>
        </h1>
      </div>

      <FadeInSection>
      <div className="max-w-[480px] sm:max-w-[520px] mx-auto">
        {posts.length === 0 ? (
          <div className="text-center py-12">
            <div className="space-y-4">
              <h3 className="text-xl font-display font-bold text-ink">
                Working on it...
              </h3>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {posts.map((post, postIndex) => {
              // Dynamic field detection
              const titleField = Object.keys(post).find(
                (key) =>
                  key.toLowerCase().includes("title") ||
                  key.toLowerCase().includes("name") ||
                  key.toLowerCase().includes("heading")
              );

              const excerptField = Object.keys(post).find(
                (key) =>
                  key.toLowerCase().includes("description") ||
                  key.toLowerCase().includes("excerpt") ||
                  key.toLowerCase().includes("summary") ||
                  key.toLowerCase().includes("content")
              );

              const title = titleField
                ? (post as any)[titleField]
                : "Untitled Post";
              const excerpt = excerptField
                ? (post as any)[excerptField]
                : "No description available";
              const chipColors = [
                "bg-chip-yellow",
                "bg-chip-coral",
                "bg-chip-teal",
                "bg-chip-blue",
              ];
              const chipColor = chipColors[postIndex % chipColors.length];

              return (
                <Link
                  key={post.id}
                  href={`/blog/${post.id}`}
                  className="block group p-3 sm:p-4 md:p-5 bg-card border-2 border-edge rounded-2xl hover:border-primary hover:shadow-card hover:-translate-y-0.5 active:scale-[0.98] active:shadow-none transition-all duration-300"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`hidden sm:flex w-11 h-11 shrink-0 rounded-xl ${chipColor} items-center justify-center text-lg`}
                    >
                      ✏️
                    </div>
                    <div className="flex-1 flex items-start justify-between gap-4">
                      <div className="space-y-1 pr-2">
                        <h3 className="font-display text-base sm:text-lg md:text-xl font-semibold text-ink group-hover:text-primary-deep transition-colors">
                          {title}
                        </h3>
                        <p className="text-ink-soft font-medium text-xs sm:text-sm md:text-base">
                          {excerpt}
                        </p>
                      </div>
                      <span className="text-ink text-xl inline-block group-hover:translate-x-1.5 group-active:translate-x-2 group-active:scale-90 transition-transform duration-300 shrink-0">
                        →
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
      </FadeInSection>

      {/* Newsletter - Desktop (fixed right) to match About */}
      <div className="hidden lg:block fixed top-[100px] right-8 w-[300px] z-10">
        <NewsletterAside />
      </div>

      {/* Fixed bottom newsletter (mobile) */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 bg-white shadow-float border-t-2 border-edge p-4 z-10">
        <div className="bg-chip-yellow rounded-2xl p-4">
          <p className="text-base font-bold text-ink mb-3 text-center">
            Get weekly strategies and lessons on ADHD and Autism straight to
            your inbox.
          </p>
          <NewsletterForm />
        </div>
      </div>
    </div>
  );
}
