"use client";

import React, { useEffect, useRef, useState } from "react";

const VISITS_KEY = "vs-visits";
const SESSION_KEY = "vs-visit-counted";
const DISMISSED_KEY = "vs-returning-banner-dismissed";
export const HEALTH_DONE_KEY = "vs-health-check-done";

const HEALTH_URL = "/health-check/?utm_source=returning_banner";
const SAMPLE_URL = "https://haniniverse74.gumroad.com/l/nodriver-free-sample?utm_source=returning_banner";

declare global {
    interface Window {
        dataLayer?: Record<string, unknown>[];
    }
}

/**
 * Small strip for visitors on their second visit or later.
 * Visit counts, the dismiss choice and the health check flag live only in the
 * visitor's browser (localStorage / sessionStorage). Rendered only after mount
 * and fixed to the bottom of the screen, so it never shifts the page layout.
 */
export default function ReturningVisitorBanner() {
    const [visible, setVisible] = useState(false);
    const [healthDone, setHealthDone] = useState(false);
    const bannerRef = useRef<HTMLElement | null>(null);

    useEffect(() => {
        try {
            const ls = window.localStorage;
            let visits = parseInt(ls.getItem(VISITS_KEY) || "0", 10) || 0;
            // Count one visit per browser tab session, even across page loads.
            if (!window.sessionStorage.getItem(SESSION_KEY)) {
                visits += 1;
                ls.setItem(VISITS_KEY, String(visits));
                window.sessionStorage.setItem(SESSION_KEY, "1");
            }
            if (visits >= 2 && ls.getItem(DISMISSED_KEY) !== "1") {
                setHealthDone(ls.getItem(HEALTH_DONE_KEY) === "1");
                setVisible(true);
            }
        } catch {
            // Storage blocked (private mode or settings): show nothing.
        }
    }, []);

    // Keep the last part of the page scrollable above the strip. Padding at the
    // bottom of the document does not move anything already on screen.
    useEffect(() => {
        if (!visible) return;
        const el = bannerRef.current;
        if (!el) return;
        const previous = document.body.style.paddingBottom;
        const apply = () => {
            document.body.style.paddingBottom = el.offsetHeight + "px";
        };
        apply();
        window.addEventListener("resize", apply);
        return () => {
            window.removeEventListener("resize", apply);
            document.body.style.paddingBottom = previous;
        };
    }, [visible]);

    if (!visible) return null;

    const target = healthDone ? "free_sample" : "health_check";

    const onClick = () => {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({ event: "returning_banner_click", banner_target: target });
    };

    const dismiss = () => {
        try {
            window.localStorage.setItem(DISMISSED_KEY, "1");
        } catch {
            // ignore
        }
        setVisible(false);
    };

    return (
        <aside
            ref={bannerRef}
            aria-label="Welcome back"
            data-testid="returning-banner"
            data-banner-target={target}
            className="fixed bottom-0 inset-x-0 z-50 border-t border-[#242424] bg-[#111111] text-[#f2f2f2] px-4 py-2.5 flex items-center justify-center gap-3 text-sm shadow-[0_-4px_16px_rgba(0,0,0,0.4)]"
        >
            <p className="leading-snug">
                {healthDone ? (
                    <>
                        Welcome back. Want the recipes behind your health check result?{" "}
                        <a
                            href={SAMPLE_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={onClick}
                            className="text-[#f5f2eb] underline font-semibold hover:text-white"
                            data-testid="returning-banner-link"
                        >
                            Get the free sample
                        </a>
                    </>
                ) : (
                    <>
                        Welcome back. Still fighting blocks?{" "}
                        <a
                            href={HEALTH_URL}
                            onClick={onClick}
                            className="text-[#f5f2eb] underline font-semibold hover:text-white"
                            data-testid="returning-banner-link"
                        >
                            Run the free Scraper Health Check
                        </a>
                    </>
                )}
            </p>
            <button
                type="button"
                onClick={dismiss}
                aria-label="Dismiss welcome back message"
                data-testid="returning-banner-dismiss"
                className="flex-shrink-0 border border-[#242424] bg-[#161616] text-[#cfcfcf] rounded px-2 py-0.5 text-sm leading-none hover:border-[#8a8a8a] transition-colors"
            >
                <span aria-hidden="true">&times;</span>
            </button>
        </aside>
    );
}
