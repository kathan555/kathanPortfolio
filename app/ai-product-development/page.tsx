import type { Metadata } from "next";
import Link from "next/link";
import {
  Rocket, Gauge, Layers, ShieldCheck, Boxes, Sparkles,
  ArrowRight, Calculator, Calendar, CheckCircle, Zap, Workflow,
} from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SectionArt } from "@/components/SectionArt";
import { TrackedLink } from "@/components/TrackedLink";
import { DecodeText } from "@/components/DecodeText";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { personalInfo } from "@/lib/data";
import { jsonLd } from "@/lib/utils";

const PAGE_URL = "https://kathanpatel.vercel.app/ai-product-development";

/* ─────────────────────────────────────────────────────────────────────────
   AI Product Development — the "new era" positioning page.

   Targets BUYER-intent search (demand-checked via autocomplete): "AI product
   development services/company", "AI MVP development", "AI-accelerated
   development", "hire freelance AI developer". It deliberately does NOT chase
   "AI native/assisted developer" — those stems autocomplete to jobs/salary/
   course, i.e. job-seekers and learners, not buyers.

   It layers ON TOP of the .NET pages rather than replacing them: new search
   surface, no cannibalisation. The story is outcome-first (ship a product/MVP
   fast), with the stack framed as a smaller part of the job now that AI
   collapses ramp-up — but anchored by the same review-first discipline the
   rest of the site documents, so "fast" never reads as "unreviewed".

   Animation: house effects only — DecodeText eyebrows, staggered .fx-rise
   hero entrance, .fx-spotlight cursor glow + .fx-holo border on cards,
   AnimatedCounter proof stats, .fx-ripple + .fx-sheen on the CTA. All of them
   carry their own prefers-reduced-motion fallbacks in globals.css.
   ───────────────────────────────────────────────────────────────────────── */

export const metadata: Metadata = {
  /* Under ~42 chars so "%s | Kathan N. Patel" fits Google's ~60-char limit. */
  title: "AI Product Development & MVP Builds",
  description:
    "Freelance AI-accelerated product development — ship MVPs, product features and AI integrations fast, across .NET, Next.js and Node. Fixed-scope quotes, review-first delivery. Clients in the US, UK, UAE, Australia, and worldwide.",
  keywords: [
    // Core buyer intent (demand-confirmed)
    "AI product development services",
    "AI product development company",
    "AI MVP development",
    "AI MVP development services",
    "AI-accelerated development",
    "AI accelerated software development",
    "hire freelance AI developer",
    "freelance AI app developer",
    "AI app developer for hire",
    "AI software developer for hire",
    "AI rapid prototyping",
    "build MVP with AI",
    "ship MVP fast",
    // Stack-flexible framing
    "stack-agnostic developer",
    ".NET and Next.js developer",
    "AI feature development",
    "AI integration developer",
    // Geographic
    "AI development USA",
    "AI development UK",
    "AI product development Australia",
    "AI developer UAE",
    "AI developer Dubai",
    "AI product development Europe",
    "Kathan Patel",
    "Kathan N. Patel",
  ],
  authors: [{ name: "Kathan N. Patel" }],
  creator: "Kathan N. Patel",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "AI Product Development & MVP Builds — Ship Faster with AI | Kathan N. Patel",
    description:
      "AI-accelerated product development across .NET, Next.js and Node. Ship MVPs, features and AI integrations fast — review-first, fixed-scope quotes. US, UK, UAE, Australia & worldwide.",
    url: PAGE_URL,
    siteName: "Kathan N. Patel",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "https://kathanpatel.vercel.app/og-image.png",
        width: 1200,
        height: 630,
        alt: "AI Product Development & MVP Builds — Kathan N. Patel",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Product Development & MVP Builds — Ship Faster with AI",
    description:
      "AI-accelerated product development across .NET, Next.js and Node. Ship MVPs and features fast — review-first, fixed-scope quotes. US, UK, UAE, Australia & worldwide.",
    images: ["https://kathanpatel.vercel.app/og-image.png"],
  },
};

