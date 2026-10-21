import Image from "next/image";
import Link from "next/link";
import FadeInSection from "@/components/FadeInSection";
import NewsletterForm from "@/components/forms/NewsletterForm";
import BioSectionClient from "@/components/BioSectionClient";
import { Suspense } from "react";

const STRAPI_URL = (
  process.env.STRAPI_URL ||
  process.env.NEXT_PUBLIC_STRAPI_URL ||
  "http://localhost:1337"
).replace(/\/+$/, "");

interface MainGuide {
  id: number;
  documentId: string;
  guideTitle: string;
  guideDescription: string;
  guideCardDescription?: string;
  guideImage?: any;
  order: number;
  createdAt: string;
  updatedAt: string;
}

// Function to fetch content from Strapi collections
async function fetchMainGuides(): Promise<MainGuide[]> {
  try {
    console.log("🔄 Fetching content from Strapi collections...");

    // Try multiple collection names to find the correct one
    const collections = [
      "adhd-guides", // Strapi REST slug for API ID (plural)
      "adhdGuide", // Singular form
      "adhdGuides", // Alternative plural form
      "main-guides", // Fallback
      "blog-posts", // Another fallback
    ];
    let guides: any[] = [];
    let usedCollection = "";

    for (const collection of collections) {
      try {
        const response = await fetch(
          `${STRAPI_URL}/api/${collection}?populate=*`,
          { next: { revalidate: 60 } }
        );

        if (response.ok) {
          const rawData = await response.json();

          // Normalize Strapi v4 response: items may be in attributes
          const items = rawData.data || [];
          guides = items.map((item: any) => {
            if (item?.attributes) {
              const attrs = item.attributes;
              const slugCandidate =
                attrs.slug ||
                attrs.uid ||
                attrs.handle ||
                attrs.permalink ||
                item.id;
              return {
                id: String(item.id),
                slug: String(slugCandidate ?? item.id),
                ...attrs,
              };
            }
            return item;
          });
          usedCollection = collection;
          console.log(
            `✅ Successfully fetched from ${collection}:`,
            guides.length,
            "items"
          );
          break;
        } else if (response.status === 404) {
          // Silently skip 404s to avoid console spam
          continue;
        } else {
          console.log(
            `❌ Collection ${collection} not accessible (${response.status})`
          );
        }
      } catch (error) {
        console.log(`❌ Error fetching ${collection}:`, error);
      }
    }

    if (guides.length === 0) {
      console.log("⚠️ No content found in any collection");
      return [];
    }

    return guides;
  } catch (error) {
    console.error("❌ Error fetching content:", error);
    return [];
  }
}

