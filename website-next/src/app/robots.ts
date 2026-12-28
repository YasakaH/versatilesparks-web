import type { MetadataRoute } from "next";

const SITE_URL = "https://versatilesparks.pages.dev";

// Required for `output: export` static builds.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            {
                userAgent: "*",
                allow: "/",
                disallow: ["/api/"],
            },
        ],
        sitemap: [`${SITE_URL}/sitemap.xml`, "https://versatilesparks.qzz.io/sitemap.xml"],
        host: SITE_URL,
    };
}