/* ── What I ship (outcomes, not stacks) ──────────────────────────────────── */
const outcomes = [
  {
    icon: <Rocket className="w-5 h-5" />,
    title: "MVPs that reach real users",
    desc: "A working product in weeks, not quarters — storefront, dashboard, auth, payments and the admin side, built to grow rather than be thrown away after the demo.",
  },
  {
    icon: <Boxes className="w-5 h-5" />,
    title: "Product features on an existing app",
    desc: "A new module, flow or integration dropped into your current codebase — .NET or JavaScript — without destabilising what already ships.",
  },
  {
    icon: <Sparkles className="w-5 h-5" />,
    title: "AI features done properly",
    desc: "Chat, document extraction, RAG search and agent workflows wired to real APIs with rate limits, cost controls and fallbacks — not a demo that falls over in production.",
  },
  {
    icon: <Workflow className="w-5 h-5" />,
    title: "Internal tools that remove manual work",
    desc: "The dashboard, importer or sync job that replaces a spreadsheet and a person's afternoon — scoped to the one job it has to do well.",
  },
];

/* ── Why the speed is real ───────────────────────────────────────────────── */
const speedReasons = [
  {
    icon: <Gauge className="w-5 h-5" />,
    title: "AI collapses the ramp-up",
    desc: "Scaffolding, boilerplate, test generation and API research are where projects used to lose their first weeks. AI compresses them, so more of the budget goes to the parts that are actually your product.",
  },
  {
    icon: <ShieldCheck className="w-5 h-5" />,
    title: "Review-first, always",
    desc: "Every generated line is treated as a first draft — read, tested and validated against the project's standards before it merges. Nothing ships because a model sounded confident.",
  },
  {
    icon: <Layers className="w-5 h-5" />,
    title: "The stack is a smaller part of the job",
    desc: "Eight years of production .NET gives the judgment; AI makes moving between .NET, Next.js and Node cheap. You hire the outcome and the discipline, not a single framework.",
  },
];

/* ── Stacks (makes "stack-flexible" concrete) ────────────────────────────── */
const stacks = [
  { label: "Depth", items: [".NET", "C#", "Blazor", "ASP.NET Core", "WPF", "MS-SQL"] },
  { label: "Web",   items: ["Next.js", "React", "TypeScript", "Node", "Tailwind", "PostgreSQL"] },
  { label: "AI",    items: ["Google Gemini", "Azure OpenAI", "Semantic Kernel", "RAG pipelines", "MCP"] },
];

/* ── Measured proof (real Craftura figures — see lib/data.ts) ─────────────── */
const proofStats = [
  { value: 10, prefix: "~", suffix: "", unit: "days to ship", note: "vs a 21–26 day estimate" },
  { value: 17, prefix: "", suffix: "+", unit: "pages",        note: "storefront, admin, CMS" },
  { value: 20, prefix: "", suffix: "+", unit: "API routes",   note: "across 9 data models" },
  { value: 9,  prefix: "", suffix: "",  unit: "data models",  note: "one coherent schema" },
];

/* ── Proof: cross-stack, self-shipped (NDA-safe — no client work named) ───── */
const proofPoints = [
  {
    name: "Craftura",
    stack: "Next.js · Prisma · TypeScript",
    line: "A full e-commerce platform — 17+ pages, 20+ API routes, 9 data models — shipped solo in 8–10 days against a 21–26 day conventional estimate. The review pass caught Edge Runtime, caching and data-accuracy defects before they shipped.",
  },
  {
    name: "This portfolio + live AI",
    stack: "Next.js 15 · Gemini · Supabase",
    line: "The site you're on: a live AI assistant and an AI cost estimator running on real API routes with rate limiting — AI features in production, not a mockup.",
  },
  {
    name: "Eight years of .NET",
    stack: "Blazor · WPF · ASP.NET Core",
    line: "Fintech trading desks, legal-tech automation, healthcare records and multi-tenant SaaS — the production depth that makes the fast work safe to trust.",
  },
];

