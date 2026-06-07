import type { Metadata } from "next";
import "./globals.css";
import SmoothScrollProvider from "./components/providers/SmoothScrollProvider";
import Navigation from "./components/ui/Navigation";
import CustomCursor from "./components/ui/CustomCursor";

export const metadata: Metadata = {
  title: "Himanshu Gupta — Full Stack Developer",
  description:
    "Full Stack Developer specializing in Next.js, React, TypeScript, Firebase, MongoDB, Shopify, and AI Integrations. Building high-performance web applications and AI-powered products.",
  keywords: [
    "Himanshu Gupta",
    "Full Stack Developer",
    "Next.js",
    "React",
    "TypeScript",
    "AI",
    "Web Development",
    "Shopify",
    "Firebase",
    "MongoDB",
  ],
  authors: [{ name: "Himanshu Gupta" }],
  creator: "Himanshu Gupta",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Himanshu Gupta — Full Stack Developer",
    description:
      "Building high-performance web applications, AI-powered products, e-commerce platforms, and modern digital experiences.",
    siteName: "Himanshu Gupta Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Himanshu Gupta — Full Stack Developer",
    description:
      "Building high-performance web applications, AI-powered products, e-commerce platforms, and modern digital experiences.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full antialiased">
        <SmoothScrollProvider>
          <CustomCursor />
          <Navigation />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
