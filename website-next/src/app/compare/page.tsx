import type { Metadata } from "next";
import Link from "next/link";
import LegalLayout from "../../components/LegalLayout";
import { COMPARE_PAGES } from "../../data/compare-pages";

const url = "https://versatilesparks.qzz.io/compare/";
const title = "Browser Automation Comparisons: nodriver, Playwright, Selenium and More";
const description =
    "Fair, sourced comparisons of Python browser automation tools for scraping: nodriver vs Playwright stealth, undetected-chromedriver alternatives, Selenium alternatives and puppeteer-extra-stealth equivalents.";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", url, title, description, siteName: "Versatile Sparks" },
};

export default function Page() {
    return (
        <LegalLayout title="Browser automation comparisons" eyebrow="Comparisons" description={description}>
            <ul className="list-disc pl-6 space-y-3">
                {COMPARE_PAGES.map((p) => (
                    <li key={p.slug}>
                        <Link href={"/compare/" + p.slug + "/"} className="text-[#f5f2eb] underline hover:text-[#f2f2f2]">{p.title}</Link>
                        <span>: {p.description}</span>
                    </li>
                ))}
            </ul>
            <p>
                The detection results quoted on these pages come from the{" "}
                <Link href="/benchmark/" className="text-[#f5f2eb] underline hover:text-[#f2f2f2]">weekly scraper detection benchmark</Link>.
                To check your own setup, try the{" "}
                <Link href="/health-check/" className="text-[#f5f2eb] underline hover:text-[#f2f2f2]">Scraper Health Check</Link>.
            </p>
        </LegalLayout>
    );
}
