"use client";

import Link from "next/link";
import { sendGAEvent } from "@next/third-parties/google";
import type { ReactNode } from "react";

/* ── Call-to-action link that reports its click to Google Analytics ──
   GA's automatic tracking records pageviews and outbound clicks only, so
   without this a CTA pointing inside the site is invisible: there is no way
   to tell whether a post sends anyone to /ai-integration or /hire.

   Sends a `cta_click` event with:
     cta_id        which CTA (e.g. "post-end:ai-dev:primary")
     cta_location  where it sits (post_end, post_inline, hire_card, hire_poster)
     link_url      where it points
   GA adds page_location itself, so the post is known without a parameter.
   To slice reports by cta_id / cta_location, register them as event-scoped
   custom dimensions in GA (Admin → Custom definitions). */

type Props = {
  href: string;
  ctaId: string;
  location: string;
  className?: string;
  ariaLabel?: string;
  children: ReactNode;
};

export function TrackedLink({ href, ctaId, location, className, ariaLabel, children }: Props) {
  const onClick = () =>
    sendGAEvent("event", "cta_click", { cta_id: ctaId, cta_location: location, link_url: href });

  if (/^https?:\/\//.test(href)) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        className={className}
        onClick={onClick}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} aria-label={ariaLabel} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}
