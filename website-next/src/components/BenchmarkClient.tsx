"use client";

import React, { useMemo, useState } from "react";
import type { BenchmarkPayload, BenchmarkRow } from "../lib/benchmark";

type SortKey = "score" | "name" | "mode" | string;

export default function BenchmarkClient({ data }: { data: BenchmarkPayload }) {
  const [modeFilter, setModeFilter] = useState<"all" | "headful" | "headless">("all");
  const [sortKey, setSortKey] = useState<SortKey>("score");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === "desc" ? "asc" : "desc"));
    } else {
      setSortKey(key);
      setSortDir(key === "name" || key === "mode" ? "asc" : "desc");
    }
  };

  const rows = useMemo(() => {
    const filtered = data.results.filter((r) =>
      modeFilter === "all" ? true : r.mode === modeFilter
    );
    const rankStatus = (s?: string) => (s === "pass" ? 2 : s === "fail" ? 1 : 0);

    return [...filtered].sort((a: BenchmarkRow, b: BenchmarkRow) => {
      let cmp = 0;
      if (sortKey === "score") {
        cmp = a.score_pct - b.score_pct || a.passed_count - b.passed_count;
      } else if (sortKey === "name") {
        cmp = a.name.localeCompare(b.name);
      } else if (sortKey === "mode") {
        cmp = a.mode.localeCompare(b.mode);
      } else {
        cmp =
          rankStatus(a.checks[sortKey]?.status) -
          rankStatus(b.checks[sortKey]?.status);
      }
      if (cmp === 0) {
        cmp = a.name.localeCompare(b.name) || a.mode.localeCompare(b.mode);
      }
      return sortDir === "desc" ? -cmp : cmp;
    });
  }, [data.results, modeFilter, sortKey, sortDir]);

  const sortArrow = (key: SortKey) => {
    if (sortKey !== key) return " ↕";
    return sortDir === "desc" ? " ↓" : " ↑";
  };

  const copyShareUrl = async () => {
    try {
      await navigator.clipboard.writeText("https://versatilesparks.qzz.io/benchmark/");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 font-mono text-xs">
          {(["all", "headful", "headless"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setModeFilter(m)}
              className={
                modeFilter === m
                  ? "px-3 py-1.5 rounded border border-[#f5f2eb] bg-[#f5f2eb] text-[#090909] font-semibold cursor-pointer"
                  : "px-3 py-1.5 rounded border border-[#242424] bg-[#111111] text-[#8a8a8a] hover:text-[#f2f2f2] cursor-pointer"
              }
            >
              {m === "all" ? "All modes" : m === "headful" ? "Headful (Xvfb)" : "Headless"}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3 text-xs font-mono text-[#8a8a8a]">
          <span>Click any column header to sort · Click a row for details</span>
        </div>
      </div>

      <p className="text-sm text-[#9a9a9a]">Each tool is tested twice: with a visible browser window (headful) and in hidden headless mode. Same version, different launch mode.</p>

      <div className="overflow-x-auto rounded-lg border border-[#242424] bg-[#111111]">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="border-b border-[#242424] bg-[#0c0c0c] font-mono text-[11px] uppercase tracking-wider text-[#8a8a8a]">
              <th className="py-3 px-4">
                <button
                  type="button"
                  onClick={() => handleSort("name")}
                  className="hover:text-[#f5f2eb] cursor-pointer"
                >
                  Tool{sortArrow("name")}
                </button>
              </th>
              <th className="py-3 px-3 text-center">
                <button
                  type="button"
                  onClick={() => handleSort("mode")}
                  className="hover:text-[#f5f2eb] cursor-pointer"
                >
                  Mode{sortArrow("mode")}
                </button>
              </th>
              <th className="py-3 px-3 text-center">
                <button
                  type="button"
                  onClick={() => handleSort("score")}
                  className="hover:text-[#f5f2eb] cursor-pointer"
                >
                  Score{sortArrow("score")}
                </button>
              </th>
              {data.sites.map((site) => (
                <th key={site.id} className="py-3 px-2.5 text-center whitespace-nowrap">
                  <button
                    type="button"
                    onClick={() => handleSort(site.id)}
                    title={site.name}
                    className="hover:text-[#f5f2eb] cursor-pointer"
                  >
                    {site.short_name}
                    {sortArrow(site.id)}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1e1e1e]">
            {rows.map((row) => {
              const isOpen = expandedId === row.id;
              const scoreColor =
                row.score_pct >= 80
                  ? "text-emerald-300"
                  : row.score_pct >= 50
                  ? "text-amber-300"
                  : "text-red-300";

              return (
                <React.Fragment key={row.id}>
                  <tr
                    onClick={() => setExpandedId(isOpen ? null : row.id)}
                    className="hover:bg-[#161616] transition-colors cursor-pointer"
                  >
                    <td className="py-3 px-4 whitespace-nowrap">
                      <div className="font-semibold text-[#f2f2f2]">
                        {row.name}{" "}
                        <span className="font-mono text-[11px] font-normal text-[#8a8a8a]">
                          v{row.version}
                        </span>
                      </div>
                      <div className="font-mono text-[11px] text-[#6f6f6f]">
                        {row.config_note}
                      </div>
                    </td>
                    <td className="py-3 px-3 text-center">
                      <span
                        className={
                          row.mode === "headful"
                            ? "inline-block font-mono text-[11px] px-2 py-0.5 rounded border border-[#3a372f] bg-[#1d1c19] text-[#f5f2eb]"
                            : "inline-block font-mono text-[11px] px-2 py-0.5 rounded border border-[#242424] bg-[#0e0e0e] text-[#8a8a8a]"
                        }
                      >
                        {row.mode}
                      </span>
                    </td>
                    <td className={`py-3 px-3 text-center font-mono font-bold whitespace-nowrap ${scoreColor}`}>
                      {row.passed_count}/{row.total_count}{" "}
                      <span className="font-normal text-xs opacity-80">
                        ({row.score_pct}%)
                      </span>
                    </td>
                    {data.sites.map((site) => {
                      const chk = row.checks[site.id];
                      const st = chk?.status ?? "error";
                      const pill =
                        st === "pass"
                          ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/35"
                          : st === "fail"
                          ? "bg-red-500/15 text-red-300 border-red-500/35"
                          : "bg-amber-500/15 text-amber-300 border-amber-500/35";
                      return (
                        <td key={site.id} className="py-3 px-2.5 text-center">
                          <span
                            title={chk?.summary || ""}
                            className={`inline-block font-mono text-[10px] font-bold tracking-wider px-2 py-0.5 rounded border ${pill}`}
                          >
                            {st === "pass" ? "PASS" : st === "fail" ? "FAIL" : "ERR"}
                          </span>
                        </td>
                      );
                    })}
                  </tr>
                  {isOpen && (
                    <tr className="bg-[#0d0d0d]">
                      <td colSpan={3 + data.sites.length} className="px-4 py-3">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
                          {data.sites.map((site) => {
                            const chk = row.checks[site.id];
                            return (
                              <div
                                key={site.id}
                                className="rounded border border-[#242424] bg-[#141414] p-2.5"
                              >
                                <div className="flex items-center justify-between gap-2 mb-1">
                                  <a
                                    href={site.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="font-mono font-semibold text-[#f5f2eb] hover:underline"
                                    onClick={(e) => e.stopPropagation()}
                                  >
                                    {site.name} ↗
                                  </a>
                                  <span
                                    className={
                                      chk?.status === "pass"
                                        ? "font-mono text-[10px] text-emerald-300"
                                        : chk?.status === "fail"
                                        ? "font-mono text-[10px] text-red-300"
                                        : "font-mono text-[10px] text-amber-300"
                                    }
                                  >
                                    {(chk?.status || "err").toUpperCase()}
                                  </span>
                                </div>
                                <div className="text-[#a0a0a0] font-mono text-[11px] leading-snug">
                                  {chk?.summary || "No detail recorded"}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#242424] bg-[#111111] px-4 py-3 text-xs font-mono">
        <span className="text-[#f5f2eb]">
          Results change weekly. Bookmark this.
        </span>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={copyShareUrl}
            className="px-3 py-1 rounded border border-[#2e2e2e] bg-[#161616] text-[#f2f2f2] hover:border-[#f5f2eb] cursor-pointer"
          >
            {copied ? "Link copied" : "Copy link"}
          </button>
          <a
            href="https://github.com/YasakaH/scraper-detection-benchmark/blob/main/results/latest.json"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#8a8a8a] hover:text-[#f5f2eb]"
          >
            Raw JSON ↗
          </a>
        </div>
      </div>
    </div>
  );
}
