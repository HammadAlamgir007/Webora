import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { WeboraShell } from "@/components/WeboraShell";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Webora — Discover the internet. Better, quieter, curated.",
  description:
    "Explore verified websites, sovereign developer utilities, AI tools, and curated internet stacks built for focused humans across the global web.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F5F5F7] text-[#1D1D1F] selection:bg-[#d7e2ff] selection:text-[#001b3f]">
        <WeboraShell>{children}</WeboraShell>
      </body>
    </html>
  );
}
