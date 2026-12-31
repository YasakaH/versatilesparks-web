import type { Metadata } from "next";
import LegalLayout from "../../components/LegalLayout";
import HealthCheckClient from "../../components/HealthCheckClient";

const url = "https://versatilesparks.qzz.io/health-check/";
const title = "Scraper Health Check: Which Failure Modes Is Your Setup Exposed To?";
const description =
    "Answer 7 questions about your scraper setup (library, headless mode, proxies, blocks, sessions, concurrency, monitoring) and see which of 9 common failure modes it is exposed to. Free, no sign-up.";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
        type: "website",
        url,
        title,
        description,
        siteName: "Versatile Sparks",
    },
    twitter: {
        card: "summary",
        title,
        description,
    },
};

const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Scraper Health Check",
    url,
    description,
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Any",
    about: { "@type": "Thing", name: "Python browser automation and web scraping reliability" },
    provider: { "@type": "Organization", name: "Versatile Sparks", url: "https://versatilesparks.qzz.io" },
    isAccessibleForFree: true,
};

export default function Page() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            <LegalLayout
                title="Scraper Health Check"
                eyebrow="Free check"
                description="7 questions about your scraper setup. See which of 9 common failure modes it is exposed to, and where each one is covered in the nodriver books."
            >
                <HealthCheckClient />
            </LegalLayout>
        </>
    );
}
