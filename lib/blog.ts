import { createClient } from "@supabase/supabase-js";

/* Server-side client for the blog routes.

   Every request opts out of Next's Data Cache (cache: "no-store"). Without this,
   Next cached each Supabase response for the page's revalidate window, and on
   Vercel that cache survives deploys, so an edit made in Supabase waited for the
   page cache AND the data cache to expire: up to ~2 hours, or a manual purge.
   Now an hourly page regeneration always reads fresh rows.

   no-store would normally switch a route to dynamic rendering. Each route that
   imports this file (blog index, post page, sitemap) therefore sets
   `dynamic = "force-static"`, which keeps it static with its hourly ISR window. */
function getSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
  return createClient(url, key, {
    global: { fetch: (input, init) => fetch(input, { ...init, cache: "no-store" }) },
  });
}

// ─── Content Block Types ──────────────────────────────────────────────────────
export type HeadingBlock  = { type: "heading";  level: 2 | 3; content: string };
export type TextBlock     = { type: "text";     content: string };
export type ImageBlock    = { type: "image";    url: string; caption?: string; alt?: string };
export type VideoBlock    = { type: "video";    url: string; platform: "youtube" | "vimeo" | "url"; title?: string };
export type LinkBlock     = { type: "link";     url: string; title: string; description?: string };
export type CodeBlock     = { type: "code";     language: string; content: string };
export type QuoteBlock    = { type: "quote";    content: string; author?: string };
export type SvgBlock      = { type: "svg";      content: string; alt?: string };
export type DividerBlock  = { type: "divider" };
/** Highlighted box, e.g. a "Short answer" at the top of a post. content is HTML, like TextBlock. */
export type CalloutBlock  = { type: "callout";  title?: string; content: string };
/** Mid-article call to action. id names it in GA (cta_click → cta_id "post_inline:<id>:primary").
    An href of "@booking" means the call-booking link in lib/data.ts. */
export type CtaLink       = { href: string; label: string };
export type CtaBlock      = { type: "cta"; id: string; eyebrow?: string; title: string; body: string; primary: CtaLink; secondary?: CtaLink };

export type ContentBlock =
  | HeadingBlock
  | TextBlock
  | ImageBlock
  | VideoBlock
  | LinkBlock
  | CodeBlock
  | QuoteBlock
  | SvgBlock
  | DividerBlock
  | CalloutBlock
  | CtaBlock;

// ─── Blog Post Type ───────────────────────────────────────────────────────────
export type BlogPost = {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  cover_image: string | null;
  content: ContentBlock[];
  tags: string[];
  published: boolean;
  published_at: string | null;
  created_at: string;
  /** Set by a trigger when title, excerpt, content, cover or tags change. Absent before the column existed. */
  updated_at?: string | null;
};

/* When a post last changed for readers: the later of its publish date and its
   last content edit. An edit made while it was still a draft predates
   published_at, so the publish date wins there. */
export function postLastModified(post: {
  published_at: string | null;
  created_at?: string | null;
  updated_at?: string | null;
}): string | null {
  const dates = [post.published_at ?? post.created_at, post.updated_at]
    .filter((d): d is string => !!d)
    .sort((a, b) => new Date(b).getTime() - new Date(a).getTime());
  return dates[0] ?? null;
}

// ─── Queries ─────────────────────────────────────────────────────────────────
export async function getAllPosts(): Promise<BlogPost[]> {
  const supabase = getSupabase();
  const { data, error } = await supabase
    .from("blog_posts")
    .select("id, title, slug, excerpt, cover_image, content, tags, published_at, created_at, published")
    .eq("published", true)
    .order("published_at", { ascending: false });

  if (error) {
    console.error("getAllPosts error:", error.message);
    return [];
  }
  return (data ?? []) as BlogPost[];
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  const supabase = getSupabase();
  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .single();

  if (error) return null;
  return data as BlogPost;
}

export async function getAllSlugs(): Promise<string[]> {
  const supabase = getSupabase();
  const { data } = await supabase
    .from("blog_posts")
    .select("slug")
    .eq("published", true);
  return (data ?? []).map((r: { slug: string }) => r.slug);
}

export type PostMeta = { slug: string; publishedAt: string | null; lastModified: string | null };

export async function getAllPostsMeta(): Promise<PostMeta[]> {
  const query = (columns: string) =>
    getSupabase()
      .from("blog_posts")
      .select(columns)
      .eq("published", true)
      .order("published_at", { ascending: false });

  /* updated_at is added by hand-run SQL, so a deploy can reach production before
     the column exists. Asking for a missing column fails the whole query, which
     would empty the blog half of the sitemap; fall back to the publish date. */
  let { data, error } = await query("slug, published_at, updated_at");
  if (error) ({ data, error } = await query("slug, published_at"));

  const rows = (data ?? []) as unknown as { slug: string; published_at: string | null; updated_at?: string | null }[];
  return rows.map((p) => ({
    slug:         p.slug,
    publishedAt:  p.published_at,
    lastModified: postLastModified(p),
  }));
}
