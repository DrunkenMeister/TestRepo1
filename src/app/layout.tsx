import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Yamunan Lakshminarasimhan — CTO, eGAS Technologies | Brand Strategist | AI Builder",
    template: "%s | Yamunan Lakshminarasimhan",
  },
  description: "CTO at eGAS Technologies building AI-powered eCommerce infrastructure. Former Head of Global Operations at Jentl (200% market share growth). 11+ years at the intersection of brand, business & technology. Author of Dante's Digital Discorsi.",
  keywords: [
    "Yamunan Lakshminarasimhan",
    "eGAS Technologies",
    "CTO",
    "eCommerce",
    "AI agents",
    "brand strategy",
    "Jentl",
    "SKEMA Business School",
    "Dante's Digital Discorsi",
    "eCommerce infrastructure",
    "multi-marketplace",
  ],
  authors: [{ name: "Yamunan Lakshminarasimhan" }],
  creator: "Yamunan Lakshminarasimhan",
  publisher: "Yamunan Lakshminarasimhan",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://yamunan.dev",
    title: "Yamunan Lakshminarasimhan — CTO, eGAS Technologies",
    description: "Building AI-powered eCommerce infrastructure for SMBs. 11+ years at the intersection of brand, business & technology.",
    siteName: "Yamunan Lakshminarasimhan",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yamunan Lakshminarasimhan — CTO, eGAS Technologies",
    description: "Building AI-powered eCommerce infrastructure for SMBs. 11+ years at the intersection of brand, business & technology.",
    creator: "@yamunan",
  },
  verification: {
    google: "google-site-verification-code",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0a0a0a" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://linkedin.com" />
        <link rel="dns-prefetch" href="https://github.com" />
        <link rel="dns-prefetch" href="https://twitter.com" />
      </head>
      <body className="min-h-full flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]">
        {children}
      </body>
    </html>
  );
}