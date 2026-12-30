import { Metadata } from 'next';
import Link from 'next/link';
import EstimatorClient from '@/components/EstimatorClient';
import { priceFromHours, fmtRange } from '@/lib/estimator-rates';
import { fmtUSD, jsonLd } from '@/lib/utils';

const PAGE_URL = "https://kathanpatel.vercel.app/free-project-cost-estimator";

export const metadata: Metadata = {
  /* Kept under ~42 chars so the "%s | Kathan N. Patel" suffix still fits
     inside Google's ~60-char title display. The fuller phrasing lives in the
     OG/Twitter titles below, which truncate at a higher limit. */
  title: "Free AI Project Cost Estimator — .NET",
  description:
    "Free AI-powered software project cost estimator. Describe your project in one step, get an instant budget range with a phase-by-phase breakdown. No sign-up.",
  keywords: [
    "free software project cost estimator",
    "AI project cost calculator",
    "software development cost calculator",
    "how much does software development cost",
    ".NET development cost estimator",
    "Blazor development cost",
    "web app development cost estimator",
    "custom software development pricing",
    "free project estimation tool",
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
    title: "Free AI Software Project Cost Estimator — .NET & Web Apps",
    description:
      "Instant AI-powered budget estimate for your .NET, Blazor, or web project. Describe your project once, get a full cost breakdown in seconds. Free, no sign-up.",
    url: PAGE_URL,
    siteName: "Kathan N. Patel",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "https://kathanpatel.vercel.app/og-image.png",
        width: 1200,
        height: 630,
        alt: "Free AI Software Project Cost Estimator — Kathan N. Patel",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free AI Software Project Cost Estimator — .NET & Web Apps",
    description:
      "Instant AI-powered budget estimate for your .NET, Blazor, or web project. One description, full cost breakdown in seconds. Free, no sign-up.",
    images: ["https://kathanpatel.vercel.app/og-image.png"],
  },
};

// ─── FAQ content — single source for the visible section and FAQPage schema ──

const FAQS = [
  {
    q: "How much does custom software development cost?",
    a: "Cost follows effort, so the honest unit is hours. With a solo senior contractor: a single-purpose internal tool runs 60–90 hours, a mid-size web application 150–450 hours, and a multi-tenant or multi-module platform 400–600 hours and up. This estimator scopes the hours for your specific project and turns them into a cost range, instead of quoting you a generic bracket.",
  },
  {
    q: "How accurate is an AI-generated cost estimate?",
    a: "It is a planning-stage ballpark, not a binding quote. Its accuracy comes from what the AI is and isn't asked to do: it estimates working hours against calibration anchors from real projects, and never picks a price or does the arithmetic — every figure is calculated afterwards from a fixed rate card. It also tells you what it assumed to get there, so a wrong assumption is visible instead of buried in the total. A precise quote always follows a scope conversation.",
  },
  {
    q: "Is this project cost estimator really free?",
    a: "Yes — completely free, no sign-up and no credit card. You describe your project in a single step, see the full breakdown on screen, and receive the same estimate as a PDF in your inbox.",
  },
  {
    q: "How much does .NET or Blazor development cost?",
    a: "It varies with modules, integrations, and timeline more than with the framework itself — a single-purpose internal tool and a multi-tenant Blazor platform are not comparable numbers. Describe your project above and the estimator returns a range specific to it, broken down by delivery phase, in about a minute.",
  },
  {
    q: "What information do I need to provide?",
    a: "One description in your own words — what you want built, the features or problem to solve, and anything you already know about users, timeline, or integrations. Optionally add your preferred tech stack and any budget you have in mind. Aim for a couple of real sentences: if the brief is too thin to scope, the estimator asks you five specific questions rather than inventing a number. One step, about a minute — no technical knowledge required.",
  },
  {
    q: "Does the estimate include design, testing, and deployment?",
    a: "Yes. Every estimate is broken into six phases: Discovery & Planning, UI/UX Design, Core Development, Integrations & APIs, Testing & QA, and Deployment & Handover — each with its own hours, rate, and cost. Phases your project doesn't need are zeroed out rather than padded.",
  },
  {
    q: "How long will my project take to build?",
    a: "Every estimate includes an indicative timeline derived from the same hours as the cost — how many weeks the build takes at a full-time pace, and at a part-time pace. As a rough guide, 40 hours of work is one full-time week. Projects large enough to fill a dedicated month also show a monthly engagement option alongside the hourly figure.",
  },
  {
    q: "Why do I get a cost range instead of a single price?",
    a: "The low end is the exact sum of all phase costs. The high end adds a contingency for scope creep and revisions — the most common reason real projects exceed their initial budget. That contingency scales with how much detail your brief carried: 15% when the scope is well specified, 25% when it isn't. Add detail and the range gets tighter.",
  },
  {
    q: "Can I hire you to build the project after estimating?",
    a: "Yes. I am a freelance .NET Technical Lead with 8+ years of experience in Blazor, ASP.NET Core, and WPF, available for remote contract work with clients in the US, UK, UAE, Australia, and worldwide. Use the estimate as a starting point and book a call from the results screen.",
  },
];

