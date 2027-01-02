import type { MetadataRoute } from "next";
import db from "../db/knowledge-base.json";
import { COMPARE_PAGES } from "../data/compare-pages";

const SITE_URL = "https://versatilesparks.qzz.io";

// Required for `output: export` static builds.
export const dynamic = "force-static";

function sitemapEntries(): MetadataRoute.Sitemap {
    const now = new Date();

    const conceptEntries = db.concepts.map((c) => ({
        url: `${SITE_URL}/concepts/${c.slug || c.id}`,
        lastModified: c.last_reviewed ? new Date(c.last_reviewed) : now,
        changeFrequency: "monthly" as const,
        priority: 0.8,
    }));

    const recipeEntries = db.recipes.map((r) => ({
        url: `${SITE_URL}/recipes/${r.slug}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.6,
    }));

    const bookEntries = db.books.map((b) => ({
        url: `${SITE_URL}/books/${b.id}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.7,
    }));

    const articleEntries = (db.articles || []).map((a) => ({
        url: `${SITE_URL}/blog/${a.slug || a.id}`,
        lastModified: a.date ? new Date(a.date) : now,
        changeFrequency: "monthly" as const,
        priority: 0.7,
    }));

    const problemEntries = (db.problems || []).map((p) => ({
        url: `${SITE_URL}/problems/${p.slug || p.id}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.6,
    }));

    return [
        { url: SITE_URL, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
        ...bookEntries,
        ...conceptEntries,
        ...recipeEntries,
        { url: `${SITE_URL}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
        ...articleEntries,
        { url: `${SITE_URL}/quiz`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 },
        { url: `${SITE_URL}/health-check`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 },
        { url: `${SITE_URL}/compare`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 },
        ...COMPARE_PAGES.map((p) => ({ url: `${SITE_URL}/compare/${p.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 })),
        { url: `${SITE_URL}/problems`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.6 },
        ...problemEntries,
        // Static legal / info pages (managed by scripts/generate_legal_pages.py)
        { url: `${SITE_URL}/benchmark`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
        { url: `${SITE_URL}/about`, lastModified: now, changeFrequency: "yearly", priority: 0.5 },
        { url: `${SITE_URL}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
        { url: `${SITE_URL}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
        { url: `${SITE_URL}/errata`, lastModified: now, changeFrequency: "monthly", priority: 0.4 },
        { url: `${SITE_URL}/changelog`, lastModified: now, changeFrequency: "monthly", priority: 0.4 },
        { url: `${SITE_URL}/interview`, lastModified: now, changeFrequency: "monthly", priority: 0.4 },
        { url: `${SITE_URL}/stories`, lastModified: now, changeFrequency: "monthly", priority: 0.4 },
        { url: `${SITE_URL}/callback`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    ];
}
export default function sitemap(): MetadataRoute.Sitemap {
    // Match the final URLs served with trailingSlash enabled.
    return sitemapEntries().map((entry) => ({
        ...entry,
        url: entry.url.endsWith("/") ? entry.url : entry.url + "/",
    }));
}
