import type { Metadata, Viewport } from "next";
import { ThemeProvider } from "next-themes";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { Footer } from "@/components/organisms/Footer";
import { Header } from "@/components/organisms/Header";
import { siteConfig } from "@/config/site";
import { fontVariables } from "@/lib/fonts";
import "@/styles/globals.css";

const title = `${siteConfig.name}, ${siteConfig.jobTitle.toLowerCase()}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: title, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  authors: [{ name: siteConfig.name }],
  openGraph: { type: "website", siteName: siteConfig.name },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0e1015" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <head>
        {/* Scroll animations start hidden, so show everything when JavaScript is off */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="flex min-h-dvh flex-col">
        <ThemeProvider attribute="data-theme" defaultTheme="system" disableTransitionOnChange>
          <MotionProvider>
            <a
              href="#main"
              className="sr-only z-50 rounded-control bg-accent px-4 py-3 text-on-accent focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
            >
              Skip to content
            </a>
            <Header />
            <main id="main" className="grow">
              {children}
            </main>
            <Footer />
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
