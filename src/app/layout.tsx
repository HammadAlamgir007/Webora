import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { WeboraShell } from "@/components/WeboraShell";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "https://webora.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Webora — A curated index of the useful internet",
    template: "%s · Webora",
  },
  description:
    "Webora is a hand-checked index of useful websites, apps, and tools. Search by task, compare options, and find software that respects your time and privacy.",
  applicationName: "Webora",
  keywords: [
    "curated website directory",
    "best websites",
    "useful tools",
    "software directory",
    "privacy friendly apps",
    "developer tools",
    "AI tools",
    "productivity apps",
  ],
  authors: [{ name: "Webora Editorial" }],
  creator: "Webora",
  publisher: "Webora",
  category: "technology",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: "Webora",
    locale: "en_US",
    url: "/",
    title: "Webora — A curated index of the useful internet",
    description:
      "Find trusted websites, apps, and tools without the noise. Hand-checked, clearly described, and easy to compare.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Webora — a curated index of the useful internet",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Webora — A curated index of the useful internet",
    description:
      "Find trusted websites, apps, and tools without the noise. Hand-checked, clearly described, and easy to compare.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: "Webora",
        description:
          "A curated index of useful websites, apps, and tools, checked by hand.",
        inLanguage: "en",
        publisher: { "@id": `${siteUrl}/#organization` },
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${siteUrl}/search?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: "Webora",
        url: siteUrl,
        description:
          "An independent editorial index of useful, privacy-respecting software.",
        sameAs: [],
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#141416] selection:bg-[#dcebff] selection:text-[#001b3f]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <WeboraShell>{children}</WeboraShell>
      </body>
    </html>
  );
}
