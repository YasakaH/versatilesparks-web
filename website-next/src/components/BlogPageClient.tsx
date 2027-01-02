"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import ConsoleShell from "./ConsoleShell";
import ContentBody from "./ContentBody";

interface Article {
    id: string;
    slug: string;
    title: string;
    description: string;
    date: string;
    tags: string[];
    concepts: string[];
    body?: string;
}

interface Concept {
    id: string;
    title: string;
    slug: string;
}

interface BlogPageClientProps {
    article: Article;
    concepts: Concept[];
}

export default function BlogPageClient({ article, concepts }: BlogPageClientProps) {
    const router = useRouter();
    const [bookmarks, setBookmarks] = useState<string[]>([]);

    useEffect(() => {
        const saved = localStorage.getItem("vs-bookmarks");
        if (saved) setBookmarks(JSON.parse(saved));
    }, []);

    const dateStr = article.date
        ? new Date(article.date + "T00:00:00Z").toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
          })
        : "";

    return (
        <ConsoleShell
            activeConceptId={null}
            breadcrumb={["Blog", article.title]}
            onSelectConcept={(id: string) => router.push(`/concepts/${id}`)}
        >
            <div className="flex flex-col gap-6 animate-fade-in flex-1 max-w-3xl mx-auto">
                <div className="border-b border-[#242424] pb-4">
                    <span className="text-xs uppercase text-[#8a8a8a] font-semibold tracking-widest">Article</span>
                    <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mt-1 text-[#f5f2eb]">
                        {article.title}
                    </h1>
                    {dateStr && (
                        <p className="text-sm text-[#8a8a8a] mt-2 font-mono">{dateStr}</p>
                    )}
                </div>

                <div className="flex flex-wrap gap-2">
                    {(article.tags || []).map((tag: string) => (
                        <span
                            key={tag}
                            className="px-2.5 py-0.5 rounded text-[10px] font-mono border border-[#242424] bg-[#161616] text-[#8a8a8a]"
                        >
                            {tag}
                        </span>
                    ))}
                </div>

                {concepts.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                        {concepts.map((c) => (
                            <button
                                key={c.id}
                                onClick={() => router.push(`/concepts/${c.slug}`)}
                                className="px-2.5 py-0.5 rounded text-[10px] font-mono border border-[#242424] bg-[#161616] text-[#8a8a8a] hover:border-[#8a8a8a] transition-all flex items-center gap-1"
                            >
                                <BookOpen className="w-3 h-3" />
                                {c.title}
                                <ArrowRight className="w-3 h-3" />
                            </button>
                        ))}
                    </div>
                )}

                <p className="text-base text-[#f2f2f2] leading-relaxed font-sans font-light italic border-l-2 border-[#242424] pl-4">
                    {article.description}
                </p>

                <div className="max-w-none">
                    {article.body ? (
                        <ContentBody body={article.body} />
                    ) : (
                        <p className="text-[#8a8a8a]">Content not available.</p>
                    )}
                </div>
            
                <section className="mt-8 border-t border-[#242424] pt-8">
                    <div className="p-5 border border-[#242424] bg-[#161616] rounded flex flex-col gap-4">
                        <div>
                            <span className="text-[10px] font-mono uppercase tracking-widest text-[#8a8a8a]">
                                Free 4-Page Sample
                            </span>
                            <h2 className="text-lg font-bold text-[#f5f2eb] mt-1">
                                Fix Chrome &amp; nodriver Proxy Auth in 4 Pages (Free PDF)
                            </h2>
                            <p className="text-sm text-[#a3a3a3] mt-1 leading-relaxed">
                                See why <code className="font-mono text-xs text-[#f2f2f2]">--proxy-server=http://user:pass@host:port</code> fails with <code className="font-mono text-xs text-[#f2f2f2]">ERR_NO_SUPPORTED_PROXIES</code> in modern Chrome, plus two tested fixes and three proxy leak checks.
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-3">
                            <a
                                href={`https://haniniverse74.gumroad.com/l/nodriver-free-sample?ref=blog-${article.slug}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => {
                                    (window as any).dataLayer = (window as any).dataLayer || [];
                                    (window as any).dataLayer.push({ event: "cta_click", cta_type: "free_sample", source_page: `/blog/${article.slug}/` });
                                }}
                                className="px-4 py-2 text-xs font-semibold rounded bg-[#f5f2eb] text-[#090909] hover:bg-[#e2dfd7] transition-all inline-flex items-center gap-1.5"
                            >
                                Get the Free Sample
                                <ArrowRight className="w-3.5 h-3.5" />
                            </a>
                            <Link
                                href={`/books/cookbook/?ref=blog-${article.slug}`}
                                onClick={() => {
                                    (window as any).dataLayer = (window as any).dataLayer || [];
                                    (window as any).dataLayer.push({ event: "cta_click", cta_type: "book_cookbook", source_page: `/blog/${article.slug}/` });
                                }}
                                className="px-4 py-2 text-xs font-semibold rounded border border-[#242424] bg-[#111111] text-[#f2f2f2] hover:border-[#8a8a8a] transition-all"
                            >
                                Cookbook (30 Recipes · $29)
                            </Link>
                            <Link
                                href={`/books/playbook/?ref=blog-${article.slug}`}
                                onClick={() => {
                                    (window as any).dataLayer = (window as any).dataLayer || [];
                                    (window as any).dataLayer.push({ event: "cta_click", cta_type: "book_playbook", source_page: `/blog/${article.slug}/` });
                                }}
                                className="px-4 py-2 text-xs font-semibold rounded border border-[#242424] bg-[#111111] text-[#f2f2f2] hover:border-[#8a8a8a] transition-all"
                            >
                                Playbook (Architecture · $59)
                            </Link>
                            <a
                                href="https://pypi.org/project/selenium-to-nodriver/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-4 py-2 text-xs font-mono rounded border border-[#242424] bg-[#111111] text-[#a3a3a3] hover:text-[#f2f2f2] hover:border-[#8a8a8a] transition-all"
                            >
                                pip install selenium-to-nodriver
                            </a>
                            <a
                                href={`https://haniniverse74.gumroad.com/l/nodriver-bundle?ref=blog-${article.slug}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => {
                                    (window as any).dataLayer = (window as any).dataLayer || [];
                                    (window as any).dataLayer.push({ event: "cta_click", cta_type: "bundle", source_page: `/blog/${article.slug}/` });
                                }}
                                className="px-4 py-2 text-xs font-semibold rounded border border-[#242424] bg-[#111111] text-[#f2f2f2] hover:border-[#8a8a8a] transition-all"
                            >
                                Both Books Bundle ($69 · Save $19)
                            </a>
                        </div>
                    </div>
                </section>
            </div>
        </ConsoleShell>
    );
}