// Loading component for guides
function GuidesLoading() {
  return (
    <div className="space-y-4">
      <p className="font-display text-2xl font-semibold text-ink">
        Popular guides
      </p>
      <div className="space-y-3">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="p-4 md:p-5 bg-card border-2 border-edge rounded-2xl animate-pulse"
          >
            <div className="flex items-start justify-between">
              <div className="space-y-2 flex-1">
                <div className="h-5 bg-edge rounded-full w-3/4"></div>
                <div className="h-4 bg-edge rounded-full w-full"></div>
              </div>
              <div className="h-6 bg-edge rounded-full w-6 ml-4"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Helper function to safely get guide data regardless of structure
function getGuideData(guide: any) {
  // Try to find title field dynamically
  const titleField = Object.keys(guide).find(
    (key) =>
      key.toLowerCase().includes("title") ||
      key.toLowerCase().includes("name") ||
      key.toLowerCase().includes("heading")
  );

  // Try to find description field dynamically
  const descriptionField =
    Object.keys(guide).find((key) => key === "guideCardDescription") ||
    Object.keys(guide).find(
      (key) =>
        key.toLowerCase().includes("carddescription") ||
        key.toLowerCase().includes("description") ||
        key.toLowerCase().includes("excerpt") ||
        key.toLowerCase().includes("summary") ||
        key.toLowerCase().includes("content")
    );

  return {
    title: titleField ? guide[titleField] : "Untitled Content",
    description: descriptionField
      ? guide[descriptionField]
      : "No description available",
  };
}

// Main guides component - now displays the fetched guides
async function MainGuides() {
  const guides = await fetchMainGuides();

  const CHIP_COLORS = [
    "bg-chip-yellow",
    "bg-chip-coral",
    "bg-chip-teal",
    "bg-chip-blue",
  ];

  if (guides.length === 0) {
    return (
      <div className="space-y-4">
        <h2 className="font-display text-xl font-semibold text-ink">
          Popular guides
        </h2>
        <div className="text-center py-8">
          <p className="text-ink-faint font-semibold">Working on it...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="font-display text-xl font-semibold text-ink">
        Popular guides
      </h2>
      <div className="space-y-3">
        {guides.map((guide, guideIndex) => {
          // Add safety checks and debugging
          console.log("🎯 Rendering guide:", guide);
          console.log("   - Guide object:", guide);
          console.log("   - Guide title:", guide.guideTitle);
          console.log(
            "   - Guide card description:",
            guide.guideCardDescription
          );
          console.log("   - Type of guide:", typeof guide);
          console.log("   - Guide keys:", Object.keys(guide));

          // Use helper function to get data safely
          const guideData = getGuideData(guide);

          const linkHandle = String(guide.slug || guide.id);
          const chipColor = CHIP_COLORS[guideIndex % CHIP_COLORS.length];

          return (
            <Link
              key={linkHandle}
              href={`/guides/${linkHandle}`}
              className={`block group p-4 md:p-5 bg-card border-2 border-edge rounded-2xl hover:border-primary hover:shadow-card hover:-translate-y-0.5 active:scale-[0.98] active:shadow-none transition-all duration-300`}
            >
              <div className="flex items-center gap-4">
                <div
                  className={`hidden sm:flex w-11 h-11 shrink-0 rounded-xl ${chipColor} items-center justify-center text-lg`}
                >
                  📘
                </div>
                <div className="flex-1 flex items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <h3 className="font-display text-lg font-semibold text-ink group-hover:text-primary-deep transition-colors">
                      {guide.guideTitle || guideData.title}
                    </h3>
                    <p className="text-ink-soft text-sm font-medium">
                      {guide.guideCardDescription || guideData.description}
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
    </div>
  );
}

// On-load server-side check for adhdGuide collection
async function checkAdhdGuideAccess() {
  console.log(`🔍 Checking adhdGuide access at: ${STRAPI_URL}`);
  const candidates = ["adhd-guides", "adhdGuide", "adhdGuides"]; // try common slugs
  for (const slug of candidates) {
    const url = `${STRAPI_URL}/api/${slug}?pagination[pageSize]=1&pagination[withCount]=true`;
    console.log(`🔍 Trying: ${url}`);
    try {
      const res = await fetch(url, { next: { revalidate: 60 } });
      console.log(
        `📡 Response for '${slug}': status ${res.status}, ok: ${res.ok}`
      );

      if (res.ok) {
        const data = await res.json();
        console.log(
          `📊 Raw response for '${slug}':`,
          JSON.stringify(data, null, 2)
        );
        const count =
          data?.meta?.pagination?.total ??
          (Array.isArray(data?.data) ? data.data.length : 0);
        console.log(
          `✅ adhdGuide access OK via '${slug}'. Total items: ${count}`
        );
        return { ok: true, slug, count } as const;
      }

      // Log response body for non-200 statuses
      const errorText = await res.text();
      console.log(`❌ '${slug}' status ${res.status}, body:`, errorText);

      if (res.status === 404) continue;
    } catch (err) {
      console.log(`❌ Error probing '${slug}':`, err);
    }
  }
  console.log(
    "⚠️ adhdGuide collection not found (tried: adhd-guides, adhdGuide, adhdGuides)"
  );
  return { ok: false } as const;
}

export default async function Home() {
  // Server-side page-load check
  await checkAdhdGuideAccess();
  return (
    <div className="min-h-screen">
      <div className="max-w-[1000px] mx-auto px-4 py-6 sm:py-8 md:py-12">
        <div className="flex flex-col md:flex-row md:gap-16 lg:gap-24">
          {/* Main Content */}
          <div className="flex-1 max-w-[520px]">
            <div className="space-y-10 sm:space-y-12 md:space-y-16">
              {/* Main Content Section */}
              <FadeInSection>
                <div className="inline-flex items-center gap-2 bg-chip-yellow w-fit px-3.5 py-1.5 rounded-full font-extrabold text-xs text-ink mb-4">
                  🧠 For the Autistic &amp; ADHD brain
                </div>
                <h1 className="font-display text-2xl xs:text-3xl sm:text-4xl md:text-5xl leading-[1.1] font-bold text-ink">
                  The{" "}
                  <span className="highlight-marker inline-block">
                    Autism &amp; ADHD
                  </span>{" "}
                  Perspective
                </h1>
                <div className="mt-4 sm:mt-5">
                  <p className="text-md xs:text-base sm:text-md md:text-lg text-ink-soft font-medium max-w-[440px]">
                    A weekley newsletter with practical strategies and tools for
                    living with ADHD and Autism based on what I’ve tried, what’s
                    worked, and the mistakes I’ve learned from.
                  </p>
                </div>

                <div className="mt-6 sm:mt-8">
                  <p className="mb-2 text-base sm:text-lg font-extrabold text-ink font-display">
                    Join here it's free:
                  </p>
                  <NewsletterForm />
                </div>
              </FadeInSection>

              {/* Bio Section on Mobile */}
              <div className="md:hidden">
                <BioSectionClient />
              </div>

              {/* Popular Guides - Now Dynamic from Strapi */}
              <FadeInSection delay={0.1}>
                <Suspense fallback={<GuidesLoading />}>
                  <MainGuides />
                </Suspense>
              </FadeInSection>
            </div>
          </div>

          {/* Bio Section on Desktop */}
          <div className="hidden md:block w-80">
            <div className="sticky top-24">
              <BioSectionClient />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
