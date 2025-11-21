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
  title: "Mantis Works — Strategic Experience Design Portfolio",
  description:
    "Mantis Works partners with founders and product leaders to craft high-impact digital experiences that blend strategy, systems thinking, and evocative prototypes.",
  openGraph: {
    title: "Mantis Works — Strategic Experience Design Portfolio",
    description:
      "Strategic design studio translating vision into intuitive product experiences for ambitious teams.",
    url: "https://agentic-d2a5e341.vercel.app",
    siteName: "Mantis Works",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mantis Works — Strategic Experience Design Portfolio",
    description:
      "Strategic design studio translating vision into intuitive product experiences for ambitious teams.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-slate-950 text-slate-100 antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
