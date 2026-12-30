import type { MetadataRoute } from "next";
import type { PostMeta } from "@/lib/blog";

const BASE = "https://kathanpatel.vercel.app";

/* Regenerate hourly. Without this the sitemap is built once per deploy, so posts
   published in Supabase stay out of it until the next push. */
export const revalidate = 3600;
// Keeps this route static even though lib/blog.ts reads Supabase with
// cache: "no-store" (fresh rows on every hourly regeneration). See lib/blog.ts.
export const dynamic = "force-static";

async function getBlogPosts(): Promise<PostMeta[]> {
  try {
    const { getAllPostsMeta } = await import("@/lib/blog");
    return await getAllPostsMeta();
  } catch {
    return [];
  }
}

/* ── lastmod ─────────────────────────────────────────────────────────
   These must reflect the last *meaningful content change* for each page, which
   is why they are explicit constants rather than `new Date()`. Emitting the
   build time on every deploy is the well-known anti-pattern that gets a site's
   lastmod discounted wholesale — it claims every page changed every deploy, so
   crawlers stop believing any of it.

   The flip side is the bug this replaces: the homepage was pinned to
   2025-03-01, so every change shipped since then told crawlers "nothing to see
   here" and suppressed recrawling. Bump the relevant date when a page's
   content actually changes. */
const LAST_MODIFIED = {
  home:          new Date("2026-09-15"),  // Title, hero role line and About copy retargeted at "freelance AI & .NET developer"
  hire:          new Date("2026-09-25"),  // "Connect your AI" MCP block added
  contact:       new Date("2026-09-15"),  // Title no longer duplicates /hire
  aiIntegration: new Date("2025-04-01"),
  legalTech:     new Date("2026-09-15"),  // H1 now names Clio & Lawmatics
  estimator:     new Date("2026-06-11"),
  github:        new Date("2026-09-15"),  // Canonical fixed — was pointing at the homepage
  xray:          new Date("2026-09-25"),  // Page launched
  aiProductDev:  new Date("2026-12-30"),  // AI-accelerated product development page launched
} as const;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getBlogPosts();

  /* The blog index genuinely changes when a post is published, so it tracks the
     newest post date rather than the build clock. */
  const newestPost = posts
    .map((p) => (p.publishedAt ? new Date(p.publishedAt).getTime() : 0))
    .reduce((a, b) => Math.max(a, b), 0);

  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE,                                  lastModified: LAST_MODIFIED.home,          changeFrequency: "weekly",  priority: 1.0  },
    { url: `${BASE}/hire`,                        lastModified: LAST_MODIFIED.hire,          changeFrequency: "monthly", priority: 0.95 },
    { url: `${BASE}/contact`,                     lastModified: LAST_MODIFIED.contact,       changeFrequency: "monthly", priority: 0.9  },
    { url: `${BASE}/ai-integration`,              lastModified: LAST_MODIFIED.aiIntegration, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/legal-tech-integration`,      lastModified: LAST_MODIFIED.legalTech,     changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/free-project-cost-estimator`, lastModified: LAST_MODIFIED.estimator,     changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/legacy-code-xray`,            lastModified: LAST_MODIFIED.xray,          changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/ai-product-development`,       lastModified: LAST_MODIFIED.aiProductDev,  changeFrequency: "monthly", priority: 0.9  },
    { url: `${BASE}/blog`,                        lastModified: newestPost ? new Date(newestPost) : LAST_MODIFIED.home, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE}/github`,                      lastModified: LAST_MODIFIED.github,        changeFrequency: "weekly",  priority: 0.7  },
  ];

  const blogPages: MetadataRoute.Sitemap = posts.map((post) => ({
    url:             `${BASE}/blog/${post.slug}`,
    /* Last content edit (updated_at, stamped by a DB trigger) or the publish date,
       whichever is later — so a refreshed post tells crawlers it changed. */
    lastModified:    post.lastModified ? new Date(post.lastModified) : LAST_MODIFIED.home,
    changeFrequency: "weekly" as const,
    priority:        0.7,
  }));

  return [...staticPages, ...blogPages];
}
