import type { Metadata } from "next";
import { notFound } from "next/navigation";
import db from "../../../db/knowledge-base.json";
import ConceptPageClient from "../../../components/ConceptPageClient";

const SITE_URL = "https://versatilesparks.pages.dev";

interface PageProps {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    return db.concepts.map((c) => ({ slug: c.slug || c.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params;
    const concept = db.concepts.find((c) => (c.slug || c.id) === slug);
    if (!concept) return { title: "Concept Not Found" };

    const url = `${SITE_URL}/concepts/${slug}`;
    const title = `${concept.title} — Browser Engineering Concept`;
    const description = concept.summary;

    return {
        title,
        description,
        alternates: { canonical: url },
        openGraph: {
            type: "article",
            url,
            title,
            description,
            siteName: "Versatile Sparks",
            publishedTime: concept.last_reviewed,
        },
        twitter: {
            card: "summary",
            title,
            description,
        },
        other: {
            "article:section": "Concepts",
            "article:tag": concept.related?.join(", ") || concept.id,
        },
    };
}

export default async function Page({ params }: PageProps) {
    const { slug } = await params;
    const concept = db.concepts.find((c) => (c.slug || c.id) === slug);
    if (!concept) notFound();

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "TechArticle",
        headline: concept.title,
        description: concept.summary,
        url: `${SITE_URL}/concepts/${slug}`,
        dateModified: concept.last_reviewed,
        author: { "@type": "Organization", name: "Versatile Sparks" },
        publisher: { "@type": "Organization", name: "Versatile Sparks" },
        about: (concept.related || []).map((id: string) => {
            const r = db.concepts.find((c) => c.id === id);
            return r ? { "@type": "TechArticle", name: r.title } : null;
        }).filter(Boolean),
        keywords: [concept.id, ...(concept.related || [])].join(", "),
    };


    // Invisible FAQPage structured data matching the "Common Proxy Questions" section.
    const faqLd = slug === "proxies" ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
            {
                "@type": "Question",
                name: "Why does `--proxy-server=http://user:pass@host:port` fail in Chrome and nodriver?",
                acceptedAnswer: {
                    "@type": "Answer",
                    text: "In Chrome 157, the page fails with `ERR_NO_SUPPORTED_PROXIES`, because Chrome rejects a `--proxy-server` value that contains credentials. Older Chrome versions ignored the username and password, connected to the proxy, and then showed a login dialog. Use `browser.create_context()` as shown above, or launch Chrome with `--proxy-server=http://host:port` and answer the proxy's authentication challenge through the Chrome DevTools Protocol, using the Fetch domain's `authRequired` event. Why authenticated proxies fail in Chrome and nodriver (https://dev.to/fromyasaka/why-proxy-serverhttpuserpasshostport-fails-in-chrome-and-nodriver-and-what-actually-works-28nf) shows both approaches.",
                },
            },
            {
                "@type": "Question",
                name: "How do I avoid IP, WebRTC, and timezone leaks when using a proxy?",
                acceptedAnswer: {
                    "@type": "Answer",
                    text: "A proxy only changes where the browser's normal traffic comes from. WebRTC can still send traffic that reveals your real IP, so check it, or limit WebRTC to proxied routes. Sites can also compare the proxy IP's location with the browser's timezone, language, and locale, so those should match the proxy's region. After setup, load an IP-check page through the browser and confirm it shows the proxy IP and not yours.",
                },
            },
            {
                "@type": "Question",
                name: "When should I use sticky proxies instead of rotating proxies?",
                acceptedAnswer: {
                    "@type": "Answer",
                    text: "Use a sticky session when one visit spans several requests that must come from the same IP, such as logging in, paging through results, or keeping items in a cart. Use rotation when each request is independent, such as collecting many public pages, so no single IP sends too many requests. Keep the browser profile, cookies, and proxy session together: a login cookie that suddenly arrives from a different IP is a common reason sessions get challenged.",
                },
            },
            {
                "@type": "Question",
                name: "Where can I find full production implementations?",
                acceptedAnswer: {
                    "@type": "Answer",
                    text: "The Browser Automation Playbook (/books/playbook/) covers proxies and IP rotation in 9 of its 58 production recipes, including multi-account isolation and stealth configuration. If you're still learning nodriver basics, start with the Python Browser Automation Cookbook (/books/cookbook/).",
                },
            },
        ],
    } : null;

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            {faqLd && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
                />
            )}
            <ConceptPageClient conceptId={concept.id} />
        </>
    );
}