// ─── Sample estimate ──────────────────────────────────────────────────────────
// Run through the real pricing engine rather than hardcoded, so the published
// sample can never drift from what the tool actually returns. Rates are
// deliberately not rendered here — see lib/estimator-rates.ts.

const SAMPLE = priceFromHours(
  [
    { phase: "Discovery & Planning",  hours: 12, tier: "standard"   },
    { phase: "UI/UX Design",          hours: 24, tier: "standard"   },
    { phase: "Core Development",      hours: 90, tier: "standard"   },
    { phase: "Integrations & APIs",   hours: 30, tier: "specialist" },
    { phase: "Testing & QA",          hours: 24, tier: "standard"   },
    { phase: "Deployment & Handover", hours: 10, tier: "standard"   },
  ],
  "high",
);

// ─── Structured data ──────────────────────────────────────────────────────────

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "@id": `${PAGE_URL}#webapp`,
  name: "Free AI Project Cost Estimator",
  url: PAGE_URL,
  description:
    "Free AI-powered software project cost estimator. Describe your project in one step and get an instant budget range with a phase-by-phase breakdown, risks, and a recommended tech stack.",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Any",
  browserRequirements: "Requires JavaScript",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  provider: { "@id": "https://kathanpatel.vercel.app/#person" },
  featureList: [
    "AI-scoped working hours with a calculated cost range",
    "Six-phase breakdown with hours, rate, and cost",
    "Full-time and part-time delivery timeline",
    "Hourly and monthly engagement options",
    "Stated scope assumptions you can correct",
    "Project-specific risk analysis",
    "Recommended technology stack",
    "PDF estimate delivered by email",
  ],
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
    { "@type": "ListItem", position: 2, name: "Free Project Cost Estimator", item: PAGE_URL },
  ],
};

