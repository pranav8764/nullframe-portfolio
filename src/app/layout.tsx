import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import "./valley.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter"
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono"
});

export const viewport: Viewport = {
  themeColor: "#f8f6f0"
};

const title = "Pranav Singh Rajoria — Backend & Applied AI Engineer";
const description =
  "Pranav Singh Rajoria builds backend systems and applied AI. Explore eight projects and work at CareerSchools, SmileCloud, and HireFT in an interactive miniature city.";

export const metadata: Metadata = {
  metadataBase: new URL("https://pranavsinghrajoria.vercel.app"),
  title,
  description,
  keywords: [
    "Pranav Singh Rajoria",
    "backend engineer",
    "software engineer",
    "Spring Boot",
    "Go",
    "Next.js",
    "WebSockets",
    "AI workflows",
    "security",
    "portfolio"
  ],
  authors: [{ name: "Pranav Singh Rajoria" }],
  creator: "Pranav Singh Rajoria",
  applicationName: "Pranav’s Valley",
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_US",
    siteName: "Pranav’s Valley"
  },
  twitter: {
    card: "summary_large_image",
    title,
    description
  },
  alternates: {
    canonical: "/"
  }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Pranav Singh Rajoria",
  url: "https://pranavsinghrajoria.vercel.app",
  jobTitle: "Backend & Applied AI Engineer",
  sameAs: [
    "https://github.com/pranav8764",
    "https://www.linkedin.com/in/pranav-singh-rajoria-05a407314/",
    "https://leetcode.com/u/pranav8764/"
  ]
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          type="application/ld+json"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
