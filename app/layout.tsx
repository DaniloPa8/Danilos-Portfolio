import "./globals.css";

import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

export const metadata: Metadata = {
  title: "Danilo Pavićević",
  description:
    "Full-Stack Developer building complete application ecosystems — from GraphQL APIs and Next.js frontends to mobile apps and shared component libraries.",
  openGraph: {
    title: "Danilo Pavićević",
    description:
      "Full-Stack Developer specialised in enterprise-scale internal tools and public-facing platforms.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
