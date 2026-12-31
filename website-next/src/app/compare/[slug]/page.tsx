import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ComparePageView from "../../../components/ComparePageView";
import { COMPARE_PAGES, getComparePage } from "../../../data/compare-pages";

const SITE_URL = "https://versatilesparks.qzz.io";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
    return COMPARE_PAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const page = getComparePage(slug);
    if (!page) return {};
    const url = SITE_URL + "/compare/" + page.slug + "/";
    return {
        title: page.metaTitle,
        description: page.description,
        alternates: { canonical: url },
        openGraph: { type: "article", url, title: page.metaTitle, description: page.description, siteName: "Versatile Sparks" },
        twitter: { card: "summary", title: page.metaTitle, description: page.description },
    };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const page = getComparePage(slug);
    if (!page) notFound();
    return <ComparePageView page={page} />;
}
