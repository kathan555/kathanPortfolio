import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight, CheckCircle, Calendar, Clock,
  MessageSquare, Rocket, DollarSign, Info,
  Shield, Zap, AlertCircle, X, HelpCircle,
} from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SectionArt } from "@/components/SectionArt";
import { ConnectYourAI } from "@/components/ConnectYourAI";
import { services, process, personalInfo } from "@/lib/data";
import { jsonLd } from "@/lib/utils";

export const metadata: Metadata = {
  /* /hire is the commercial page for "freelance AI & .NET developer" searches;
     /contact deliberately does not reuse this title, so the two don't compete. */
  title: "Hire a Freelance AI & .NET Developer — Free Quote",
  description:
    "Hire a freelance AI & .NET developer with 8+ years' experience. Free discovery call, fixed-price quotes against your scope, and retainer options. AI integration, Blazor, ASP.NET Core, and WPF. Clients in the US, UK, UAE, Australia, and worldwide.",
  keywords: [
    // Core hire intent
    "hire freelance AI developer",
    "freelance AI .NET developer",
    "hire freelance .NET developer",
    "hire .NET Technical Lead",
    "hire Blazor developer",
    "hire ASP.NET Core developer",
    "hire WPF developer",
    "hire C# developer",
    "contract .NET developer",
    "freelance C# technical lead",
    "remote .NET contractor",
    ".NET developer rates",
    "freelance .NET developer pricing",
    "hire .NET developer hourly rate",
    // AI + integration
    "hire .NET AI developer",
    "Azure OpenAI .NET developer",
    "Semantic Kernel developer for hire",
    "C# AI integration developer",
    // Geographic — USA
    "hire .NET developer USA",
    "freelance .NET developer USA",
    "hire Blazor developer USA",
    "contract C# developer USA",
    "remote .NET developer USA",
    // Geographic — UK
    "hire .NET developer UK",
    "freelance .NET developer UK",
    "hire Blazor developer UK",
    "ASP.NET Core freelancer UK",
    // Geographic — Australia
    "hire .NET developer Australia",
    "freelance .NET developer Australia",
    "contract .NET developer Australia",
    "C# developer Australia",
    // Geographic — UAE & Gulf
    "hire .NET developer UAE",
    "hire .NET developer Dubai",
    "freelance C# developer Dubai",
    ".NET developer Middle East",
    // General
    "Kathan Patel",
    "Kathan N. Patel",
    "remote .NET developer for hire",
    "ASP.NET Core freelancer Europe",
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
    canonical: "https://kathanpatel.vercel.app/hire",
  },
  openGraph: {
    title: "Hire a Freelance AI & .NET Developer — Free Quote | Kathan N. Patel",
    description:
      "Free discovery call, fixed-price quotes against your scope, retainer options. AI integration, Blazor, ASP.NET Core, and WPF. Serving clients in the US, UK, UAE, Australia, and worldwide.",
    url: "https://kathanpatel.vercel.app/hire",
    siteName: "Kathan N. Patel",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "https://kathanpatel.vercel.app/og-image.png",
        width: 1200,
        height: 630,
        alt: "Hire a Freelance AI & .NET Developer — Kathan N. Patel",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hire a Freelance AI & .NET Developer — Free Quote | Kathan N. Patel",
    description:
      "Free discovery call, fixed-price quotes, retainer options. AI integration, Blazor, ASP.NET Core & WPF. US, UK, UAE, Australia & worldwide.",
    images: ["https://kathanpatel.vercel.app/og-image.png"],
  },
};

// ── Why Me ───────────────────────────────────────────────────────────────────
const whyMe = [
  { icon: "⚡", title: "Fast Onboarding",   desc: "I start contributing on day one — no lengthy ramp-up or hand-holding required." },
  { icon: "🎯", title: "Outcome-Focused",   desc: "I measure success by what ships and what it saves you — not hours logged." },
  { icon: "🌍", title: "Remote-Ready",      desc: "Async-first, timezone-flexible, and experienced working with distributed teams." },
  { icon: "🔒", title: "No Lock-in",        desc: "Clean, documented handover at the end of every engagement. You always own your code." },
  { icon: "📅", title: "Weekly Demos",      desc: "You see working software every sprint — no black boxes or month-long silences." },
  { icon: "🛠️", title: "Full-Stack Depth",  desc: "From database schema to UI — I handle the whole vertical, not just one layer." },
];

