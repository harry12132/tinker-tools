import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://tinker.tools",
  ),
  title: {
    default: "Tinker Tools — small tools that do one job well",
    template: "%s | Tinker Tools",
  },
  description: "Fast, focused calculators and utilities for everyday tasks.",
  verification: {
    google: "23I3yt--Nk5e_41E2NOgE3Q4y2uRB1BjydxwtE8oVR0",
  },
  openGraph: {
    siteName: "Tinker Tools",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-NZ">
      <body>{children}</body>
    </html>
  );
}