/* ── FAQ — single source for the visible section and FAQPage schema ──────── */
const FAQS = [
  {
    q: "What is AI-accelerated product development?",
    a: "It's building your product with AI as a force multiplier across the whole delivery — scaffolding, refactoring, test generation and API research — so the same scope ships in a fraction of the usual time. The difference between this and 'vibe coding' is the review discipline: every generated line is read, tested and validated before it merges, so you get the speed without inheriting unreviewed code.",
  },
  {
    q: "Do I need to care which tech stack you use?",
    a: "Less than you used to. I'm deepest in .NET (Blazor, ASP.NET Core, WPF) with eight years of production experience, and I build web products in Next.js, React, TypeScript and Node. Because AI collapses the ramp-up cost of a stack, the right question is no longer 'which framework' but 'who has the judgment to ship it safely'. I'll recommend the stack that fits your product and team, not the one I happen to prefer.",
  },
  {
    q: "How fast can you actually ship an MVP?",
    a: "As a rough guide, a focused MVP that took 21–26 days the old way lands in roughly 8–10 with this process — that's measured on a real build (Craftura), not a sales figure. The exact number depends on scope and how well-defined the brief is. Run your project through the free cost estimator on this site for an instant range, or book a call for a fixed quote.",
  },
  {
    q: "Isn't AI-generated code risky?",
    a: "Unreviewed AI code is risky — which is exactly why none of it ships unreviewed. AI writes the first draft; I read, test and validate every line against the project's coding standards and security requirements before it merges. The speed comes from compressing the boilerplate, not from skipping the review.",
  },
  {
    q: "Can you add AI features to my existing product?",
    a: "Yes — chat assistants, document extraction, RAG-based search and agent workflows, wired to real APIs (Gemini, Azure OpenAI) with rate limiting, cost controls and sensible fallbacks. See the AI Integration page for live demos and real C# examples, or the Legacy Code X-ray if your starting point is an older .NET app.",
  },
  {
    q: "How do pricing and engagement work?",
    a: "Fixed-scope quotes against your brief — no hourly surprises — with weekly demos so you see working software every sprint. Fixed projects are 50% upfront, 50% on delivery; retainers are billed monthly. Invoices in USD, GBP or AED. Full details are on the hire page.",
  },
  {
    q: "Where are you based and who do you work with?",
    a: "I'm a freelance AI & .NET Technical Lead based in Ahmedabad, India, working remotely with clients in the US, UK, UAE, Australia, Europe and worldwide — async-first, with at least four hours of working overlap in any timezone.",
  },
];

/* ── Structured data ──────────────────────────────────────────────────────── */
const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${PAGE_URL}#service`,
  name: "AI-Accelerated Product & MVP Development",
  serviceType: "AI-accelerated software product development",
  description:
    "Freelance AI-accelerated product development: MVPs, product features and AI integrations shipped fast across .NET, Next.js and Node, with a review-first delivery process and fixed-scope quotes.",
  provider: { "@id": "https://kathanpatel.vercel.app/#person" },
  areaServed: ["US", "GB", "AU", "AE", "DE", "FR", "NL", "SE", "IE", "ES", "IT", "IN", "Worldwide"],
  url: PAGE_URL,
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://kathanpatel.vercel.app" },
    { "@type": "ListItem", position: 2, name: "AI Product Development", item: PAGE_URL },
  ],
};

/* Eyebrow label with the house "decode" entrance. */
function Eyebrow({ text }: { text: string }) {
  return (
    <span className="font-mono text-blue-400 text-sm font-medium tracking-wider uppercase">
      <DecodeText text={text} />
    </span>
  );
}

