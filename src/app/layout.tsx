import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import InlineScript from "@/components/InlineScript";
import ChatWidget from "@/components/chat/ChatWidget";
import PointerGlow from "@/components/PointerGlow";
import { themeScript } from "@/lib/theme";
import { publicFileExists } from "@/lib/files";
import { profile } from "@/data/profile";
import { siteDescription, siteTitle, siteUrl } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

// Page title, description, and link-preview tags.
// The preview image comes from opengraph-image.tsx and twitter-image.tsx, the favicon from icon.svg.
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  authors: [{ name: profile.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: profile.name,
    title: siteTitle,
    description: siteDescription,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${inter.variable} h-full antialiased`}
    >
      <head>
        <InlineScript html={themeScript} />
      </head>
      <body className="flex min-h-full flex-col font-sans">
        {/* #page is made inactive while the full-screen chat is open on phones */}
        <div id="page" className="flex flex-1 flex-col">
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
          >
            Skip to content
          </a>
          <Navbar showResume={publicFileExists(profile.resumeUrl)} />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
        <ChatWidget />
        <PointerGlow />
      </body>
    </html>
  );
}