// ── Complexity bands ──────────────────────────────────────────────────────────
// Where a project sits drives the number more than anything else, so these
// describe the work rather than the price. Figures are quoted per project after
// a scope call — see the estimator for a self-serve ballpark.
const complexityBands = [
  {
    range:    "Maintenance & Support",
    label:    "Standard",
    color:    "border-blue-500/25 bg-blue-500/5",
    badgeCol: "bg-blue-500/15 border-blue-500/30 text-blue-400",
    best:     "Ongoing retainers, maintenance, bug fixes, feature additions on existing codebases",
    tasks:    ["Blazor / ASP.NET Core maintenance", "WPF updates & enhancements", "API additions & fixes", "Code review & refactoring"],
  },
  {
    range:    "Builds & Integrations",
    label:    "Complex",
    color:    "border-blue-500/40 bg-blue-500/8 shadow-lg shadow-blue-500/8",
    badgeCol: "bg-blue-500/20 border-blue-500/40 text-blue-400",
    badge:    "Most Projects",
    best:     "New modules, API integrations, Blazor web apps, WPF desktop tools, MVP builds",
    tasks:    ["New Blazor web applications", "WPF desktop development", "Third-party API integrations", "Full-stack module builds"],
  },
  {
    range:    "Architecture & AI",
    label:    "Specialist",
    color:    "border-rose-500/25 bg-rose-500/5",
    badgeCol: "bg-rose-500/15 border-rose-500/30 text-rose-400",
    best:     "AI integrations, architecture design, legacy migrations, technical leadership, urgent timelines",
    tasks:    ["AI / Semantic Kernel integration", ".NET legacy migration", "System architecture design", "Fractional Tech Lead / CTO"],
  },
];

// ── Project engagement models ─────────────────────────────────────────────────
const engagements = [
  {
    label:    "Short Sprint",
    duration: "2–4 weeks",
    billing:  "Time & materials, or a fixed quote if the scope is tight.",
    best:     "Bug fixes, feature additions, API integrations, small builds",
    highlight: false,
  },
  {
    label:    "Fixed-Price Project",
    duration: "1–3 months",
    billing:  "One agreed total, quoted from the spec. No hourly surprises.",
    best:     "MVP builds, module rewrites, Blazor migrations, API projects",
    highlight: true,
    badge:    "Most Common",
  },
  {
    label:    "Monthly Retainer",
    duration: "Ongoing",
    billing:  "Fixed monthly fee for an agreed block of capacity.",
    best:     "Continued development, new features, tech lead support",
    highlight: false,
  },
];

// ── What's included ───────────────────────────────────────────────────────────
const included = [
  "Weekly progress demos (working software, not slides)",
  "Full source code ownership — you keep everything on final payment",
  "Git repository with clean, documented commit history",
  "30-day post-launch support for bugs & questions",
  "NDA signing on request",
  "Invoice in USD, GBP, or AED",
];

const notIncluded = [
  "Third-party API costs (Supabase, Azure, AWS, etc.)",
  "UI/UX design (I can recommend trusted designers)",
  "Ongoing hosting / infrastructure management",
  "Scope additions after the agreed spec — quoted separately",
];

// ── Payment terms ─────────────────────────────────────────────────────────────
const paymentTerms = [
  { icon: "🔐", label: "Fixed Projects",   desc: "50% upfront, 50% on final delivery. Milestone payments available on larger projects." },
  { icon: "📆", label: "Retainers",        desc: "Invoiced monthly in advance. Cancel anytime with 14 days notice." },
  { icon: "💳", label: "Payment Methods",  desc: "Bank transfer (SWIFT/SEPA), PayPal, Wise, or Razorpay (India)." },
  { icon: "💱", label: "Currencies",       desc: "USD (preferred), GBP, AED, EUR, or INR. Invoices issued in your preferred currency." },
];

// ── Region notes ──────────────────────────────────────────────────────────────
const regions = [
  { flag: "🇺🇸🇬🇧", label: "USA & UK",       note: "Senior-level .NET expertise at a meaningful discount to what an equivalent local hire costs. Ask for a quote and compare it against your last one." },
  { flag: "🇦🇪🇸🇦", label: "UAE & Gulf",      note: "Experienced working in Gulf timezone (IST +1.5–2.5 hrs from UAE/Saudi). NDA and Arabic invoice available on request." },
  { flag: "🌏",     label: "Rest of World",   note: "All quotes issued in USD. Timezone overlap of at least 4 hours maintained for any client timezone." },
];

