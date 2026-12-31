import type { Metadata } from "next";
import LegalLayout from "../../components/LegalLayout";
import QuizClient from "../../components/QuizClient";

const url = "https://versatilesparks.qzz.io/quiz/";
const title = "nodriver Skills Check: Free Python Browser Automation Quiz";
const description =
    "Test your nodriver and Python browser automation knowledge with 15 random questions. Score 11/15 or better to download a shareable certificate. Free, no sign-up.";
const ogImage = "https://versatilesparks.qzz.io/assets/quiz/nodriver-skills-check-og.png";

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
        images: [{ url: ogImage, width: 1200, height: 630, alt: "Versatile Sparks: nodriver Skills Check" }],
    },
    twitter: {
        card: "summary_large_image",
        title,
        description,
        images: [ogImage],
    },
};

const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Quiz",
    name: "nodriver Skills Check",
    url,
    description,
    educationalLevel: "beginner to intermediate",
    about: { "@type": "Thing", name: "nodriver Python browser automation" },
    provider: { "@type": "Organization", name: "Versatile Sparks", url: "https://versatilesparks.qzz.io" },
    isAccessibleForFree: true,
};

export default function Page() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            <LegalLayout
                title="nodriver Skills Check"
                eyebrow="Free quiz"
                description="15 questions on nodriver and Python browser automation. Score 11/15 or better to get a certificate you can share on LinkedIn or X."
            >
                <QuizClient />
            </LegalLayout>
        </>
    );
}
