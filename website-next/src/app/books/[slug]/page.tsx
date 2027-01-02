import type { Metadata } from "next";
import { notFound } from "next/navigation";
import db from "../../../db/knowledge-base.json";
import type { Book } from "../../../types/knowledge";
import BookPageClient from "../../../components/BookPageClient";

const bookMetaTitles: Record<string, string> = {
    cookbook: "Python Browser Automation Cookbook — 30 nodriver Recipes (Selenium & Playwright Alternative)",
    playbook: "Browser Automation Playbook — Production Python Web Scraping & nodriver Architecture",
};

const bookMetaDescriptions: Record<string, string> = {
    cookbook: "30 tested Python web scraping and nodriver recipes: shadow DOM, persistent profiles, cookies, and migrating from Selenium or undetected-chromedriver. $29 Gumroad, $9.99 Kindle.",
    playbook: "58 production recipes and 5 case studies for Python browser automation with nodriver: authenticated proxies, browser pools, CDP interception, and recovery. $59 Gumroad, $9.99 Kindle.",
};

const bookFaqs: Record<string, { q: string; a: string }[]> = {
    cookbook: [
        { q: "Who is the Python Browser Automation Cookbook for?", a: "Python developers moving from Selenium, Playwright, or undetected-chromedriver who want working async nodriver recipes for profiles, shadow DOM, cookies, and real Chrome sessions." },
        { q: "Can I try a sample before buying?", a: "Yes. A free 4-page PDF sample on fixing Chrome proxy authentication in nodriver is available on Gumroad." },
        { q: "Where can I buy the Cookbook and what does it cost?", a: "The digital edition is $29 on Gumroad (team license $79), the Kindle edition is $9.99 on Amazon, and the paperback is $24.99." },
    ],
    playbook: [
        { q: "How is the Browser Automation Playbook different from the Cookbook?", a: "The Cookbook covers everyday nodriver scripts (30 recipes, 66 pages). The Playbook covers production architecture (58 recipes and 5 case studies, 395 pages): browser pools, authenticated proxies, CDP network interception, and crash recovery." },
        { q: "Does the Playbook cover authenticated proxies and bot checks?", a: "Yes. Nine recipes cover proxy authentication without IP leaks, per-context proxy isolation, and ethical diagnostic checks for modern Chrome." },
        { q: "What formats and prices are available?", a: "The PDF/EPUB edition is $59 on Gumroad (team license $149) and the Kindle edition is $9.99 on Amazon." },
    ],
};

const SITE_URL = "https://versatilesparks.qzz.io";

interface PageProps {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    return db.books.map((b) => ({ slug: b.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params;
    const book = db.books.find((b) => b.id === slug) as Book | undefined;
    if (!book) return { title: "Book Not Found" };

    const url = `${SITE_URL}/books/${slug}/`;
    const recipeCount = db.recipes.filter((r) => r.book === slug).length;
    const title = bookMetaTitles[slug] || `${book.title} — Book`;
    const description = bookMetaDescriptions[slug] || book.summary || `${book.title} — ${recipeCount} recipes in the browser engineering library.`;

    return {
        title,
        description,
        alternates: { canonical: url },
        openGraph: {
            type: "book",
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
        other: {
            "article:section": "Books",
        },
    };
}

export default async function Page({ params }: PageProps) {
    const { slug } = await params;
    const book = db.books.find((b) => b.id === slug) as Book | undefined;
    if (!book) notFound();

    const recipes = db.recipes.filter((r) => r.book === slug);
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "Book",
        name: book.title,
        description: book.summary,
        url: `${SITE_URL}/books/${slug}`,
        author: { "@type": "Person", name: "Yasaka Hanini" },
        offers: [
            {
                "@type": "Offer",
                price: slug === "cookbook" ? "29.00" : "59.00",
                priceCurrency: "USD",
                availability: "https://schema.org/InStock",
                url: book.gumroad_url,
            },
            {
                "@type": "Offer",
                price: "9.99",
                priceCurrency: "USD",
                availability: "https://schema.org/InStock",
                url: slug === "cookbook" ? "https://www.amazon.com/dp/B0H9VP6VHY" : "https://www.amazon.com/dp/B0H9V39KT4",
            },
        ],
        publisher: { "@type": "Organization", name: "Versatile Sparks" },
        hasPart: recipes.map((r) => ({
            "@type": "TechArticle",
            name: r.title,
            url: `${SITE_URL}/recipes/${r.slug}`,
        })),
        keywords: recipes.flatMap((r) => r.concepts || []).join(", "),
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            {bookFaqs[slug] && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            "@context": "https://schema.org",
                            "@type": "FAQPage",
                            mainEntity: bookFaqs[slug].map((f) => ({
                                "@type": "Question",
                                name: f.q,
                                acceptedAnswer: { "@type": "Answer", text: f.a },
                            })),
                        }),
                    }}
                />
            )}
            <BookPageClient bookId={book.id} />
        </>
    );
}