// ── FAQ — single source for the visible section and FAQPage schema ───────────
const FAQS = [
  {
    q: "How much does it cost to hire a freelance .NET developer?",
    a: "It depends on scope, complexity, and how well-defined the spec is — a maintenance retainer and a multi-module MVP are not comparable numbers, and any developer quoting you before seeing the brief is guessing. Two ways to get a real figure: run your brief through the free AI cost estimator on this site for an instant ballpark, or book a free 30-minute discovery call and I'll quote a fixed price against the actual scope.",
  },
  {
    q: "Do you work on existing codebases or only new projects?",
    a: "Both. A large share of my work is on existing Blazor, ASP.NET Core, and WPF codebases — bug fixes, new modules, refactoring, and legacy .NET Framework migrations. You don't need a greenfield project to hire me.",
  },
  {
    q: "How do payments work?",
    a: "Fixed-price projects are 50% upfront and 50% on final delivery, with milestone payments available on larger projects. Retainers are invoiced monthly in advance. I accept bank transfer (SWIFT/SEPA), PayPal, and Wise, in USD, GBP, AED, EUR, or INR.",
  },
  {
    q: "Who owns the code?",
    a: "You do. Full source code ownership transfers to you on final payment, including the Git repository with a clean, documented commit history. There is no lock-in — every engagement ends with a complete handover.",
  },
  {
    q: "Do you sign NDAs?",
    a: "Yes, I sign NDAs on request before any project details are shared. Confidentiality is standard practice for my client work.",
  },
  {
    q: "What timezone overlap can I expect?",
    a: "I'm based in India (IST) and maintain at least 4 hours of working overlap with any client timezone — US, UK, Europe, Gulf, or Australia. I work async-first, so progress doesn't depend on meetings.",
  },
  {
    q: "What does a project include?",
    a: "Every engagement includes weekly progress demos with working software, a documented Git repository, 30-day post-launch support for bugs and questions, and full code ownership. Third-party service costs (hosting, APIs) and UI/UX design are quoted separately.",
  },
  {
    q: "How do we get started?",
    a: "Send a short message describing your project by email or through the contact form. I respond within 24 hours and set up a free 30-minute discovery call — no obligation. For a rough budget first, try the free AI cost estimator on this site.",
  },
];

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
    { "@type": "ListItem", position: 2, name: "Hire", item: "https://kathanpatel.vercel.app/hire" },
  ],
};

