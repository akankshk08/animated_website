"use client";

import { Analytics } from "@vercel/analytics/next";

/**
 * Vercel Web Analytics: counts page views without cookies or personal data.
 * Admin pages are never counted. Turn it on in Vercel → your project → Analytics.
 */
export default function SiteAnalytics() {
  return <Analytics beforeSend={(event) => (new URL(event.url).pathname.startsWith("/admin") ? null : event)} />;
}
