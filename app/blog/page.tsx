import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, Tag, ArrowRight, PenLine, Clock } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SectionArt } from "@/components/SectionArt";
import { getAllPosts } from "@/lib/blog";
import { jsonLd } from "@/lib/utils";

export const metadata: Metadata = {
  /* Most posts are about AI in .NET now; "Blog" alone told search engines nothing. */
  title: ".NET & AI Development Blog",
  description:
    "Practical guides on .NET, Blazor, and adding AI to real software — Claude, Gemini, GPT-4o, OCR, and legal tech automation — by Kathan N. Patel.",
  alternates: {
    canonical: "/blog",
  },
  keywords: [
    ".NET blog",
    "Blazor architecture",
    "ASP.NET Core best practices",
    "software engineering leadership",
    ".NET development USA",
    ".NET development UK",
    ".NET development Europe",
    ".NET development UAE",
  ],
  openGraph: {
    title: ".NET & AI Development Blog | Kathan N. Patel",
    description:
      "Insights on .NET, Blazor, ASP.NET Core, and software architecture for global engineering teams.",
    url: "https://kathanpatel.vercel.app/blog",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: ".NET & AI Development Blog | Kathan N. Patel",
    description:
      "Insights on .NET, Blazor, ASP.NET Core, and software architecture for global engineering teams.",
  },
};

// 1 hour, not 60s: at 60s this index regenerated up to 1,440×/day under
// traffic, each one a Vercel "ISR Write". Hourly still surfaces new posts
// within the hour without a redeploy, at ~24 writes/day.
export const revalidate = 3600;
// Keeps this route static even though lib/blog.ts reads Supabase with
// cache: "no-store" (fresh rows on every hourly regeneration). See lib/blog.ts.
export const dynamic = "force-static";

function readingTime(post: { content?: unknown[]; excerpt?: string | null; title?: string }) {
  const blocks = Array.isArray(post.content) ? post.content : [];

  const text = blocks
    .map((block) => {
      if (!block || typeof block !== "object") return "";

      const candidate = block as { content?: unknown; title?: unknown; caption?: unknown };
      return [candidate.content, candidate.title, candidate.caption]
        .filter((value): value is string => typeof value === "string")
        .join(" ");
    })
    .join(" ")
    .trim();

  const fallbackText = [post.title ?? "", post.excerpt ?? ""].join(" ").trim();
  const sourceText = text.length > 0 ? text : fallbackText;
  const wordCount = sourceText.length > 0 ? sourceText.split(/\s+/).length : 0;

  return Math.max(1, Math.ceil(wordCount / 200));
}

export default async function BlogPage() {
  const posts = await getAllPosts();

  /* ── Structured data: Blog (with its posts) + BreadcrumbList ──
     The index was the one blog surface with no schema — posts carry
     BlogPosting + breadcrumb, so this closes the gap. publisher points at the
     Organization node (logo-bearing) for Article/Blog eligibility; author at
     the Person. */
  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": "https://kathanpatel.vercel.app/blog#blog",
    name: ".NET & AI Development Blog",
    url: "https://kathanpatel.vercel.app/blog",
    description:
      "Practical guides on .NET, Blazor, and adding AI to real software by Kathan N. Patel.",
    author: { "@id": "https://kathanpatel.vercel.app/#person" },
    publisher: { "@id": "https://kathanpatel.vercel.app/#organization" },
    blogPost: posts.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      url: `https://kathanpatel.vercel.app/blog/${p.slug}`,
      datePublished: p.published_at ?? p.created_at,
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://kathanpatel.vercel.app" },
      { "@type": "ListItem", position: 2, name: "Blog", item: "https://kathanpatel.vercel.app/blog" },
    ],
  };

  return (
    <div className="relative min-h-screen pt-28 pb-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(blogSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbSchema) }} />
      <SectionArt variant="circuit" side="right" at="0%" />
      <SectionArt variant="hex"     side="left"  at="45%" />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="fx-rise">
          <div className="mb-14">
            <span className="font-mono text-blue-400 text-sm font-medium tracking-wider uppercase">
              Writing
            </span>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold mt-2 mb-4">
              .NET &amp; AI <span className="gradient-text">Blog</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-xl">
              Practical notes on .NET, adding AI to real software, architecture, and the things
              I learn building complex systems.
            </p>
          </div>
        </div>

        {/* Empty state */}
        {posts.length === 0 ? (
          <ScrollReveal>
            <div className="glass-card rounded-2xl p-16 text-center max-w-lg mx-auto">
              <PenLine className="w-14 h-14 text-muted-foreground mx-auto mb-5" />
              <h3 className="font-display text-xl font-bold mb-2">First post coming soon</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                Posts are managed via the Supabase dashboard. Create a row in the{" "}
                <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded text-blue-400">
                  blog_posts
                </code>{" "}
                table with{" "}
                <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded text-rose-400">
                  published = true
                </code>{" "}
                to see it here.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-500/10 border border-blue-500/30 text-blue-400 rounded-xl text-sm hover:bg-blue-500/20 transition-all"
              >
                Suggest a topic →
              </Link>
            </div>
          </ScrollReveal>
        ) : (
          <div className="space-y-6">
            {posts.map((post, i) => (
              <ScrollReveal key={post.id} delay={i * 0.07}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group block glass-card rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all duration-300"
                >
                  <div className="flex flex-col md:flex-row">
                    {/* Cover image */}
                    {post.cover_image && (
                      <div className="md:w-60 shrink-0 overflow-hidden">
                        {/* Only the first card can be above the fold; the rest
                            are lazy so React 19 doesn't preload every cover. */}
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={post.cover_image}
                          alt={post.title}
                          loading={i === 0 ? "eager" : "lazy"}
                          decoding="async"
                          className="w-full h-48 md:h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    )}

                    {/* Content */}
                    <div className="p-7 flex flex-col flex-1">
                      {/* Tags */}
                      {post.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mb-3">
                          {post.tags.slice(0, 4).map((tag) => (
                            <span
                              key={tag}
                              className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono"
                            >
                              <Tag className="w-2.5 h-2.5" />
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Title */}
                      <h2 className="font-display text-2xl font-bold text-foreground group-hover:text-blue-400 transition-colors mb-2 leading-tight">
                        {post.title}
                      </h2>

                      {/* Excerpt */}
                      {post.excerpt && (
                        <p className="text-muted-foreground text-sm leading-relaxed flex-1 mb-5 line-clamp-3">
                          {post.excerpt}
                        </p>
                      )}

                      {/* Meta footer */}
                      <div className="flex items-center justify-between text-xs text-muted-foreground mt-auto">
                        <div className="flex items-center gap-4">
                          {post.published_at && (
                            <span className="flex items-center gap-1.5">
                              <Calendar className="w-3.5 h-3.5" />
                              {new Date(post.published_at).toLocaleDateString("en-IN", {
                                day: "numeric",
                                month: "long",
                                year: "numeric",
                              })}
                            </span>
                          )}
                          <span className="flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5" />
                            {readingTime(post)} min read
                          </span>
                        </div>
                        <span className="flex items-center gap-1 text-blue-400 font-medium group-hover:gap-2 transition-all">
                          Read more
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
