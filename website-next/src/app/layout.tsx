import type { Metadata } from "next";
import "./globals.css";
import ReturningVisitorBanner from "../components/ReturningVisitorBanner";
import CtaClickTracker from "../components/CtaClickTracker";

const SITE_URL = "https://versatilesparks.qzz.io";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Python Web Scraping & Browser Automation with nodriver — Cookbook & Playbook",
    template: "%s — Versatile Sparks",
  },
  description:
    "Python web scraping and browser automation with nodriver—an ethical alternative to Selenium, Playwright, and undetected-chromedriver. Free proxy sample, 88 tested recipes, and pip install selenium-to-nodriver.",
  applicationName: "Versatile Sparks",
  authors: [{ name: "Versatile Sparks", url: SITE_URL }],
  creator: "Versatile Sparks",
  publisher: "Versatile Sparks",
  keywords: [
    "python web scraping",
    "selenium python",
    "playwright python",
    "undetected chromedriver alternative",
    "nodriver",
    "browser automation",
    "anti-detection",
    "session recovery",
    "Playwright",
    "Selenium",
    "CDP",
    "fingerprints",
    "proxies",
    "observability",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Versatile Sparks",
    title: "Python Web Scraping & Browser Automation with nodriver — Cookbook & Playbook",
    description:
      "Python web scraping and browser automation with nodriver—an ethical alternative to Selenium, Playwright, and undetected-chromedriver. Free proxy sample, 88 tested recipes, and pip install selenium-to-nodriver.",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "Python Web Scraping & Browser Automation with nodriver — Cookbook & Playbook",
    description:
      "Python web scraping and browser automation with nodriver—an ethical alternative to Selenium, Playwright, and undetected-chromedriver. Free proxy sample, 88 tested recipes, and pip install selenium-to-nodriver.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large" },
  },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Versatile Sparks",
  url: SITE_URL,
  description:
    "Publisher of browser engineering knowledge — cookbooks, playbooks, and an interactive knowledge system covering automation, anti-detection, and reliability.",
  knowsAbout: [
    "Browser automation",
    "Anti-detection",
    "Session recovery",
    "Observability",
    "Playwright",
    "Selenium",
    "CDP",
    "Fingerprints",
    "Proxies",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gtmId = "GTM-56WZH62T";

  return (
    <html lang="en" className="h-full antialiased dark">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${gtmId}');`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#090909] text-[#f2f2f2]">
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        {children}
        <ReturningVisitorBanner />
        <CtaClickTracker />
      </body>
    </html>
  );
}