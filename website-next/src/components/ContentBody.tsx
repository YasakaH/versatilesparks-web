import React from "react";

interface ContentBodyProps {
    body: string;
    className?: string;
}

const INLINE_RE = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;

function renderInline(text: string, keyBase: string) {
    const parts = text.split(INLINE_RE).filter((p) => p !== "");
    return parts.map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**")) {
            return (
                <strong key={`${keyBase}-${i}`} className="text-[#f2f2f2]">
                    {part.slice(2, -2)}
                </strong>
            );
        }
        if (part.startsWith("`") && part.endsWith("`")) {
            return (
                <code key={`${keyBase}-${i}`} className="bg-[#111111] border border-[#242424] px-1.5 py-0.5 rounded text-xs font-mono text-[#f2f2f2]">
                    {part.slice(1, -1)}
                </code>
            );
        }
        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) {
            return (
                <a
                    key={`${keyBase}-${i}`}
                    href={link[2]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#7aa2f7] underline underline-offset-2 hover:text-[#9bb8f8]"
                >
                    {link[1]}
                </a>
            );
        }
        return <span key={`${keyBase}-${i}`}>{part}</span>;
    });
}

function splitBlocks(body: string): string[] {
    const blocks: string[] = [];
    let i = 0;
    const n = body.length;

    const isFenceStart = (idx: number) =>
        body.startsWith("```", idx) && (idx === 0 || body[idx - 1] === "\n");

    while (i < n) {
        while (i < n && body[i] === "\n") i++;
        if (i >= n) break;

        if (isFenceStart(i)) {
            const afterOpen = i + 3;
            const close = body.indexOf("\n```", afterOpen);
            if (close === -1) {
                blocks.push(body.slice(i));
                break;
            }
            let end = close + 4; // \n```
            blocks.push(body.slice(i, end));
            i = end;
            continue;
        }

        let j = i;
        while (j < n) {
            if (body.startsWith("\n\n", j)) break;
            if (body.startsWith("\n```", j)) break;
            j++;
        }
        const chunk = body.slice(i, j).trim();
        if (chunk) blocks.push(chunk);
        i = j;
    }
    return blocks;
}

function isSeparatorRow(line: string): boolean {
    return /^\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(line.trim());
}

function splitRow(line: string): string[] {
    let raw = line.trim();
    if (raw.startsWith("|")) raw = raw.slice(1);
    if (raw.endsWith("|")) raw = raw.slice(0, -1);
    return raw.split("|").map((cell) => cell.trim());
}

function isTable(block: string): boolean {
    const lines = block.split("\n").filter((l) => l.trim() !== "");
    if (lines.length < 2) return false;
    if (!lines.every((l) => l.trim().startsWith("|"))) return false;
    return lines.some(isSeparatorRow) || lines.length >= 2;
}

function renderTable(block: string, key: number) {
    const lines = block.split("\n").filter((l) => l.trim() !== "");
    const sepIndex = lines.findIndex(isSeparatorRow);
    const headerLines = sepIndex >= 0 ? lines.slice(0, sepIndex) : [lines[0]];
    const bodyLines = sepIndex >= 0 ? lines.slice(sepIndex + 1) : lines.slice(1);
    const headers = splitRow(headerLines[0] || "");

    return (
        <div key={key} className="overflow-x-auto my-4">
            <table className="w-full text-xs border-collapse border border-[#242424]">
                <thead>
                    <tr className="bg-[#111111]">
                        {headers.map((cell, i) => (
                            <th key={i} className="border border-[#242424] px-3 py-2 text-left font-bold text-[#f2f2f2] font-sans">
                                {renderInline(cell, `th-${key}-${i}`)}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {bodyLines.map((line, r) => (
                        <tr key={r}>
                            {splitRow(line).map((cell, c) => (
                                <td key={c} className="border border-[#242424] px-3 py-2 text-[#8a8a8a] font-sans align-top">
                                    {renderInline(cell, `td-${key}-${r}-${c}`)}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

/**
 * ContentBody — shared renderer for the `body` markdown field stored on
 * concepts, recipes, books, and articles in knowledge-base.json. Handles a
 * small, fixed subset of markdown: paragraphs, ##/### headings, **bold**,
 * `inline code`, [links](url), --- rules, ordered and unordered lists,
 * pipe tables, and ``` fenced code blocks (blank lines inside a fence stay
 * in the block). Anything richer should go through a real MDX pipeline; this
 * keeps the static-export bundle tiny and dependency-free.
 */
export default function ContentBody({ body, className = "" }: ContentBodyProps) {
    const paragraphs = splitBlocks(body);
    return (
        <div className={`prose prose-invert max-w-none text-[#8a8a8a] leading-relaxed text-sm md:text-md space-y-4 font-sans py-4 border-t border-[#242424] ${className}`}>
            {paragraphs.map((para: string, idx: number) => {
                if (para.trim() === "---") {
                    return <hr key={idx} className="border-[#242424] my-4" />;
                }
                if (para.startsWith("```")) {
                    const code = para.replace(/^```[^\n]*\n?/, "").replace(/\n?```$/, "");
                    return (
                        <pre key={idx} className="bg-[#111111] border border-[#242424] p-4 rounded text-xs font-mono text-[#f2f2f2] overflow-x-auto my-4">
                            <code>{code}</code>
                        </pre>
                    );
                }
                const heading = para.match(/^(#{2,3})\s+(.+)$/);
                if (heading) {
                    const Tag = heading[1].length === 2 ? "h2" : "h3";
                    return (
                        <Tag key={idx} className="text-lg font-bold text-[#f2f2f2] mt-6 mb-2 font-mono">
                            {renderInline(heading[2], `h-${idx}`)}
                        </Tag>
                    );
                }
                if (isTable(para)) {
                    return renderTable(para, idx);
                }
                if (/^(\d+\.\s)/m.test(para)) {
                    return (
                        <ol key={idx} className="list-decimal pl-5 space-y-2">
                            {para.split("\n").map((li: string, lidx: number) => (
                                <li key={lidx}>{renderInline(li.replace(/^\d+\.\s*/, ""), `ol-${idx}-${lidx}`)}</li>
                            ))}
                        </ol>
                    );
                }
                if (/^- /.test(para)) {
                    return (
                        <ul key={idx} className="list-disc pl-5 space-y-2">
                            {para.split("\n").map((li: string, lidx: number) => (
                                <li key={lidx}>{renderInline(li.replace(/^- /, ""), `ul-${idx}-${lidx}`)}</li>
                            ))}
                        </ul>
                    );
                }
                return <p key={idx}>{renderInline(para, `p-${idx}`)}</p>;
            })}
        </div>
    );
}
