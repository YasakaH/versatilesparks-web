import React from "react";
import Link from "next/link";
import type { CompareContent } from "../data/compare-pages";
import CtaClickTracker from "./CtaClickTracker";

const BOOK_URLS = {
    cookbook: "https://haniniverse74.gumroad.com/l/python-browser-automation-cookbook",
    playbook: "https://haniniverse74.gumroad.com/l/browser-automation-playbook",
};

export default function ComparePageView({ page }: { page: CompareContent }) {
    const source = "/compare/" + page.slug + "/";
    const ctaUrl = BOOK_URLS[page.cta.book] + "?utm_source=compare_" + page.slug.replace(/-/g, "_");
    const faqLd = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: page.faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
    };

    return (
        <div className="min-h-screen flex flex-col bg-[#090909] text-[#f2f2f2] font-sans">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
            <CtaClickTracker />
            <header className="border-b border-[#242424] bg-[#0c0c0c] px-6 py-4 flex items-center justify-between select-none">
                <Link
                    href="/"
                    className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#f2f2f2] hover:text-[#f5f2eb]"
                >
                    <span className="w-2.5 h-2.5 rounded-full bg-[#f5f2eb]" />
                    Browser Infrastructure Browser
                </Link>
                <nav className="flex items-center gap-4 text-[11px] font-mono text-[#8a8a8a]">
                    <Link href="/about" className="hover:text-[#f2f2f2]">About</Link>
                    <Link href="/errata" className="hover:text-[#f2f2f2]">Errata</Link>
                    <Link href="/privacy" className="hover:text-[#f2f2f2]">Privacy</Link>
                    <Link href="/terms" className="hover:text-[#f2f2f2]">Terms</Link>
                    <Link
                        href="https://haniniverse74.gumroad.com/l/python-browser-automation-cookbook"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#f2f2f2]"
                    >
                        Library ↗
                    </Link>
                </nav>
            </header>

            <main className="flex-1 max-w-3xl w-full mx-auto px-6 py-12 md:py-16">
                <span className="text-[10px] font-mono uppercase text-[#8a8a8a] tracking-widest">
                    <Link href="/compare/" className="hover:text-[#f2f2f2]">Comparisons</Link>
                </span>
                <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mt-2 text-[#f5f2eb]">
                    {page.title}
                </h1>
                <p className="text-md text-[#8a8a8a] mt-3 leading-relaxed font-light">
                    {page.description}
                </p>

                <div className="prose prose-invert max-w-none mt-8 text-sm md:text-md leading-relaxed text-[#cfcfcf] space-y-4">
                    {page.intro.map((p) => (
                        <p key={p}>{p}</p>
                    ))}

                    <h2 className="text-lg font-bold text-[#f5f2eb] font-mono">Side by side</h2>
                    <div className="overflow-x-auto not-prose">
                        <table className="w-full text-sm text-left border border-[#242424]">
                            <thead className="bg-[#111111] text-[#f5f2eb]">
                                <tr>
                                    <th className="px-3 py-2 border-b border-[#242424] font-mono text-xs uppercase tracking-wider"> </th>
                                    <th className="px-3 py-2 border-b border-[#242424] font-mono text-xs uppercase tracking-wider">{page.columns[0]}</th>
                                    <th className="px-3 py-2 border-b border-[#242424] font-mono text-xs uppercase tracking-wider">{page.columns[1]}</th>
                                </tr>
                            </thead>
                            <tbody>
                                {page.rows.map((r) => (
                                    <tr key={r.label} className="border-b border-[#242424] align-top">
                                        <td className="px-3 py-2 text-[#f5f2eb] font-semibold">{r.label}</td>
                                        <td className="px-3 py-2 text-[#cfcfcf]">{r.a}</td>
                                        <td className="px-3 py-2 text-[#cfcfcf]">{r.b}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {page.sections.map((s) => (
                        <section key={s.heading}>
                            <h2 className="text-lg font-bold text-[#f5f2eb] font-mono">{s.heading}</h2>
                            {s.paragraphs.map((p) => (
                                <p key={p}>{p}</p>
                            ))}
                            {s.heading === "What our benchmark shows" && (
                                <p>
                                    Full results and method:{" "}
                                    <Link href="/benchmark/" className="text-[#f5f2eb] underline hover:text-[#f2f2f2]">weekly scraper detection benchmark</Link>.
                                </p>
                            )}
                        </section>
                    ))}

                    <h2 className="text-lg font-bold text-[#f5f2eb] font-mono">Frequently asked questions</h2>
                    {page.faqs.map((f) => (
                        <section key={f.q}>
                            <h3 className="text-md font-semibold text-[#f5f2eb]">{f.q}</h3>
                            <p>{f.a}</p>
                        </section>
                    ))}

                    <section className="not-prose mt-6 border border-[#242424] bg-[#111111] rounded-lg p-6 md:p-8" aria-labelledby="compare-cta-heading">
                        <h2 id="compare-cta-heading" className="text-xl font-bold text-[#f5f2eb]">
                            {page.cta.heading}
                        </h2>
                        <p className="text-sm text-[#cfcfcf] mt-2">{page.cta.text}</p>
                        <div className="mt-4 flex flex-wrap gap-3">
                            <a
                                href={ctaUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center bg-[#f5f2eb] text-[#090909] font-semibold text-sm px-5 py-2.5 rounded hover:bg-[#e8e4db] transition-colors"
                                data-cta-type={page.cta.book === "playbook" ? "book_playbook" : "book_cookbook"}
                                data-source-page={source}
                                data-gumroad-link={page.cta.book}
                            >
                                {page.cta.label}
                            </a>
                        </div>
                    </section>

                    <h2 className="text-lg font-bold text-[#f5f2eb] font-mono">Related</h2>
                    <ul className="list-disc pl-6 space-y-2">
                        {page.related.map((l) => (
                            <li key={l.href}>
                                <Link href={l.href} className="text-[#f5f2eb] underline hover:text-[#f2f2f2]">{l.label}</Link>
                            </li>
                        ))}
                        <li>
                            <Link href="/health-check/" className="text-[#f5f2eb] underline hover:text-[#f2f2f2]">Scraper Health Check</Link>: 7 questions that show which failure modes your setup is exposed to.
                        </li>
                    </ul>
                </div>
            </main>

            <footer className="border-t border-[#242424] bg-[#0c0c0c] px-6 py-4 flex flex-wrap items-center justify-between gap-3 text-[11px] text-[#8a8a8a] font-mono select-none">
                <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#f5f2eb]" />
                        Versatile Sparks
                    </span>
                    <span>•</span>
                    <span>v2.0.0</span>
                </div>
                <div className="flex items-center gap-4">
                    <Link href="/about" className="hover:text-[#f2f2f2]">About</Link>
                    <Link href="/benchmark" className="hover:text-[#f2f2f2]">Benchmark</Link>
                    <Link href="/quiz" className="hover:text-[#f2f2f2]">Skills Check</Link>
                    <Link href="/errata" className="hover:text-[#f2f2f2]">Errata</Link>
                    <Link href="/privacy" className="hover:text-[#f2f2f2]">Privacy</Link>
                    <Link href="/terms" className="hover:text-[#f2f2f2]">Terms</Link>
                    <Link href="/callback" className="hover:text-[#f2f2f2]">Access</Link>
                </div>
            </footer>
        </div>
    );
}
