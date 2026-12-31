"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { QUIZ_POOL, type QuizQuestion } from "../data/quiz-questions";

const QUIZ_SIZE = 15;
const PASS_SCORE = 11;
const QUIZ_URL = "https://versatilesparks.qzz.io/quiz/";
const SHARE_URL = QUIZ_URL + "?utm_source=quiz_share";
const SAMPLE_URL = "https://haniniverse74.gumroad.com/l/nodriver-free-sample?utm_source=quiz";
const COOKBOOK_URL = "https://haniniverse74.gumroad.com/l/python-browser-automation-cookbook?utm_source=quiz";
const PLAYBOOK_URL = "https://haniniverse74.gumroad.com/l/browser-automation-playbook?utm_source=quiz";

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

function shuffle<T>(items: T[]): T[] {
    const a = items.slice();
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

interface AskedQuestion extends QuizQuestion {
    /** Option order as shown (shuffled). Values are indexes into the original options. */
    order: number[];
}

function buildQuiz(): AskedQuestion[] {
    return shuffle(QUIZ_POOL)
        .slice(0, QUIZ_SIZE)
        .map((q) => ({ ...q, order: shuffle(q.options.map((_, i) => i)) }));
}

function todayLabel(d = new Date()): string {
    return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

function isoDay(d = new Date()): string {
    const p = (n: number) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

async function makeId(name: string, score: number, day: string): Promise<string> {
    const input = `versatile-sparks|nodriver-skills-check|${name.trim().toLowerCase()}|${score}|${day}`;
    try {
        const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(input));
        return Array.from(new Uint8Array(buf))
            .map((b) => b.toString(16).padStart(2, "0"))
            .join("")
            .slice(0, 10)
            .toUpperCase();
    } catch {
        // Fallback for browsers without Web Crypto (e.g. non-secure contexts).
        let h = 2166136261;
        for (let i = 0; i < input.length; i++) {
            h ^= input.charCodeAt(i);
            h = Math.imul(h, 16777619);
        }
        return (h >>> 0).toString(16).toUpperCase().padStart(8, "0");
    }
}

function fitText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number, startPx: number, weight = "700"): number {
    let size = startPx;
    while (size > 28) {
        ctx.font = `${weight} ${size}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;
        if (ctx.measureText(text).width <= maxWidth) break;
        size -= 2;
    }
    return size;
}

/** Draws the 1200x627 certificate. Everything happens in the browser. */
function drawCertificate(canvas: HTMLCanvasElement, name: string, score: number, dateLabel: string, id: string) {
    const W = 1200;
    const H = 627;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Background
    ctx.fillStyle = "#090909";
    ctx.fillRect(0, 0, W, H);
    const glow = ctx.createRadialGradient(W * 0.82, H * 0.85, 20, W * 0.82, H * 0.85, 520);
    glow.addColorStop(0, "rgba(37, 99, 235, 0.28)");
    glow.addColorStop(1, "rgba(9, 9, 9, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);

    // Grid
    ctx.strokeStyle = "rgba(255,255,255,0.035)";
    ctx.lineWidth = 1;
    for (let x = 0; x <= W; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, H);
        ctx.stroke();
    }
    for (let y = 0; y <= H; y += 40) {
        ctx.beginPath();
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(W, y + 0.5);
        ctx.stroke();
    }

    // Frame
    ctx.strokeStyle = "#242424";
    ctx.lineWidth = 2;
    ctx.strokeRect(28, 28, W - 56, H - 56);
    ctx.strokeStyle = "#f97316";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(28, 28);
    ctx.lineTo(220, 28);
    ctx.stroke();

    const sans = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
    const mono = 'ui-monospace, SFMono-Regular, Menlo, Consolas, "DejaVu Sans Mono", monospace';

    // Brand
    ctx.fillStyle = "#f5f2eb";
    ctx.beginPath();
    ctx.arc(76, 82, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = `600 22px ${mono}`;
    ctx.fillStyle = "#f2f2f2";
    ctx.fillText("VERSATILE SPARKS", 96, 90);

    // Title
    ctx.font = `800 64px ${sans}`;
    ctx.fillStyle = "#f5f2eb";
    ctx.fillText("nodriver", 72, 190);
    const ndW = ctx.measureText("nodriver ").width;
    ctx.fillStyle = "#f97316";
    ctx.fillText("Skills Check", 72 + ndW, 190);

    // Passed pill
    ctx.font = `700 24px ${mono}`;
    const pill = "PASSED";
    const pw = ctx.measureText(pill).width + 36;
    ctx.fillStyle = "#f97316";
    ctx.fillRect(72, 214, pw, 44);
    ctx.fillStyle = "#090909";
    ctx.fillText(pill, 90, 245);

    // Name
    ctx.font = `500 22px ${mono}`;
    ctx.fillStyle = "#8a8a8a";
    ctx.fillText("AWARDED TO", 72, 318);
    const size = fitText(ctx, name, W - 144, 72, "800");
    ctx.font = `800 ${size}px ${sans}`;
    ctx.fillStyle = "#ffffff";
    ctx.fillText(name, 72, 318 + size + 8);

    // Divider
    ctx.strokeStyle = "#f97316";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(72, 500);
    ctx.lineTo(W - 72, 500);
    ctx.stroke();

    // Footer details
    const cols: [string, string][] = [
        ["SCORE", `${score} / ${QUIZ_SIZE}`],
        ["DATE", dateLabel],
        ["CERTIFICATE ID", id],
        ["TAKE THE QUIZ", "versatilesparks.qzz.io/quiz"],
    ];
    const xs = [72, 270, 500, 760];
    cols.forEach(([label, value], i) => {
        ctx.font = `500 17px ${mono}`;
        ctx.fillStyle = "#8a8a8a";
        ctx.fillText(label, xs[i], 540);
        ctx.font = `700 26px ${mono}`;
        ctx.fillStyle = "#f2f2f2";
        ctx.fillText(value, xs[i], 574);
    });
}

type Phase = "intro" | "quiz" | "result";

export default function QuizClient() {
    const [phase, setPhase] = useState<Phase>("intro");
    const [questions, setQuestions] = useState<AskedQuestion[]>([]);
    const [index, setIndex] = useState(0);
    const [answers, setAnswers] = useState<(number | null)[]>([]);
    const [selected, setSelected] = useState<number | null>(null);
    const [name, setName] = useState("");
    const [certId, setCertId] = useState("");
    const [certDate, setCertDate] = useState("");
    const [copied, setCopied] = useState(false);
    const canvasRef = useRef<HTMLCanvasElement | null>(null);

    const score = useMemo(
        () => answers.reduce<number>((acc, a, i) => acc + (a !== null && questions[i] && a === questions[i].answer ? 1 : 0), 0),
        [answers, questions]
    );
    const passed = score >= PASS_SCORE;

    const start = useCallback(() => {
        const quiz = buildQuiz();
        setQuestions(quiz);
        setAnswers(Array(quiz.length).fill(null));
        setIndex(0);
        setSelected(null);
        setCertId("");
        setPhase("quiz");
        track("quiz_start", { quiz_name: "nodriver_skills_check", pool_size: QUIZ_POOL.length });
    }, []);

    const next = useCallback(() => {
        if (selected === null) return;
        const updated = answers.slice();
        updated[index] = selected;
        setAnswers(updated);
        setSelected(null);
        if (index + 1 < questions.length) {
            setIndex(index + 1);
        } else {
            const finalScore = updated.reduce<number>(
                (acc, a, i) => acc + (a !== null && a === questions[i].answer ? 1 : 0),
                0
            );
            setPhase("result");
            track("quiz_complete", {
                quiz_name: "nodriver_skills_check",
                quiz_score: finalScore,
                quiz_total: QUIZ_SIZE,
                quiz_passed: finalScore >= PASS_SCORE,
            });
        }
    }, [selected, answers, index, questions]);

    // Redraw the certificate whenever the name changes (passed users only).
    useEffect(() => {
        if (phase !== "result" || !passed) return;
        const canvas = canvasRef.current;
        if (!canvas) return;
        const day = isoDay();
        const label = todayLabel();
        setCertDate(label);
        const display = name.trim() || "Your Name";
        let cancelled = false;
        makeId(display, score, day).then((id) => {
            if (cancelled) return;
            setCertId(id);
            drawCertificate(canvas, display, score, label, id);
        });
        return () => {
            cancelled = true;
        };
    }, [phase, passed, name, score]);

    const download = useCallback(() => {
        const canvas = canvasRef.current;
        if (!canvas || !name.trim()) return;
        canvas.toBlob((blob) => {
            if (!blob) return;
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = `nodriver-skills-check-${certId || "certificate"}.png`;
            document.body.appendChild(a);
            a.click();
            a.remove();
            setTimeout(() => URL.revokeObjectURL(url), 2000);
            track("cert_download", { quiz_name: "nodriver_skills_check", quiz_score: score, certificate_id: certId });
        }, "image/png");
    }, [name, certId, score]);

    const shareText = `I passed the nodriver Skills Check (${score}/${QUIZ_SIZE}). Can you beat it?`;
    const xIntentFor = (text: string) =>
        `https://x.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(SHARE_URL)}`;
    const xIntent = xIntentFor(shareText);
    const linkedIn = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(SHARE_URL)}`;

    const copyLink = useCallback(async () => {
        try {
            await navigator.clipboard.writeText(SHARE_URL);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            window.prompt("Copy this link:", SHARE_URL);
        }
    }, []);

    const btnPrimary =
        "inline-flex items-center justify-center bg-[#f5f2eb] text-[#090909] font-semibold text-sm px-5 py-2.5 rounded hover:bg-[#e8e4db] transition-colors disabled:opacity-40 disabled:cursor-not-allowed";
    const btnSecondary =
        "inline-flex items-center justify-center border border-[#242424] bg-[#161616] text-[#f2f2f2] text-sm px-4 py-2.5 rounded hover:border-[#8a8a8a] transition-colors";

    if (phase === "intro") {
        return (
            <div className="not-prose">
                <div className="border border-[#242424] bg-[#111111] rounded-lg p-6 md:p-8">
                    <ul className="text-sm text-[#cfcfcf] space-y-2 list-disc pl-5">
                        <li>15 multiple-choice questions, picked at random from a pool of {QUIZ_POOL.length}.</li>
                        <li>Topics: async/await, waits, selectors, profiles, CDP basics, common errors, and Selenium vs nodriver.</li>
                        <li>Score {PASS_SCORE}/{QUIZ_SIZE} or better to unlock a certificate you can download and share.</li>
                        <li>Runs entirely in your browser. No sign-up, no email, nothing is sent or stored.</li>
                    </ul>
                    <button type="button" onClick={start} className={btnPrimary + " mt-6"} data-testid="quiz-start">
                        Start the Skills Check
                    </button>
                    <p className="text-sm text-[#8a8a8a] mt-6">
                        Want to check your scraper setup instead of your knowledge?{" "}
                        <a href="/health-check/" className="text-[#f5f2eb] underline hover:text-white">Try the Scraper Health Check</a>.
                    </p>
                </div>
            </div>
        );
    }

    if (phase === "quiz") {
        const q = questions[index];
        return (
            <div className="not-prose" data-testid="quiz-question" data-question-id={q.id}>
                <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-[#8a8a8a]">
                    <span>
                        Question {index + 1} of {questions.length}
                    </span>
                    <span>{q.topic}</span>
                </div>
                <div className="mt-2 h-1 w-full bg-[#161616] rounded" aria-hidden="true">
                    <div
                        className="h-1 bg-[#f97316] rounded transition-all"
                        style={{ width: `${((index + (selected !== null ? 1 : 0)) / questions.length) * 100}%` }}
                    />
                </div>
                <fieldset className="mt-6 border border-[#242424] bg-[#111111] rounded-lg p-6">
                    <legend className="sr-only">Question {index + 1}</legend>
                    <p className="text-lg font-semibold text-[#f5f2eb] leading-snug">{q.question}</p>
                    <div className="mt-5 flex flex-col gap-2" role="radiogroup" aria-label={q.question}>
                        {q.order.map((optIdx, i) => {
                            const active = selected === optIdx;
                            return (
                                <button
                                    type="button"
                                    key={optIdx}
                                    role="radio"
                                    aria-checked={active}
                                    onClick={() => setSelected(optIdx)}
                                    data-testid={`option-${i}`}
                                    data-correct={optIdx === q.answer ? "true" : "false"}
                                    className={`text-left text-sm px-4 py-3 rounded border transition-colors ${
                                        active
                                            ? "border-[#f5f2eb] bg-[#1c1c1c] text-[#f5f2eb]"
                                            : "border-[#242424] bg-[#161616] text-[#cfcfcf] hover:border-[#8a8a8a]"
                                    }`}
                                >
                                    <span className="font-mono text-[#8a8a8a] mr-3">{String.fromCharCode(65 + i)}</span>
                                    {q.options[optIdx]}
                                </button>
                            );
                        })}
                    </div>
                </fieldset>
                <div className="mt-5 flex justify-end">
                    <button type="button" onClick={next} disabled={selected === null} className={btnPrimary} data-testid="quiz-next">
                        {index + 1 === questions.length ? "See my score" : "Next question"}
                    </button>
                </div>
            </div>
        );
    }

    // Result
    return (
        <div className="not-prose" data-testid="quiz-result" data-score={score} data-passed={passed ? "true" : "false"}>
            <div className="border border-[#242424] bg-[#111111] rounded-lg p-6 md:p-8">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#8a8a8a]">Your score</span>
                <p className="text-4xl font-extrabold text-[#f5f2eb] mt-1" data-testid="quiz-score">
                    {score} / {QUIZ_SIZE}
                </p>
                <p className="text-sm text-[#cfcfcf] mt-3">
                    {passed
                        ? "Passed. Add your name below to create your certificate."
                        : `You need ${PASS_SCORE}/${QUIZ_SIZE} to unlock the certificate. Review the answers below and try a new set of questions.`}
                </p>
            </div>

            {passed && (
                <section className="mt-6 border border-[#242424] bg-[#111111] rounded-lg p-6 md:p-8" aria-labelledby="cert-heading">
                    <h2 id="cert-heading" className="text-xl font-bold text-[#f5f2eb]">
                        Your certificate
                    </h2>
                    <label htmlFor="cert-name" className="block text-xs font-mono uppercase tracking-wider text-[#8a8a8a] mt-4">
                        Name to show on the certificate
                    </label>
                    <input
                        id="cert-name"
                        type="text"
                        value={name}
                        maxLength={40}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Priya Sharma"
                        autoComplete="off"
                        data-testid="cert-name"
                        className="mt-2 w-full max-w-md bg-[#090909] border border-[#242424] rounded px-3 py-2 text-sm text-[#f2f2f2] placeholder:text-[#555]"
                    />
                    <p className="text-xs text-[#8a8a8a] mt-2">
                        The name stays in your browser. It is only drawn onto the image and is never sent anywhere.
                    </p>
                    <canvas
                        ref={canvasRef}
                        width={1200}
                        height={627}
                        role="img"
                        aria-label={`Certificate preview for ${name.trim() || "your name"}, score ${score} of ${QUIZ_SIZE}`}
                        data-testid="cert-canvas"
                        className="mt-4 w-full h-auto border border-[#242424] rounded"
                    />
                    <p className="text-xs text-[#8a8a8a] mt-2 font-mono">
                        {certDate && <>Date: {certDate} · </>}
                        {certId && <>ID: {certId}</>}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-3">
                        <button
                            type="button"
                            onClick={download}
                            disabled={!name.trim()}
                            className={btnPrimary}
                            data-testid="cert-download"
                        >
                            Download PNG (1200×627)
                        </button>
                        <a href={linkedIn} target="_blank" rel="noopener noreferrer" className={btnSecondary} data-testid="share-linkedin">
                            Share on LinkedIn
                        </a>
                        <a href={xIntent} target="_blank" rel="noopener noreferrer" className={btnSecondary} data-testid="share-x">
                            Share on X
                        </a>
                        <button type="button" onClick={copyLink} className={btnSecondary} data-testid="share-copy">
                            {copied ? "Link copied" : "Copy link"}
                        </button>
                    </div>
                    <p className="text-xs text-[#8a8a8a] mt-3">
                        Tip: download the PNG and attach it to your LinkedIn post so the certificate shows in the feed.
                    </p>
                </section>
            )}

            {!passed && (
                <div className="mt-6 flex flex-wrap gap-3">
                    <a href={xIntentFor(`I scored ${score}/${QUIZ_SIZE} on the nodriver Skills Check. Can you do better?`)} target="_blank" rel="noopener noreferrer" className={btnSecondary}>
                        Share on X
                    </a>
                    <button type="button" onClick={copyLink} className={btnSecondary}>
                        {copied ? "Link copied" : "Copy link"}
                    </button>
                </div>
            )}

            <section className="mt-6 border border-[#242424] bg-[#111111] rounded-lg p-6 md:p-8" aria-labelledby="cta-heading">
                <h2 id="cta-heading" className="text-xl font-bold text-[#f5f2eb]">
                    Go deeper into nodriver
                </h2>
                <p className="text-sm text-[#cfcfcf] mt-2">
                    Start with the free sample, or get the full books with practical nodriver recipes.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                    <a href={SAMPLE_URL} target="_blank" rel="noopener noreferrer" className={btnPrimary} data-gumroad-link="sample">
                        Get the free sample
                    </a>
                    <a href={COOKBOOK_URL} target="_blank" rel="noopener noreferrer" className={btnSecondary} data-gumroad-link="cookbook">
                        nodriver Cookbook
                    </a>
                    <a href={PLAYBOOK_URL} target="_blank" rel="noopener noreferrer" className={btnSecondary} data-gumroad-link="playbook">
                        Browser Automation Playbook
                    </a>
                </div>
            </section>

            <section className="mt-6" aria-labelledby="review-heading">
                <h2 id="review-heading" className="text-xl font-bold text-[#f5f2eb]">
                    Review your answers
                </h2>
                <ol className="mt-4 flex flex-col gap-3">
                    {questions.map((q, i) => {
                        const given = answers[i];
                        const correct = given === q.answer;
                        return (
                            <li key={q.id} className="border border-[#242424] bg-[#111111] rounded-lg p-5" data-testid="review-item">
                                <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider">
                                    <span className="text-[#8a8a8a]">
                                        {i + 1}. {q.topic}
                                    </span>
                                    <span className={correct ? "text-green-400" : "text-red-400"}>{correct ? "Correct" : "Incorrect"}</span>
                                </div>
                                <p className="text-sm font-semibold text-[#f5f2eb] mt-2">{q.question}</p>
                                <p className="text-sm text-[#cfcfcf] mt-2">
                                    Your answer: {given !== null ? q.options[given] : "—"}
                                </p>
                                {!correct && (
                                    <p className="text-sm text-[#cfcfcf] mt-1">Correct answer: {q.options[q.answer]}</p>
                                )}
                                <p className="text-sm text-[#8a8a8a] mt-2">{q.explanation}</p>
                                <a href={q.link.href} className="inline-block text-sm text-[#f5f2eb] underline mt-2 hover:text-white">
                                    Read more: {q.link.label}
                                </a>
                            </li>
                        );
                    })}
                </ol>
            </section>

            <div className="mt-6">
                <button type="button" onClick={start} className={btnSecondary} data-testid="quiz-retry">
                    Try a new set of questions
                </button>
            </div>
        </div>
    );
}
