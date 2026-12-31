"use client";

import { useEffect } from "react";

declare global {
    interface Window {
        dataLayer?: Record<string, unknown>[];
    }
}

/** Sends the existing cta_click event for links marked with data-cta-type. */
export default function CtaClickTracker() {
    useEffect(() => {
        const handler = (e: MouseEvent) => {
            const target = e.target as HTMLElement | null;
            const link = target?.closest?.("[data-cta-type]") as HTMLElement | null;
            if (!link) return;
            window.dataLayer = window.dataLayer || [];
            window.dataLayer.push({
                event: "cta_click",
                cta_type: link.getAttribute("data-cta-type"),
                source_page: link.getAttribute("data-source-page"),
            });
        };
        document.addEventListener("click", handler);
        return () => document.removeEventListener("click", handler);
    }, []);
    return null;
}
