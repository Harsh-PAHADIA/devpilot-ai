import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DevPilot AI | Premium AI SaaS Platform",
  description: "Enterprise AI engineering platform dashboard for building, scaling, and managing generative AI applications and workflows.",
  keywords: ["AI", "SaaS", "Dashboard", "LLM", "Engineering", "Generative AI", "DevPilot"],
  authors: [{ name: "DevPilot Team" }],
  openGraph: {
    title: "DevPilot AI",
    description: "Enterprise AI engineering platform dashboard.",
    url: "https://devpilot.ai",
    siteName: "DevPilot AI",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DevPilot AI",
    description: "Enterprise AI engineering platform.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full bg-slate-950 text-slate-100">{children}</body>
    </html>
  );
}