export default function AIProductDevelopmentPage() {
  return (
    <div className="relative min-h-screen pt-28 pb-20">
      <SectionArt variant="orbit"   side="right" at="0%" className="art-layer--edge" />
      <SectionArt variant="neural"  side="left"  at="40%" />
      <SectionArt variant="circuit" side="right" at="80%" />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbSchema) }} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Hero ── */}
        <div className="relative mb-16 max-w-3xl">
          {/* Soft aurora blobs for depth behind the headline */}
          <div aria-hidden className="pointer-events-none absolute -top-16 -left-20 w-[460px] h-[460px] rounded-full bg-blue-500/10 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute -top-4 right-0 w-[320px] h-[320px] rounded-full bg-rose-500/[0.07] blur-3xl" />

          <div className="relative">
            <div className="fx-rise inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/8 text-blue-400 text-xs sm:text-sm font-semibold mb-6">
              <Zap className="w-3.5 h-3.5" />
              <DecodeText text="AI-Accelerated Delivery" trigger="mount" delay={120} />
            </div>
            <h1 className="fx-rise font-display text-4xl sm:text-5xl md:text-6xl font-extrabold mb-5 leading-tight" style={{ animationDelay: "80ms" }}>
              Ship your product faster with{" "}
              <span className="gradient-text">AI-accelerated development</span>
            </h1>
            <p className="fx-rise text-muted-foreground text-lg leading-relaxed mb-5 max-w-2xl" style={{ animationDelay: "160ms" }}>
              You&apos;re not hiring a framework anymore — you&apos;re hiring the judgment to turn an
              idea into shipped software, fast. I build MVPs, product features and AI integrations
              with AI as a force multiplier, across <span className="text-foreground font-semibold">.NET,
              Next.js and Node</span> — anchored by a review-first process so &quot;fast&quot; never means
              &quot;unreviewed&quot;.
            </p>
            <p className="fx-rise text-sm text-muted-foreground mb-8 max-w-2xl" style={{ animationDelay: "220ms" }}>
              Freelance AI &amp; .NET Technical Lead · 8+ years · remote for clients in the US, UK,
              UAE, Australia &amp; worldwide.
            </p>
            <div className="fx-rise flex flex-wrap gap-4" style={{ animationDelay: "300ms" }}>
              <TrackedLink
                href="/hire"
                ctaId="aipd_hero:hire"
                location="ai_product_dev"
                className="fx-sheen group relative overflow-hidden inline-flex items-center gap-2 px-7 py-3.5 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-xl transition-all shadow-xl shadow-blue-500/25 hover:-translate-y-0.5"
              >
                <Rocket className="w-5 h-5" />
                Hire Me
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </TrackedLink>
              <TrackedLink
                href="/free-project-cost-estimator"
                ctaId="aipd_hero:estimate"
                location="ai_product_dev"
                className="inline-flex items-center gap-2 px-7 py-3.5 border border-blue-500/40 text-blue-400 hover:bg-blue-500/10 font-semibold rounded-xl transition-all hover:-translate-y-0.5"
              >
                <Calculator className="w-5 h-5" />
                Estimate My Project
              </TrackedLink>
            </div>
          </div>
        </div>

        {/* ── The shift ── */}
        <ScrollReveal>
          <div
            className="glass-card fx-holo fx-holo-live fx-spotlight relative rounded-2xl p-7 sm:p-9 border-blue-500/20 mb-20 max-w-4xl"
            style={{ "--fx-holo-speed": "9s" } as React.CSSProperties}
          >
            <Eyebrow text="The shift" />
            <h2 className="font-display text-2xl sm:text-3xl font-bold mt-2 mb-4">
              Buy the outcome, not the stack
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-3">
              For years, hiring a developer meant hiring a technology — a &quot;.NET developer&quot;, a
              &quot;React developer&quot; — because learning a new stack was expensive and slow. AI changed
              the economics. The ramp-up cost of a framework has collapsed, so the thing that actually
              decides whether your product ships well is no longer <em>which</em> stack, but whether the
              person driving the AI has the judgment to architect it, the discipline to review it, and
              the experience to know when the confident-sounding answer is wrong.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              That&apos;s what this is: senior engineering judgment, multiplied by AI, pointed at your
              product. Deepest in .NET, comfortable across the web stack, and honest about the half of
              the process — the review — that actually earns the speed.
            </p>
          </div>
        </ScrollReveal>

        {/* ── What I ship ── */}
        <ScrollReveal>
          <Eyebrow text="What I ship" />
          <h2 className="font-display text-2xl sm:text-3xl font-bold mt-2 mb-8">
            Outcomes, not line items
          </h2>
        </ScrollReveal>
        <div className="grid sm:grid-cols-2 gap-5 mb-20">
          {outcomes.map((o, i) => (
            <ScrollReveal key={o.title} delay={i * 0.06}>
              <div className="group glass-card fx-spotlight rounded-2xl p-6 h-full border-transparent hover:border-blue-500/20 hover:-translate-y-1 transition-all duration-300 flex flex-col gap-3">
                <span className="w-10 h-10 rounded-xl flex items-center justify-center border border-blue-500/25 bg-blue-500/[0.07] text-blue-400 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                  {o.icon}
                </span>
                <h3 className="font-display font-bold text-foreground group-hover:text-blue-400 transition-colors">{o.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{o.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* ── Why the speed is real ── */}
        <ScrollReveal>
          <Eyebrow text="Why the speed is real" />
          <h2 className="font-display text-2xl sm:text-3xl font-bold mt-2 mb-3">
            Fast, without the part that scares you
          </h2>
          <p className="text-muted-foreground max-w-2xl mb-8">
            &quot;Built with AI&quot; is table stakes and worth nothing on its own. The discipline around it
            is the differentiator — here&apos;s what makes the speed safe to ship.
          </p>
        </ScrollReveal>
        <div className="grid sm:grid-cols-3 gap-5 mb-10">
          {speedReasons.map((r, i) => (
            <ScrollReveal key={r.title} delay={i * 0.07}>
              <div className="group glass-card fx-spotlight rounded-2xl p-6 h-full flex flex-col gap-3 border-transparent hover:border-blue-500/20 hover:-translate-y-1 transition-all duration-300">
                <span className="w-10 h-10 rounded-xl flex items-center justify-center border border-blue-500/25 bg-blue-500/[0.07] text-blue-400 transition-transform duration-300 group-hover:scale-110">
                  {r.icon}
                </span>
                <h3 className="font-display font-bold text-foreground">{r.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{r.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
        <ScrollReveal>
          <Link
            href="/ai-integration"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-blue-400 hover:underline underline-offset-4 mb-20"
          >
            See exactly how I build with AI — live demo &amp; real C# code
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </ScrollReveal>

        {/* ── Stacks ── */}
        <ScrollReveal>
          <Eyebrow text="Stack-flexible" />
          <h2 className="font-display text-2xl sm:text-3xl font-bold mt-2 mb-8">
            What I build across
          </h2>
        </ScrollReveal>
        <div className="grid sm:grid-cols-3 gap-5 mb-20">
          {stacks.map((s, i) => (
            <ScrollReveal key={s.label} delay={i * 0.06}>
              <div className="group glass-card fx-spotlight rounded-2xl p-6 h-full border-transparent hover:border-blue-500/20 transition-all duration-300">
                <p className="font-mono text-[11px] text-blue-400 tracking-[0.2em] uppercase mb-4">
                  {s.label}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {s.items.map((it) => (
                    <span
                      key={it}
                      className="px-2.5 py-1 rounded-md bg-muted/60 border border-border text-xs text-muted-foreground font-mono transition-colors group-hover:border-blue-500/25"
                    >
                      {it}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* ── Proof ── */}
        <ScrollReveal>
          <Eyebrow text="Proof, across stacks" />
          <h2 className="font-display text-2xl sm:text-3xl font-bold mt-2 mb-3">
            Shipped, not slideware
          </h2>
          <p className="text-muted-foreground max-w-2xl mb-8">
            The strongest evidence that the stack isn&apos;t the point: my fastest builds aren&apos;t
            even .NET.
          </p>
        </ScrollReveal>

        {/* Animated stat band — real Craftura figures, counting up on scroll */}
        <ScrollReveal>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
            {proofStats.map((stat) => (
              <div key={stat.unit} className="glass-card fx-spotlight rounded-2xl p-5 text-center">
                <div className="font-display text-3xl sm:text-4xl font-extrabold gradient-text leading-none">
                  <AnimatedCounter target={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                </div>
                <p className="text-sm font-semibold text-foreground mt-2">{stat.unit}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{stat.note}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-muted-foreground font-mono mb-10">
            Measured on Craftura — a full platform built solo, AI-accelerated.
          </p>
        </ScrollReveal>

        <div className="grid sm:grid-cols-3 gap-5 mb-20">
          {proofPoints.map((p, i) => (
            <ScrollReveal key={p.name} delay={i * 0.07}>
              <div className="group glass-card fx-holo fx-spotlight rounded-2xl p-6 h-full flex flex-col gap-2 border-transparent hover:border-blue-500/20 hover:-translate-y-1 transition-all duration-300">
                <h3 className="font-display font-bold text-foreground leading-tight">{p.name}</h3>
                <p className="font-mono text-[11px] text-blue-400">{p.stack}</p>
                <p className="text-sm text-muted-foreground leading-relaxed mt-1">{p.line}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* ── FAQ ── */}
        <ScrollReveal>
          <Eyebrow text="FAQ" />
          <h2 className="font-display text-2xl sm:text-3xl font-bold mt-2 mb-8">
            Common questions
          </h2>
        </ScrollReveal>
        <div className="grid sm:grid-cols-2 gap-4 mb-20">
          {FAQS.map((faq, i) => (
            <ScrollReveal key={faq.q} delay={i * 0.04}>
              <div className="group glass-card fx-spotlight rounded-2xl p-6 h-full border-transparent hover:border-blue-500/20 transition-all duration-300">
                <h3 className="font-display font-semibold text-foreground mb-2 leading-snug group-hover:text-blue-400 transition-colors">
                  {faq.q}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* ── CTA ── */}
        <ScrollReveal>
          <div className="glass-card rounded-2xl p-8 sm:p-12 text-center relative overflow-hidden border-blue-500/20">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-rose-500/5 pointer-events-none" />
            {/* Signal rings radiating from behind the heading */}
            <div aria-hidden className="absolute inset-0 pointer-events-none flex items-center justify-center">
              <span className="fx-ripple" />
              <span className="fx-ripple" style={{ animationDelay: "2.5s" }} />
              <span className="fx-ripple" style={{ animationDelay: "5s" }} />
            </div>
            <div className="relative">
              <Rocket className="w-10 h-10 text-blue-400 mx-auto mb-4" />
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold mb-3">
                Have a product to ship?
              </h2>
              <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto leading-relaxed">
                Tell me what you&apos;re building. I respond within 24 hours and set up a free
                30-minute call — or get an instant budget range from the cost estimator first.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <TrackedLink
                  href={personalInfo.calendarBookingUrl}
                  ctaId="aipd_end:book"
                  location="ai_product_dev"
                  className="fx-sheen group relative overflow-hidden inline-flex items-center gap-2 px-8 py-4 bg-blue-500 hover:bg-blue-600 text-white font-semibold text-lg rounded-xl transition-all shadow-xl shadow-blue-500/25 hover:-translate-y-0.5"
                >
                  <Calendar className="w-5 h-5" />
                  Book a free 30-min call
                </TrackedLink>
                <TrackedLink
                  href="/free-project-cost-estimator"
                  ctaId="aipd_end:estimate"
                  location="ai_product_dev"
                  className="inline-flex items-center gap-2 px-8 py-4 border border-blue-500/40 text-blue-400 hover:bg-blue-500/10 font-semibold text-lg rounded-xl transition-all hover:-translate-y-0.5"
                >
                  <Calculator className="w-5 h-5" />
                  Estimate Project Cost
                </TrackedLink>
              </div>
              <p className="text-xs text-muted-foreground mt-6 flex items-center justify-center gap-2">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                Fixed-scope quotes · weekly demos · review-first delivery
              </p>
            </div>
          </div>
        </ScrollReveal>

      </div>
    </div>
  );
}