export default function HirePage() {
  const mailtoLink = `mailto:${personalInfo.email}?subject=Freelance%20Inquiry%20%E2%80%94%20Let%E2%80%99s%20Work%20Together&body=Hi%20Kathan%2C%0A%0AI%E2%80%99m%20interested%20in%20hiring%20you%20for%20a%20project.%0A%0AProject%20details%3A%0A-%20Type%3A%20%0A-%20Timeline%3A%20%0A-%20Budget%3A%20%0A-%20Description%3A%20%0A%0ALooking%20forward%20to%20connecting!`;

  return (
    <div className="relative min-h-screen pt-28 pb-20">
      {/* Background art, alternating sides down the page. Offsets are a share
          of this wrapper's height (footer excluded) — each section starts
          within ~3% of the same share at 375, 1024 and 1440px wide. FAQ is
          left clear: it is reading text.
          Hero · Pricing · What I Build · What You Get · Final CTA */}
      <SectionArt variant="circuit" side="right" at="0%" />
      <SectionArt variant="orbit"   side="left"  at="20%" />
      <SectionArt variant="neural"  side="right" at="39%" />
      <SectionArt variant="waves"   side="left"  at="47%" />
      <SectionArt variant="orbit"   side="right" at="90%" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbSchema) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Hero ── */}
        <div className="fx-rise">
          <div className="mb-16 max-w-3xl">
            {/* Emerald, like every availability badge — rose reads as "unavailable". */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-500/40 bg-emerald-500/8 text-emerald-500 text-sm font-semibold mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              {personalInfo.availableForWork
                ? `Available — ${personalInfo.availableFrom}`
                : "Currently Engaged · Open to Discussions"}
            </div>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold mt-2 mb-5 leading-tight">
              Hire a Freelance{" "}
              <span className="gradient-text">AI &amp; .NET Developer</span>
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8 max-w-2xl">
              I&apos;m a freelance AI &amp; .NET Technical Lead with 8+ years of experience. I work with startups and
              growing businesses to add AI to their products and build Blazor web apps, WPF desktop tools, and
              production-grade APIs — on time, within budget, and with clean code you can maintain. Need it shipped
              fast? See my{" "}
              <Link href="/ai-product-development" className="text-blue-400 font-semibold hover:underline">
                AI-accelerated product &amp; MVP builds
              </Link>.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href={mailtoLink}
                className="group inline-flex items-center gap-2 px-7 py-3.5 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-xl transition-all shadow-xl shadow-blue-500/25 hover:-translate-y-0.5"
              >
                <MessageSquare className="w-4 h-4" />
                Start a Conversation
              </a>
              <Link
                href="/free-project-cost-estimator"
                className="group inline-flex items-center gap-2 px-7 py-3.5 border border-blue-500/40 text-blue-400 font-medium rounded-xl hover:bg-blue-500/10 hover:border-blue-500/60 transition-all hover:-translate-y-0.5"
              >
                Estimate My Project Cost
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>

        {/* ═══════════════════════════════════════════════════════════════════ */}
        {/* ── HOW PRICING WORKS ── */}
        {/* ═══════════════════════════════════════════════════════════════════ */}
        <ScrollReveal>
          <div className="mb-4">
            <span className="font-mono text-blue-400 text-sm font-medium tracking-wider uppercase">
              How Pricing Works
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold mt-2 mb-2">
              Quoted Against Your Scope — No Surprises
            </h2>
            <p className="text-muted-foreground max-w-2xl mb-8">
              Every project is different, so I quote against the actual brief rather than
              a menu. Want a number before you talk to anyone? Run your brief through the{" "}
              <Link href="/free-project-cost-estimator" className="text-blue-400 font-semibold hover:underline">
                free cost estimator
              </Link>{" "}
              for an instant ballpark, no sign-up needed. All quotes are issued in{" "}
              <span className="text-blue-400 font-semibold">USD</span> unless agreed otherwise.
            </p>
          </div>
        </ScrollReveal>

        {/* Complexity bands */}
        <ScrollReveal delay={0.05}>
          <div className="mb-10">
            <div className="flex items-center gap-2 mb-5">
              <DollarSign className="w-4 h-4 text-blue-400" />
              <h3 className="font-display font-bold text-foreground">What Drives the Number</h3>
              <span className="text-xs text-muted-foreground">(where your project sits)</span>
            </div>

            <div className="grid sm:grid-cols-3 gap-5 mb-4">
              {complexityBands.map((tier) => (
                <div
                  key={tier.label}
                  className={`glass-card rounded-2xl p-6 flex flex-col gap-4 border transition-all duration-300 hover:scale-[1.01] ${tier.color}`}
                >
                  {/* Badge row */}
                  <div className="flex items-center justify-between">
                    <span className={`inline-flex px-2.5 py-1 rounded-lg border text-xs font-semibold ${tier.badgeCol}`}>
                      {tier.label}
                    </span>
                    {tier.badge && (
                      <span className="text-[10px] font-semibold text-blue-400 bg-blue-500/10 border border-blue-500/20 px-2 py-0.5 rounded-full">
                        {tier.badge}
                      </span>
                    )}
                  </div>

                  {/* Rate */}
                  <div className="font-display text-2xl font-extrabold gradient-text leading-tight">
                    {tier.range}
                  </div>

                  {/* Best for */}
                  <p className="text-xs text-muted-foreground leading-relaxed border-t border-border/50 pt-3">
                    <span className="text-foreground font-semibold">Best for: </span>
                    {tier.best}
                  </p>

                  {/* Task list */}
                  <ul className="flex flex-col gap-1.5">
                    {tier.tasks.map((t) => (
                      <li key={t} className="flex items-center gap-2 text-xs text-muted-foreground">
                        <CheckCircle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="flex items-start gap-2 p-3.5 rounded-xl bg-blue-500/5 border border-blue-500/15 text-xs text-muted-foreground max-w-2xl">
              <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
              <span>
                These bands describe the kind of work, not a price list. Well-defined work is usually
                quoted as a fixed total, which is generally more cost-effective than time and materials.
                <span className="text-blue-400 font-medium"> Small jobs are welcome — there&apos;s no minimum engagement.</span>
              </span>
            </div>
          </div>
        </ScrollReveal>

        {/* Project engagement models */}
        <ScrollReveal delay={0.08}>
          <div className="mb-10">
            <div className="flex items-center gap-2 mb-5">
              <Calendar className="w-4 h-4 text-blue-400" />
              <h3 className="font-display font-bold text-foreground">Project Engagement Models</h3>
              <span className="text-xs text-muted-foreground">(how the work is structured)</span>
            </div>

            <div className="grid sm:grid-cols-3 gap-5 mb-4">
              {engagements.map((eng, i) => (
                <div
                  key={i}
                  className={`glass-card rounded-2xl p-6 flex flex-col gap-3 transition-all duration-300 hover:border-blue-500/30 ${eng.highlight ? "border-blue-500/30 shadow-lg shadow-blue-500/8" : ""}`}
                >
                  {eng.badge && (
                    <span className="inline-flex self-start px-2.5 py-1 rounded-lg bg-blue-500/15 border border-blue-500/30 text-blue-400 text-xs font-semibold">
                      {eng.badge}
                    </span>
                  )}
                  <h4 className="font-display text-lg font-bold text-foreground">{eng.label}</h4>
                  <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4 shrink-0" />
                    {eng.duration}
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">{eng.billing}</p>
                  <p className="text-xs text-muted-foreground leading-relaxed border-t border-border/60 pt-3">
                    <span className="text-foreground font-medium">Best for: </span>
                    {eng.best}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* What's included / not included */}
        <ScrollReveal delay={0.1}>
          <div className="grid sm:grid-cols-2 gap-5 mb-10">
            {/* Included */}
            <div className="glass-card rounded-2xl p-6 border-rose-500/20">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-rose-500/15 border border-rose-500/25 flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-rose-400" />
                </div>
                <h3 className="font-display font-bold text-foreground">Always Included</h3>
              </div>
              <ul className="flex flex-col gap-2.5">
                {included.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Not included */}
            <div className="glass-card rounded-2xl p-6 border-orange-500/15">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center">
                  <AlertCircle className="w-4 h-4 text-orange-400" />
                </div>
                <h3 className="font-display font-bold text-foreground">Not Included</h3>
              </div>
              <ul className="flex flex-col gap-2.5">
                {notIncluded.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                    <X className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </ScrollReveal>

        {/* Payment terms */}
        <ScrollReveal delay={0.12}>
          <div className="mb-10">
            <div className="flex items-center gap-2 mb-5">
              <Shield className="w-4 h-4 text-blue-400" />
              <h3 className="font-display font-bold text-foreground">Payment Terms</h3>
            </div>
            <div className="grid sm:grid-cols-2 gap-4 mb-5">
              {paymentTerms.map((pt) => (
                <div
                  key={pt.label}
                  className="glass-card rounded-xl p-5 flex items-start gap-3 hover:border-blue-500/20 transition-all"
                >
                  <span className="text-2xl shrink-0">{pt.icon}</span>
                  <div>
                    <p className="font-semibold text-sm text-foreground mb-1">{pt.label}</p>
                    <p className="text-xs text-muted-foreground leading-relaxed">{pt.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Region-specific notes */}
        <ScrollReveal delay={0.14}>
          <div className="mb-16">
            <div className="flex items-center gap-2 mb-5">
              <Zap className="w-4 h-4 text-blue-400" />
              <h3 className="font-display font-bold text-foreground">Notes by Region</h3>
            </div>
            <div className="grid sm:grid-cols-3 gap-4">
              {regions.map((r) => (
                <div
                  key={r.label}
                  className="glass-card rounded-xl p-5 flex flex-col gap-2 hover:border-blue-500/20 transition-all"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{r.flag}</span>
                    <span className="font-display font-semibold text-sm text-foreground">{r.label}</span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">{r.note}</p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* ═══════════════════════════════════════════════════════════════════ */}
        {/* ── SERVICES ── */}
        {/* ═══════════════════════════════════════════════════════════════════ */}
        <ScrollReveal>
          <span className="font-mono text-blue-400 text-sm font-medium tracking-wider uppercase">
            Services
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold mt-2 mb-8">
            What I Build
          </h2>
        </ScrollReveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-20">
          {services.map((s, i) => (
            <ScrollReveal key={s.title} delay={i * 0.07}>
              <div className="glass-card rounded-2xl p-6 h-full hover:border-blue-500/20 transition-all duration-300 group flex flex-col gap-4">
                <span className="text-3xl">{s.icon}</span>
                <div>
                  <h3 className="font-display font-bold text-foreground mb-2 group-hover:text-blue-400 transition-colors">
                    {s.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-auto pt-3 border-t border-border/60">
                  {s.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-md bg-muted/60 border border-border text-xs text-muted-foreground font-mono"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* ── Why Me ── */}
        <ScrollReveal>
          <span className="font-mono text-blue-400 text-sm font-medium tracking-wider uppercase">
            Why Hire Me
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold mt-2 mb-8">
            What You Get
          </h2>
        </ScrollReveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-20">
          {whyMe.map((w, i) => (
            <ScrollReveal key={w.title} delay={i * 0.06}>
              <div className="glass-card rounded-2xl p-5 flex items-start gap-4 hover:border-blue-500/20 transition-all">
                <span className="text-2xl shrink-0">{w.icon}</span>
                <div>
                  <h3 className="font-display font-semibold text-foreground mb-1">{w.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{w.desc}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* ── Process ── */}
        <ScrollReveal>
          <span className="font-mono text-blue-400 text-sm font-medium tracking-wider uppercase">
            Process
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold mt-2 mb-8">
            How We Work Together
          </h2>
        </ScrollReveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
          {process.map((p, i) => (
            <ScrollReveal key={p.step} delay={i * 0.08}>
              <div className="glass-card rounded-2xl p-6 flex flex-col gap-3 hover:border-blue-500/20 transition-all relative">
                {i < process.length - 1 && (
                  <div className="hidden lg:block absolute top-9 -right-2.5 w-5 h-px bg-blue-500/30 z-10" />
                )}
                <span className="font-display text-3xl font-extrabold gradient-text leading-none">
                  {p.step}
                </span>
                <h3 className="font-display font-bold text-foreground">{p.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* ── Connect your AI ──
            The MCP server as proof of the AI-integration pitch: a buyer can
            wire it into their own assistant before ever booking a call. */}
        <ScrollReveal>
          <span className="font-mono text-blue-400 text-sm font-medium tracking-wider uppercase">
            For AI agents
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold mt-2 mb-3">
            Connect Your AI
          </h2>
          <p className="text-muted-foreground max-w-2xl mb-8">
            Planning a .NET migration? Point your assistant at my{" "}
            <Link href="/legacy-code-xray" className="text-blue-400 hover:text-blue-300 underline underline-offset-2">
              Legacy Code X-ray
            </Link>{" "}
            and get a modernization report on your own code before we ever talk.
          </p>
        </ScrollReveal>
        <div className="mb-20">
          <ConnectYourAI />
        </div>

        {/* ── FAQ ── */}
        <ScrollReveal>
          <div className="flex items-center gap-2 mb-2">
            <HelpCircle className="w-4 h-4 text-blue-400" />
            <span className="font-mono text-blue-400 text-sm font-medium tracking-wider uppercase">
              FAQ
            </span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold mt-2 mb-8">
            Common Questions
          </h2>
        </ScrollReveal>
        <div className="grid sm:grid-cols-2 gap-4 mb-20">
          {FAQS.map((faq, i) => (
            <ScrollReveal key={faq.q} delay={i * 0.04}>
              <div className="glass-card rounded-2xl p-6 h-full hover:border-blue-500/20 transition-all">
                <h3 className="font-display font-semibold text-foreground mb-2 leading-snug">
                  {faq.q}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* ── Final CTA ── */}
        <ScrollReveal>
          <div className="glass-card rounded-2xl p-8 sm:p-12 text-center relative overflow-hidden border-blue-500/20">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-rose-500/5 pointer-events-none" />
            <div className="relative">
              <Rocket className="w-10 h-10 text-blue-400 mx-auto mb-4" />
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold mb-3">
                Ready to Start?
              </h2>
              <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto leading-relaxed">
                Send me a quick message with your project idea. I respond within 24 hours and
                will set up a free 30-minute discovery call — no obligation.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <a
                  href={mailtoLink}
                  className="group inline-flex items-center gap-2 px-8 py-4 bg-blue-500 hover:bg-blue-600 text-white font-semibold text-lg rounded-xl transition-all shadow-xl shadow-blue-500/25 hover:-translate-y-0.5"
                >
                  <MessageSquare className="w-5 h-5" />
                  Email Me Now
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-8 py-4 border border-blue-500/40 text-blue-400 hover:bg-blue-500/10 font-semibold text-lg rounded-xl transition-all hover:-translate-y-0.5"
                >
                  <Calendar className="w-5 h-5" />
                  Use Contact Form
                </Link>
              </div>
              <p className="text-xs text-muted-foreground mt-6">
                {personalInfo.email} · {personalInfo.phone} · Ahmedabad, India (Remote 🌍)
              </p>
            </div>
          </div>
        </ScrollReveal>

      </div>
    </div>
  );
}
