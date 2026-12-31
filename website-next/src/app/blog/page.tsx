import type { Metadata } from "next";
import db from "../../db/knowledge-base.json";
import LegalLayout from "../../components/LegalLayout";

const url = "https://versatilesparks.qzz.io/blog/";
const title = "nodriver and Python Browser Automation Blog";
const description = "Articles on nodriver and Python browser automation from Versatile Sparks.";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", url, title, description, siteName: "Versatile Sparks" },
    twitter: { card: "summary", title, description },
};

export default function Page() {
    return (
        <LegalLayout title="Versatile Sparks Blog" eyebrow="Blog" description={description}>
            <ul>
                {db.articles.map((article) => (
                    <li key={article.slug || article.id}>
                        <a href={"/blog/" + (article.slug || article.id) + "/"}>{article.title}</a>
                        {article.description && <p>{article.description}</p>}
                    </li>
                ))}
            </ul>
        </LegalLayout>
    );
}
