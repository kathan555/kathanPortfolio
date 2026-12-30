import type { Metadata } from "next";
import { Playfair_Display, Lato, JetBrains_Mono } from "next/font/google";
import { GoogleAnalytics } from '@next/third-parties/google'
import "./globals.css";
import { ThemeProvider }      from "@/components/ThemeProvider";
import { ScrollRestorer }       from "@/components/ScrollRestorer";
import { NavigationProgress }   from "@/components/NavigationProgress";
import { WhatsAppButton }        from "@/components/WhatsAppButton";
import { PointerSpotlight }      from "@/components/PointerSpotlight";
import { Navbar }             from "@/components/Navbar";
import { Footer }             from "@/components/Footer";
import { Toaster }            from "react-hot-toast";
import { jsonLd }             from "@/lib/utils";

/* Every face listed here is preloaded on every page, so list only what's used.
   Playfair is a variable font — one file covers 400–900 — and nothing sets it
   in italic. Lato is static, one file per weight × style: 300 (no font-light)
   and 900 (every font-black is on font-display) were never used, and its few
   italic spots (blog captions/quotes, one legal-tech note) take the browser's
   synthesized slant. This cut the homepage from 11 font files to 4. */
const playfair      = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", weight: ["400","500","600","700","800","900"], style: ["normal"] });
const lato          = Lato({ subsets: ["latin"], variable: "--font-lato", weight: ["400","700"], style: ["normal"] });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono", weight: ["400","500"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://kathanpatel.vercel.app"),
  /* No `alternates.canonical` here on purpose. Metadata is inherited, so a
     canonical of "/" at the root was stamped onto every page that didn't set
     its own — /github was live telling Google it was a duplicate of the
     homepage. Each page declares its own canonical instead (home: app/page.tsx). */
  title: {
    /* Google cuts titles at ~60 characters. The old 80-char default was
       truncated to "Blazor ..." on every name search, so the stack list is
       gone and the searched-for phrase sits whole inside the visible part. */
    default:  "Kathan N. Patel — Freelance AI & .NET Developer (8+ Years)",
    template: "%s | Kathan N. Patel",
  },
  description:
    "Freelance AI & .NET developer with 8+ years of experience. I add AI to production .NET apps — Gemini, Azure OpenAI, RAG — and build Blazor, WPF and ASP.NET Core software. Remote, available now.",
  verification: {
    google: "vJ2WYAxQQtEna5rl9S17hYQDcx9oIRFc7S9hrMqKHLQ",
  },  
  keywords: [
    "freelance .NET developer", "hire .NET developer", "contract .NET developer",
    "freelance Blazor developer", "hire Blazor developer",
    "freelance ASP.NET Core developer", "freelance WPF developer",
    "C# developer for hire", ".NET consultant", "Blazor contractor",
    "ASP.NET Core freelancer", "WPF developer contract",
    "Kathan Patel", "Kathan N. Patel",
    "freelance developer India", "remote .NET developer", ".NET developer Ahmedabad",
    ".NET developer USA", ".NET developer UK", ".NET developer Europe", ".NET developer UAE",
    "C# contractor USA", "Blazor developer UK", "ASP.NET Core developer Europe", "hire .NET developer Dubai",
    /* AI positioning. The whole "How I Build" section, the live assistant and
       the cost estimator were invisible here — every term below was missing. */
    "freelance AI developer", "hire AI developer", "AI integration developer",
    "AI developer for hire", "add AI to .NET application", "AI integration consultant",
    "AI .NET developer", "LLM integration developer", "RAG developer",
    "Gemini API developer", "Azure OpenAI developer", "Semantic Kernel developer",
    "AI-assisted development", "AI chatbot integration .NET",
  ],
  authors: [{ name: "Kathan N. Patel", url: "https://kathanpatel.vercel.app" }],
  creator: "Kathan N. Patel",
  openGraph: {
    type:        "website",
    locale:      "en_US",
    url:         "https://kathanpatel.vercel.app",
    title:       "Kathan N. Patel — Freelance AI & .NET Developer (8+ Years)",
    description: "Freelance AI & .NET developer, 8+ years. AI integration for production .NET apps, plus Blazor, WPF and ASP.NET Core. Remote-friendly.",
    siteName:    "Kathan N. Patel",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Kathan N. Patel — Freelance AI & .NET Developer" }],
  },
  twitter: {
    card:        "summary_large_image",
    title:       "Kathan N. Patel — Freelance AI & .NET Developer",
    description: "Available for AI integration and .NET contract work. Gemini · Blazor · WPF · ASP.NET Core · C#. Remote-friendly.",
    images:      ["/og-image.png"],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large" } },
  manifest: "/site.webmanifest",
  icons: {
    /* Every URL here must exist in public/ — /icon-32x32.png never did and
       served a 404 page to every browser and crawler that asked for it. */
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-192x192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${playfair.variable} ${lato.variable} ${jetbrainsMono.variable} bg-background text-foreground min-h-screen font-body`}>

        {/* ── Schema Markup — Person + ProfessionalService + WebSite ── */}
        <script
          id="schema-person"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLd({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Person",
                  "@id": "https://kathanpatel.vercel.app/#person",
                  "name": "Kathan N. Patel",
                  "alternateName": "Kathan Patel",
                  "jobTitle": "Freelance AI & .NET Technical Lead",
                  "description": "Freelance AI & .NET Technical Lead with 8+ years of experience. Integrates AI into production .NET applications (Google Gemini, Azure OpenAI, Semantic Kernel, RAG pipelines) and builds Blazor web apps, WPF desktop software, and ASP.NET Core APIs. Remote-friendly. Available for contract and freelance work globally.",
                  "url": "https://kathanpatel.vercel.app",
                  "email": "patel.kathan555@gmail.com",
                  "telephone": "+917600410895",
                  /* A real headshot, not the OG banner — this is the image Google
                     can attach to the person entity on name searches. */
                  "image": "https://kathanpatel.vercel.app/SelfImage.jpg",
                  "address": {
                    "@type": "PostalAddress",
                    "addressLocality": "Ahmedabad",
                    "addressRegion": "Gujarat",
                    "addressCountry": "IN"
                  },
                  "knowsAbout": [
                    "ASP.NET Core", "Blazor Server", "Blazor WebAssembly",
                    "WPF", "C#", ".NET", "MS-SQL", "Entity Framework",
                    "Semantic Kernel", "Azure OpenAI", "Google Gemini API",
                    "AI Integration", "Large Language Models", "RAG Pipelines",
                    "AI-Assisted Development", "REST API Development",
                    "Software Architecture", "Technical Leadership"
                  ],
                  "hasOccupation": {
                    "@type": "Occupation",
                    "name": "Freelance AI & .NET Software Developer",
                    "occupationLocation": {
                      "@type": "Country",
                      "name": "Remote / Worldwide"
                    },
                    "experienceRequirements": {
                      "@type": "OccupationalExperienceRequirements",
                      "monthsOfExperience": 96
                    },
                    "skills": "AI integration, .NET, Blazor, WPF, ASP.NET Core, C#, software architecture"
                  },
                  "sameAs": [
                    "https://github.com/kathan555",
                    "https://www.linkedin.com/in/kathanpatel-dev/"
                  ]
                },
                {
                  "@type": "ProfessionalService",
                  "@id": "https://kathanpatel.vercel.app/#service",
                  "name": "Kathan Patel — Freelance AI & .NET Development",
                  "description": "Custom .NET software development services — Blazor web apps, WPF desktop tools, ASP.NET Core APIs, AI integrations, and legacy .NET migrations. Remote-friendly, available worldwide.",
                  "url": "https://kathanpatel.vercel.app/hire",
                  "provider": { "@id": "https://kathanpatel.vercel.app/#person" },
                  "areaServed": [
                    "US",
                    "GB",
                    "AU",
                    "DE",
                    "FR",
                    "NL",
                    "SE",
                    "NO",
                    "DK",
                    "CH",
                    "IE",
                    "ES",
                    "IT",
                    "PL",
                    "AE",
                    "SA",
                    "IN",
                    "Worldwide"
                  ],
                  "availableLanguage": ["English"],
                  "serviceType": [
                    "Blazor Web Application Development",
                    "WPF Desktop Application Development",
                    "ASP.NET Core API Development",
                    "AI Integration (Gemini, Azure OpenAI, Semantic Kernel, RAG)",
                    ".NET Legacy Migration",
                    "Technical Lead / Fractional CTO"
                  ],
                  "currenciesAccepted": "USD, GBP, AED",
                  "paymentAccepted": "Bank Transfer, PayPal, Wise"
                },
                {
                  "@type": "WebSite",
                  "@id": "https://kathanpatel.vercel.app/#website",
                  "name": "Kathan N. Patel — Freelance AI & .NET Developer",
                  "url": "https://kathanpatel.vercel.app",
                  "author": { "@id": "https://kathanpatel.vercel.app/#person" },
                  /* No SearchAction: /blog has no ?q= search to point it at, and
                     Google retired the sitelinks search box it fed in 2024. */
                  "description": "Portfolio and hiring page for Kathan N. Patel, freelance AI & .NET Technical Lead with 8+ years of experience."
                },
                {
                  /* Publisher entity for blog Article markup. Google's Article
                     rich-result guidance wants a publisher that is an
                     Organization with a logo ImageObject — a Person publisher
                     is valid schema but not eligible. `founder` ties it back to
                     the same real person the Person node describes. */
                  "@type": "Organization",
                  "@id": "https://kathanpatel.vercel.app/#organization",
                  "name": "Kathan N. Patel",
                  "url": "https://kathanpatel.vercel.app",
                  "logo": {
                    "@type": "ImageObject",
                    "url": "https://kathanpatel.vercel.app/icon-512x512.png",
                    "width": 512,
                    "height": 512
                  },
                  "founder": { "@id": "https://kathanpatel.vercel.app/#person" },
                  "sameAs": [
                    "https://github.com/kathan555",
                    "https://www.linkedin.com/in/kathanpatel-dev/"
                  ]
                }
              ]
            })
          }}
        />

        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange={false}>

          {/* ── Instant navigation progress bar — above all layers ── */}
          <NavigationProgress />

          {/* ── Scroll-to-top on every route change / refresh ── */}
          <ScrollRestorer />

          {/* ── WhatsApp floating button ── */}
          <WhatsAppButton />

          {/* ── Cursor-tracking glow for .fx-spotlight / .project-card ── */}
          <PointerSpotlight />

          <div className="relative min-h-screen">
            {/* Blueprint grid framing the top of every page. z-index -1 keeps
                it under all in-flow content; it fades out by ~70% height. */}
            <div aria-hidden className="fx-ambient-grid absolute inset-x-0 top-0 h-[min(100svh,960px)] -z-10" />
            <Navbar />
            <main>{children}</main>
            <Footer />
          </div>

          <Toaster
            position="bottom-right"
            containerStyle={{ zIndex: 9999 }}
            toastOptions={{
              style: {
                background:  "hsl(0, 0%, 100%)",
                color:       "hsl(0, 0%, 0%)",
                border:      "1px solid hsl(0, 0%, 88%)",
                fontFamily:  "var(--font-lato)",
              },
              success: { iconTheme: { primary: "#16A34A", secondary: "#FFFFFF" } },
              error:   { iconTheme: { primary: "#DC2626", secondary: "#FFFFFF" } },
            }}
          />
        </ThemeProvider>
      </body>

      <GoogleAnalytics gaId="G-0QF4XVTJEM" />
    </html>
  );
}
