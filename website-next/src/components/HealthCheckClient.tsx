"use client";

import React, { useCallback, useMemo, useState } from "react";
import { FAILURE_MODES, HEALTH_QUESTIONS, TOTAL_MODES } from "../data/health-check";

const SAMPLE_URL = "https://haniniverse74.gumroad.com/l/nodriver-free-sample?utm_source=health_check";
const COOKBOOK_URL = "https://haniniverse74.gumroad.com/l/python-browser-automation-cookbook?utm_source=health_check";
const PLAYBOOK_URL = "https://haniniverse74.gumroad.com/l/browser-automation-playbook?utm_source=health_check";
const SOURCE_PAGE = "/health-check/";

declare global {
    interface Window {
        dataLayer?: Record<string, unknown>[];
    }
}

function track(event: string, params: Record<string, unknown> = {}) {
    if (typeof window === "undefined") return;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event, ...params });
}

type Phase = "intro" | "questions" | "result";

export default function HealthCheckClient() {
    const [phase, setPhase] = useState<Phase>("intro");
    const [index, setIndex] = useState(0);
    const [answers, setAnswers] = useState<(number | null)[]>(Array(HEALTH_QUESTIONS.length).fill(null));
    const [selected, setSelected] = useState<number | null>(null);

    const exposed = useMemo(() => {
        const ids = new Set<string>();
        answers.forEach((a, i) => {
            if (a === null) return;
            HEALTH_QUESTIONS[i].options[a].modes.forEach((m) => ids.add(m));
        });
        return FAILURE_MODES.filter((m) => ids.has(m.id));
    }, [answers]);

    const playbookCount = exposed.filter((m) => m.book === "playbook").length;
    // Production-side problems (proxies, shared profiles, monitoring, servers) point to the Playbook.
    const recommendPlaybook = playbookCount > 0;

    const start = useCallback(() => {
        setAnswers(Array(HEALTH_QUESTIONS.length).fill(null));
        setIndex(0);
        setSelected(null);
        setPhase("questions");
        track("health_check_start", { health_check_name: "scraper_health_check", question_count: HEALTH_QUESTIONS.length });
    }, []);

    const next = useCallback(() => {
        if (selected === null) return;
        const updated = answers.slice();
        updated[index] = selected;
        setAnswers(updated);
        setSelected(null);
        if (index + 1 < HEALTH_QUESTIONS.length) {
            setIndex(index + 1);
            return;
        }
        const ids = new Set<string>();
        updated.forEach((a, i) => {
            if (a === null) return;
            HEALTH_QUESTIONS[i].options[a].modes.forEach((m) => ids.add(m));
        });
        const modes = FAILURE_MODES.filter((m) => ids.has(m.id));
        const pb = modes.filter((m) => m.book === "playbook").length;
        setPhase("result");
        try {
            // Local flag only, so the returning-visitor strip can offer the free sample next time.
            window.localStorage.setItem("vs-health-check-done", "1");
        } catch {
            // Storage blocked: nothing to remember.
        }
        track("health_check_complete", {
            health_check_name: "scraper_health_check",
            exposed_count: modes.length,
            total_modes: TOTAL_MODES,
            failure_modes: modes.map((m) => m.id).join(","),
            recommended_book: pb > 0 ? "playbook" : "cookbook",
        });
    }, [selected, answers, index]);

    const back = useCallback(() => {
        if (index === 0) return;
        setIndex(index - 1);
        setSelected(answers[index - 1]);
    }, [index, answers]);

    const btnPrimary =
        "inline-flex items-center justify-center bg-[#f5f2eb] text-[#090909] font-semibold text-sm px-5 py-2.5 rounded hover:bg-[#e8e4db] transition-colors disabled:opacity-40 disabled:cursor-not-allowed";
    const btnSecondary =
        "inline-flex items-center justify-center border border-[#242424] bg-[#161616] text-[#f2f2f2] text-sm px-4 py-2.5 rounded hover:border-[#8a8a8a] transition-colors";

    if (phase === "intro") {
        return (
            <div className="not-prose">
                <div className="border border-[#242424] bg-[#111111] rounded-lg p-6 md:p-8">
                    <ul className="text-sm text-[#cfcfcf] space-y-2 list-disc pl-5">
                        <li>7 multiple-choice questions about your scraper setup: library, headless mode, proxies, blocks, sessions, concurrency and monitoring.</li>
                        <li>Your result names which of {TOTAL_MODES} common failure modes your setup is exposed to, and where each one is covered in the books.</li>
                        <li>It points to the recipes and chapters. It does not show the fixes.</li>
                        <li>Runs entirely in your browser. No sign-up, no email, and your answers are not sent anywhere.</li>
                    </ul>
                    <button type="button" onClick={start} className={btnPrimary + " mt-6"} data-testid="health-start">
                        Start the health check
                    </button>
                    <p className="text-sm text-[#8a8a8a] mt-6">
                        Want to test what you know instead?{" "}
                        <a href="/quiz/" className="text-[#f5f2eb] underline hover:text-white">Take the nodriver Skills Check</a>.
                        {" "}Curious which tools get flagged?{" "}
                        <a href="/benchmark/" className="text-[#f5f2eb] underline hover:text-white">See the weekly benchmark</a>.
                    </p>
                </div>
            </div>
        );
    }

    if (phase === "questions") {
        const q = HEALTH_QUESTIONS[index];
        return (
            <div className="not-prose" data-testid="health-question" data-question-id={q.id}>
                <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-[#8a8a8a]">
                    <span>
                        Question {index + 1} of {HEALTH_QUESTIONS.length}
                    </span>
                    <span>{q.topic}</span>
                </div>
                <div className="mt-2 h-1 w-full bg-[#161616] rounded" aria-hidden="true">
                    <div
                        className="h-1 bg-[#f97316] rounded transition-all"
                        style={{ width: ((index + (selected !== null ? 1 : 0)) / HEALTH_QUESTIONS.length) * 100 + "%" }}
                    />
                </div>
                <fieldset className="mt-6 border border-[#242424] bg-[#111111] rounded-lg p-6">
                    <legend className="sr-only">Question {index + 1}</legend>
                    <p className="text-lg font-semibold text-[#f5f2eb] leading-snug">{q.question}</p>
                    <div className="mt-5 flex flex-col gap-2" role="radiogroup" aria-label={q.question}>
                        {q.options.map((opt, i) => {
                            const active = selected === i;
                            return (
                                <button
                                    type="button"
                                    key={opt.label}
                                    role="radio"
                                    aria-checked={active}
                                    onClick={() => setSelected(i)}
                                    data-testid={"health-option-" + i}
                                    className={"text-left text-sm px-4 py-3 rounded border transition-colors " + (
                                        active
                                            ? "border-[#f5f2eb] bg-[#1c1c1c] text-[#f5f2eb]"
                                            : "border-[#242424] bg-[#161616] text-[#cfcfcf] hover:border-[#8a8a8a]"
                                    )}
                                >
                                    <span className="font-mono text-[#8a8a8a] mr-3">{String.fromCharCode(65 + i)}</span>
                                    {opt.label}
                                </button>
                            );
                        })}
                    </div>
                </fieldset>
                <div className="mt-5 flex justify-between">
                    <button type="button" onClick={back} disabled={index === 0} className={btnSecondary} data-testid="health-back">
                        Back
                    </button>
                    <button type="button" onClick={next} disabled={selected === null} className={btnPrimary} data-testid="health-next">
                        {index + 1 === HEALTH_QUESTIONS.length ? "See my result" : "Next question"}
                    </button>
                </div>
            </div>
        );
    }

    const n = exposed.length;
    const primaryUrl = recommendPlaybook ? PLAYBOOK_URL : COOKBOOK_URL;
    const primaryLabel = recommendPlaybook
        ? "Get the Browser Automation Playbook ($59)"
        : "Get the Python Browser Automation Cookbook ($29)";
    const primaryType = recommendPlaybook ? "book_playbook" : "book_cookbook";

    return (
        <div className="not-prose" data-testid="health-result" data-exposed={n} data-recommended={recommendPlaybook ? "playbook" : "cookbook"}>
            <div className="border border-[#242424] bg-[#111111] rounded-lg p-6 md:p-8">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#8a8a8a]">Your result</span>
                <p className="text-3xl md:text-4xl font-extrabold text-[#f5f2eb] mt-1" data-testid="health-score">
                    Your setup is exposed to {n} of {TOTAL_MODES} failure modes
                </p>
                <p className="text-sm text-[#cfcfcf] mt-3">
                    {n === 0
                        ? "None of your answers pointed to the failure modes this check looks for. Setups still change when a site, a browser version or a server changes, so the books are a useful reference to keep nearby."
                        : "Each one below names the problem and where the books cover it. The fixes themselves are in the recipes."}
                </p>
            </div>

            {n > 0 && (
                <section className="mt-6" aria-labelledby="modes-heading">
                    <h2 id="modes-heading" className="text-xl font-bold text-[#f5f2eb]">
                        Where your setup is exposed
                    </h2>
                    <ol className="mt-4 flex flex-col gap-3">
                        {exposed.map((m) => (
                            <li key={m.id} className="border border-[#242424] bg-[#111111] rounded-lg p-5" data-testid="health-mode" data-mode-id={m.id}>
                                <p className="text-sm font-semibold text-[#f5f2eb]">{m.name}</p>
                                <p className="text-sm text-[#cfcfcf] mt-2">{m.why}</p>
                                <p className="text-sm text-[#8a8a8a] mt-2">Covered in {m.where}</p>
                            </li>
                        ))}
                    </ol>
                </section>
            )}

            <section className="mt-6 border border-[#242424] bg-[#111111] rounded-lg p-6 md:p-8" aria-labelledby="cta-heading">
                <h2 id="cta-heading" className="text-xl font-bold text-[#f5f2eb]">
                    {recommendPlaybook ? "Your answers point to production problems" : "Your answers point to problems in the scraper itself"}
                </h2>
                <p className="text-sm text-[#cfcfcf] mt-2">
                    {recommendPlaybook
                        ? "The Browser Automation Playbook covers running nodriver in production: sessions, environments, scheduling, monitoring and recovery. 58 recipes and 5 case studies."
                        : "The Python Browser Automation Cookbook has 30 nodriver recipes, from browser profiles and waits to sessions and reliable automation."}
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                    <a
                        href={primaryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={btnPrimary}
                        data-gumroad-link={recommendPlaybook ? "playbook" : "cookbook"}
                        data-testid="health-primary-cta"
                        onClick={() => track("cta_click", { cta_type: primaryType, source_page: SOURCE_PAGE })}
                    >
                        {primaryLabel}
                    </a>
                    <a
                        href={SAMPLE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={btnSecondary}
                        data-gumroad-link="sample"
                        data-testid="health-sample-cta"
                        onClick={() => track("cta_click", { cta_type: "free_sample", source_page: SOURCE_PAGE })}
                    >
                        Get the free sample
                    </a>
                </div>
            </section>

            <section className="mt-6 border border-[#242424] bg-[#111111] rounded-lg p-6" aria-labelledby="email-list-heading" data-testid="health-email-step">
                <h2 id="email-list-heading" className="text-lg font-bold text-[#f5f2eb]">
                    Get your recipe list by email
                </h2>
                <p className="text-sm text-[#cfcfcf] mt-2">
                    Optional. The free sample page asks for your email and sends you the 4-page sample recipe. Your result above stays on this page.
                </p>
                <div className="mt-4">
                    <a
                        href={SAMPLE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={btnSecondary}
                        data-gumroad-link="sample"
                        data-testid="health-email-list-cta"
                        onClick={() => track("cta_click", { cta_type: "free_sample_email_list", source_page: SOURCE_PAGE })}
                    >
                        Get your recipe list by email
                    </a>
                </div>
            </section>

            <div className="mt-6 flex flex-wrap gap-3">
                <button type="button" onClick={start} className={btnSecondary} data-testid="health-retry">
                    Check another setup
                </button>
            </div>
        </div>
    );
}
