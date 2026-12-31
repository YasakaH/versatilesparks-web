import fallbackData from "../data/benchmark-fallback.json";

export interface SiteCheck {
  status: "pass" | "fail" | "error";
  passed: boolean | null;
  summary: string;
  details: Record<string, unknown>;
}

export interface BenchmarkSite {
  id: string;
  name: string;
  short_name: string;
  url: string;
  what: string;
}

export interface BenchmarkRow {
  id: string;
  tool_id: string;
  name: string;
  version: string;
  mode: "headful" | "headless";
  config_note: string;
  status: string;
  error?: string | null;
  elapsed_s: number;
  passed_count: number;
  evaluated_count: number;
  total_count: number;
  score_pct: number;
  checks: Record<string, SiteCheck>;
}

export interface BenchmarkPayload {
  schema_version: number;
  run_date_utc: string;
  run_date: string;
  chrome_version: string;
  python_version: string;
  os: string;
  methodology: string;
  sites: BenchmarkSite[];
  results: BenchmarkRow[];
}

const RAW_RESULTS_URL =
  "https://raw.githubusercontent.com/YasakaH/scraper-detection-benchmark/main/results/latest.json";

export async function getBenchmarkData(): Promise<BenchmarkPayload> {
  try {
    const res = await fetch(RAW_RESULTS_URL, {
      headers: { Accept: "application/json" },
      cache: "no-store",
    });
    if (res.ok) {
      const json = (await res.json()) as BenchmarkPayload;
      if (json && Array.isArray(json.results) && Array.isArray(json.sites)) {
        return json;
      }
    }
  } catch {
    // Fall back to committed snapshot when building offline
  }
  return fallbackData as unknown as BenchmarkPayload;
}