export default function EstimatorPage() {
  return (
    <div className="min-h-screen pt-28 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(webAppSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbSchema) }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Hero — static, server-rendered ── */}
        <div className="mb-6 text-center">
          <span className="inline-flex items-center gap-1.5 text-xs bg-blue-500/10 text-blue-400 border border-blue-500/20 px-3 py-1 rounded-full mb-4 font-mono tracking-wide">
            ✦ FREE AI-POWERED
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold mt-3 mb-4">
            Free AI Project Cost Estimator
          </h1>
          <p className="text-muted-foreground text-lg leading-relaxed mb-4 max-w-3xl mx-auto">
            Describe your project in one step and get an instant,
            AI-generated budget range — with a phase-by-phase cost breakdown,
            project risks, and a recommended tech stack. Free, no sign-up.
          </p>
          <p className="text-muted-foreground text-sm leading-relaxed mb-4 max-w-3xl mx-auto">
            This free software development cost calculator is tuned for .NET,
            Blazor Server, ASP.NET Core, WPF, and modern web projects — including
            AI integrations. Estimates are based on real solo-contractor rates,
            so the numbers reflect what a project actually costs to build.
          </p>
        </div>

        {/* ── Interactive tool — client-side ── */}
        <EstimatorClient />

        {/* ── How it works ── */}
        <section className="mt-20 max-w-3xl mx-auto">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-center mb-8">
            How the Cost Estimator Works
          </h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              {
                step: "1",
                title: "Describe your project",
                desc: "Write everything in one go — what you're building, key features, timeline, plus an optional tech stack and budget. Plain English is fine; the AI works out the rest.",
              },
              {
                step: "2",
                title: "AI scopes the hours",
                desc: "The AI estimates working hours per phase against calibration anchors from real projects. It never picks a price — the cost is calculated from a fixed rate card afterwards, so the number is grounded, not guessed.",
              },
              {
                step: "3",
                title: "Get the full breakdown",
                desc: "See your cost range, hours, delivery timeline, phase-by-phase breakdown, assumptions, risks, and recommended stack on screen — and receive the same estimate as a PDF by email.",
              },
            ].map(({ step, title, desc }) => (
              <div key={step} className="glass-card rounded-2xl p-6">
                <div className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center font-mono text-sm font-bold mb-4">
                  {step}
                </div>
                <h3 className="font-display text-base font-semibold text-foreground mb-2">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Methodology ── */}
        <section className="mt-20 max-w-3xl mx-auto">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-center mb-4">
            How the Estimate Is Calculated
          </h2>
          <p className="text-muted-foreground text-sm leading-relaxed text-center mb-8 max-w-2xl mx-auto">
            Unlike generic calculators that multiply a single hourly rate by a
            guess, every estimate here follows the same methodology I use to
            quote real client projects.
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="glass-card rounded-2xl p-6">
              <h3 className="font-display text-base font-semibold text-foreground mb-3">
                Hours first, never a guessed price
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                The AI estimates one thing: the working hours each phase needs,
                calibrated against real projects with known hour counts. It never
                picks a price and never does the arithmetic — every figure is
                calculated from my actual rate card afterwards.
              </p>
              <p className="text-xs text-muted-foreground/70 leading-relaxed mt-3 pt-3 border-t border-border/60">
                That is the difference between an estimate and a plausible-looking
                number: a language model guessing hours <em>and</em> rates compounds
                two errors into one total. Your estimate shows the exact rate applied
                to each phase.
              </p>
            </div>
            <div className="glass-card rounded-2xl p-6">
              <h3 className="font-display text-base font-semibold text-foreground mb-3">
                Six delivery phases
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Every project is split into Discovery &amp; Planning, UI/UX
                Design, Core Development, Integrations &amp; APIs, Testing &amp;
                QA, and Deployment &amp; Handover. Each phase gets its own hours
                and rate, and the phase cost is exactly hours × rate — so you can
                see where the money goes.
              </p>
            </div>
            <div className="glass-card rounded-2xl p-6">
              <h3 className="font-display text-base font-semibold text-foreground mb-3">
                A vague brief gets questions, not a number
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                If your description could describe a two-week build or a six-month
                one, the estimator says so and asks the five questions that would
                actually narrow it — instead of quietly assuming a bigger project
                and returning an inflated total.
              </p>
            </div>
            <div className="glass-card rounded-2xl p-6">
              <h3 className="font-display text-base font-semibold text-foreground mb-3">
                A range that reflects what you told me
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                The low end is the exact sum of all phase costs. The high end adds
                a contingency for scope creep and revisions — 15% on a detailed
                brief, 25% on a thinner one. Add detail and the range tightens,
                because it should. Phases that don&apos;t apply are zeroed out
                rather than padded.
              </p>
            </div>
            <div className="glass-card rounded-2xl p-6 sm:col-span-2">
              <h3 className="font-display text-base font-semibold text-foreground mb-3">
                Hours, timeline, and two ways to engage
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Because everything is derived from hours, you also get a calendar
                timeline — how long the build takes at full-time versus part-time
                pace. Longer projects come with a monthly engagement option
                alongside the hourly figure, priced at a lower effective rate in
                exchange for committed capacity. Both appear in your estimate and
                in the PDF.
              </p>
            </div>
          </div>
        </section>

        {/* ── Sample estimate ── */}
        <section className="mt-20 max-w-3xl mx-auto">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-center mb-4">
            Sample Estimate: Blazor Booking Web App
          </h2>
          <p className="text-muted-foreground text-sm leading-relaxed text-center mb-8 max-w-2xl mx-auto">
            A typical output for a Blazor Server appointment-booking app with
            authentication, Stripe payments, and automated email reminders.
          </p>
          <div className="glass-card rounded-2xl p-6 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-muted-foreground border-b border-border">
                  <th className="py-2.5 pr-4 font-medium">Phase</th>
                  <th className="py-2.5 pr-4 font-medium text-right">Hours</th>
                  <th className="py-2.5 font-medium text-right">Cost</th>
                </tr>
              </thead>
              <tbody>
                {SAMPLE.breakdown.map((row) => (
                  <tr key={row.phase} className="border-b border-border/50">
                    <td className="py-2.5 pr-4 text-foreground">{row.phase}</td>
                    <td className="py-2.5 pr-4 text-right text-muted-foreground tabular-nums">{row.hours}</td>
                    <td className="py-2.5 text-right text-foreground tabular-nums">{fmtUSD(row.cost)}</td>
                  </tr>
                ))}
                <tr>
                  <td className="py-3 pr-4 font-semibold text-foreground">
                    Estimated range
                    <span className="block text-xs font-normal text-muted-foreground mt-0.5">
                      incl. {Math.round(SAMPLE.buffer_pct * 100)}% contingency
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-right font-semibold text-foreground tabular-nums whitespace-nowrap">
                    {fmtRange(SAMPLE.hours.low, SAMPLE.hours.high)}
                  </td>
                  <td className="py-3 text-right font-semibold text-blue-400 tabular-nums whitespace-nowrap">
                    {fmtUSD(SAMPLE.hourly.low)} – {fmtUSD(SAMPLE.hourly.high)}
                  </td>
                </tr>
              </tbody>
            </table>
            <p className="text-xs text-muted-foreground/70 mt-4 pt-4 border-t border-border/60">
              Indicative timeline: {fmtRange(SAMPLE.timeline.low.full_time_weeks, SAMPLE.timeline.high.full_time_weeks)} weeks
              full-time, or {fmtRange(SAMPLE.timeline.low.part_time_weeks, SAMPLE.timeline.high.part_time_weeks)} weeks part-time.
              Your own estimate shows the rate applied to each phase.
            </p>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="mt-20 max-w-3xl mx-auto">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-center mb-8">
            Software Project Cost FAQ
          </h2>
          <div className="flex flex-col gap-4">
            {FAQS.map(({ q, a }) => (
              <div key={q} className="glass-card rounded-2xl p-6">
                <h3 className="font-display text-base font-semibold text-foreground mb-2">{q}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-muted-foreground mt-8">
            Ready for a precise quote instead of an estimate?{" "}
            <Link href="/hire" className="text-blue-400 hover:text-blue-300 underline underline-offset-2">
              See how to hire me
            </Link>{" "}
            or{" "}
            <Link href="/contact" className="text-blue-400 hover:text-blue-300 underline underline-offset-2">
              book a call
            </Link>.
          </p>
        </section>

      </div>
    </div>
  );
}
