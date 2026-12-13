import type { Metadata } from "next";
import "./globals.css";
import { SmoothScroll } from "../components/smooth-scroll";
import { siteUrl } from "../data/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  openGraph: { siteName: "GrindUp Digital", type: "website", locale: "en_LK" },
  twitter: { card: "summary_large_image" },
  title: {
    default: "GrindUp Digital | Creative Digital Agency in Sri Lanka",
    template: "%s | GrindUp Digital",
  },
  description:
    "Creative digital agency in Sri Lanka: social media content, video, branding, websites, automation and custom business systems.",
  other: {
    "business-profile-verification": "xin6f7hyOF0_sAaiwgnIHwpoHuUcNp8GhbXbqxzlMR0",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="bg-background text-foreground antialiased">
        <div className="noise-overlay" aria-hidden="true" />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
