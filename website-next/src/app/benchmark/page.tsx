import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { getBenchmarkData } from "../../lib/benchmark";
import BenchmarkClient from "../../components/BenchmarkClient";

const SITE_URL = "https://versatilesparks.qzz.io";

export const metadata: Metadata = {
  title: "Which Browser Automation Tool Gets Detected? (Weekly Benchmark)",
  description:
    "Weekly, reproducible benchmark testing nodriver, Playwright, Selenium, undetected-chromedriver, and SeleniumBase UC mode in default configuration against 6 public bot-detection test pages.",
  alternates: { canonical: `${SITE_URL}/benchmark/` },
  openGraph: {
    title: "Which Browser Automation Tool Gets Detected? — Versatile Sparks",
    description:
      "Weekly out-of-the-box bot-detection benchmark across nodriver, Playwright, Selenium, undetected-chromedriver, and SeleniumBase UC mode.",
    url: `${SITE_URL}/benchmark/`,
    type: "website",
    siteName: "Versatile Sparks",
    images: [
      {
        url: `${SITE_URL}/assets/benchmark-og.png`,
        width: 1200,
        height: 675,
        alt: "Weekly Scraper Detection Benchmark Results",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Which Browser Automation Tool Gets Detected? (Weekly Benchmark)",
    description:
      "Weekly out-of-the-box bot-detection benchmark across nodriver, Playwright, Selenium, undetected-chromedriver, and SeleniumBase UC mode.",
    images: [`${SITE_URL}/assets/benchmark-og.png`],
  },
  robots: { index: true, follow: true },
};

export default async function BenchmarkPage() {
  const data = await getBenchmarkData();

  return (
    <div className="min-h-screen flex flex-col bg-[#090909] text-[#f2f2f2] font-sans">
      <header className="border-b border-[#242424] bg-[#0c0c0c] px-6 py-4 flex items-center justify-between select-none">
        <Link
          href="/"
          className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#f2f2f2] hover:text-[#f5f2eb]"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-[#f5f2eb]" />
          Browser Infrastructure Browser
        </Link>
        <nav className="flex items-center gap-4 text-[11px] font-mono text-[#8a8a8a]">
          <Link href="/benchmark" className="text-[#f5f2eb]">Benchmark</Link>
          <Link href="/quiz" className="hover:text-[#f2f2f2]">Skills Check</Link>
          <Link href="/blog" className="hover:text-[#f2f2f2]">Blog</Link>
          <Link href="/about" className="hover:text-[#f2f2f2]">About</Link>
          <Link
            href="https://haniniverse74.gumroad.com/l/python-browser-automation-cookbook?utm_source=benchmark"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#f2f2f2]"
          >
            Library ↗
          </Link>
        </nav>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-6 py-10 md:py-14 space-y-10">
        <section className="space-y-3">
          <span className="text-[10px] font-mono uppercase text-[#8a8a8a] tracking-widest">
            Weekly Automated Benchmark · Default Configs Only
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-[#f5f2eb]">
            Which Browser Automation Tool Gets Detected?
          </h1>
          <p className="text-sm md:text-base text-[#9a9a9a] max-w-3xl leading-relaxed">
            Every Monday, five Python browser automation tools run in default, out-of-the-box
            configuration—both headful (under Xvfb) and headless—against six public bot-detection
            test pages. No custom stealth scripts, no proxies, no fudging.
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs font-mono text-[#8a8a8a]">
            <span>
              Last run: <strong className="text-[#f2f2f2]">{data.run_date_utc}</strong>
            </span>
            <span>
              Chrome: <strong className="text-[#f2f2f2]">{data.chrome_version}</strong>
            </span>
            <span>
              Python: <strong className="text-[#f2f2f2]">{data.python_version}</strong>
            </span>
            <a
              href="https://github.com/YasakaH/scraper-detection-benchmark"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#f5f2eb] underline hover:text-[#f2f2f2]"
            >
              Reproduce on GitHub (MIT) ↗
            </a>
          </div>
        </section>

        <section>
          <BenchmarkClient data={data} />
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-lg border border-[#242424] bg-[#111111] p-5 space-y-3">
            <h2 className="text-sm font-mono uppercase tracking-wider text-[#f5f2eb]">
              Methodology
            </h2>
            <p className="text-sm text-[#bdbdbd] leading-relaxed">
              {data.methodology}
            </p>
            <ul className="text-xs text-[#9a9a9a] space-y-1.5 list-disc pl-4">
              <li>
                <strong className="text-[#e0e0e0]">Default configs only:</strong> every library is
                called with its standard launch call and zero manual stealth flags.
              </li>
              <li>
                <strong className="text-[#e0e0e0]">Public test pages only:</strong> we never test
                against commercial websites—only public pages designed for browser signal checks.
              </li>
              <li>
                <strong className="text-[#e0e0e0]">Open &amp; reproducible:</strong> the full runner,
                exact parsers, and dated history live in{" "}
                <a
                  href="https://github.com/YasakaH/scraper-detection-benchmark"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#f5f2eb] underline"
                >
                  YasakaH/scraper-detection-benchmark
                </a>
                .
              </li>
            </ul>
          </div>

          <div className="rounded-lg border border-[#242424] bg-[#111111] p-5 space-y-3">
            <h2 className="text-sm font-mono uppercase tracking-wider text-[#f5f2eb]">
              Public Test Pages Queried
            </h2>
            <ul className="text-xs text-[#bdbdbd] space-y-2">
              {data.sites.map((site) => (
                <li key={site.id}>
                  <a
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-[#f5f2eb] hover:underline"
                  >
                    {site.name} ↗
                  </a>
                  <span className="text-[#8a8a8a]"> — {site.what}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="rounded-lg border border-[#242424] bg-[#111111] p-5 space-y-3">
          <h2 className="text-sm font-mono uppercase tracking-wider text-[#f5f2eb]">
            Check your own setup
          </h2>
          <p className="text-sm text-[#bdbdbd] leading-relaxed">
            The benchmark compares tools in default configuration. Your own setup also depends on headless mode, proxies, sessions, concurrency and monitoring. The{" "}
            <Link href="/health-check/" className="text-[#f5f2eb] underline hover:text-[#f2f2f2]">Scraper Health Check</Link>
            {" "}asks 7 questions and shows which of 9 common failure modes your setup is exposed to. To compare tools side by side, see the{" "}
            <Link href="/compare/" className="text-[#f5f2eb] underline hover:text-[#f2f2f2]">comparisons</Link>.
          </p>
        </section>

        <section className="rounded-lg border border-[#2e2c26] bg-[#141310] p-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-1.5 max-w-2xl">
            <div className="text-[10px] font-mono uppercase tracking-widest text-[#8a8a8a]">
              From Versatile Sparks
            </div>
            <h2 className="text-lg font-bold text-[#f5f2eb]">
              Build reliable Python browser automation with nodriver
            </h2>
            <p className="text-sm text-[#bdbdbd] leading-relaxed">
              Practical patterns for sessions, authenticated proxies, retries, profile recovery,
              and debugging—written from real production runs.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 flex-shrink-0 font-mono text-xs">
            <a
              href="https://haniniverse74.gumroad.com/l/python-browser-automation-cookbook?utm_source=benchmark"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded border border-[#f5f2eb] bg-[#f5f2eb] text-[#090909] font-bold hover:bg-[#e8e4db]"
            >
              Cookbook ($29) ↗
            </a>
            <a
              href="https://haniniverse74.gumroad.com/l/browser-automation-playbook?utm_source=benchmark"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded border border-[#3a372f] bg-[#1d1c19] text-[#f5f2eb] font-bold hover:border-[#f5f2eb]"
            >
              Playbook ($59) ↗
            </a>
          </div>
        </section>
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
          <Link href="/benchmark" className="hover:text-[#f2f2f2]">Benchmark</Link>
          <Link href="/quiz" className="hover:text-[#f2f2f2]">Skills Check</Link>
                    <Link href="/health-check" className="hover:text-[#f2f2f2]">Health Check</Link>
          <Link href="/about" className="hover:text-[#f2f2f2]">About</Link>
          <Link href="/errata" className="hover:text-[#f2f2f2]">Errata</Link>
          <Link href="/privacy" className="hover:text-[#f2f2f2]">Privacy</Link>
          <Link href="/terms" className="hover:text-[#f2f2f2]">Terms</Link>
        </div>
      </footer>
    </div>
  );
}
