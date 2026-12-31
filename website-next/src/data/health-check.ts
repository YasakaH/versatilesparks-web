// Data for the Scraper Health Check (/health-check/).
// Recipe and chapter references come from the published tables of contents:
// Cookbook (30 recipes) and Playbook (Production Engineering Edition).

export interface HealthOption {
    label: string;
    /** Failure mode ids this answer points to. */
    modes: string[];
}

export interface HealthQuestion {
    id: string;
    topic: string;
    question: string;
    options: HealthOption[];
}

export interface FailureMode {
    id: string;
    name: string;
    why: string;
    where: string;
    /** Which book fits this failure mode best. */
    book: "cookbook" | "playbook";
}

export const HEALTH_QUESTIONS: HealthQuestion[] = [
    {
        id: "library",
        topic: "Library",
        question: "Which library drives the browser in your scraper?",
        options: [
            { label: "nodriver", modes: [] },
            { label: "undetected-chromedriver or SeleniumBase UC mode", modes: ["driver"] },
            { label: "Selenium or Playwright with default settings", modes: ["driver"] },
            { label: "Not sure, or a mix of tools", modes: ["driver"] },
        ],
    },
    {
        id: "headless",
        topic: "Headless",
        question: "How does the browser run?",
        options: [
            { label: "With a visible window (on a desktop, or on a server with a virtual display)", modes: [] },
            { label: "Headless, with default settings", modes: ["headless"] },
            { label: "Headless on a server or in Docker", modes: ["headless", "environment"] },
            { label: "Not sure", modes: ["headless"] },
        ],
    },
    {
        id: "proxies",
        topic: "Proxies",
        question: "How do you use proxies?",
        options: [
            { label: "No proxies", modes: [] },
            { label: "Proxies that need no login", modes: [] },
            { label: "Proxies with a username and password", modes: ["proxy"] },
            { label: "Rotating proxies that can change IP during a run", modes: ["proxy"] },
        ],
    },
    {
        id: "blocks",
        topic: "Blocks",
        question: "How often do you hit Cloudflare checks, 403 errors or CAPTCHAs?",
        options: [
            { label: "Rarely or never", modes: [] },
            { label: "Sometimes", modes: ["blocks"] },
            { label: "Often, on most runs", modes: ["blocks"] },
            { label: "The page loads, but the data I need is missing or empty", modes: ["blocks", "waits"] },
        ],
    },
    {
        id: "sessions",
        topic: "Sessions",
        question: "How do you handle logins between runs?",
        options: [
            { label: "The target needs no login", modes: [] },
            { label: "A fresh browser each run, and the script logs in again", modes: ["sessions"] },
            { label: "Saved cookies are loaded into a new browser", modes: [] },
            { label: "A persistent browser profile is reused", modes: [] },
        ],
    },
    {
        id: "concurrency",
        topic: "Concurrency",
        question: "How many browsers or workers run at the same time?",
        options: [
            { label: "One at a time", modes: [] },
            { label: "Several, each with its own profile folder", modes: [] },
            { label: "Several workers that share one profile folder", modes: ["profiles"] },
            { label: "Not sure", modes: ["profiles"] },
        ],
    },
    {
        id: "monitoring",
        topic: "Monitoring",
        question: "How do you find out that a run failed or returned bad data?",
        options: [
            { label: "Logs, screenshots or alerts from the run itself", modes: [] },
            { label: "I check the logs afterwards", modes: [] },
            { label: "When someone notices missing or wrong data", modes: ["silent"] },
            { label: "Nothing checks the runs right now", modes: ["silent"] },
        ],
    },
];

export const FAILURE_MODES: FailureMode[] = [
    {
        id: "driver",
        name: "Automation signals from the browser driver",
        why: "Tools that drive Chrome through WebDriver can leave signals that bot checks look for, such as navigator.webdriver.",
        where: "Cookbook Recipe 28: Build Automation That Resembles Normal Usage / Playbook Chapter 7: Stealth and Resilience",
        book: "cookbook",
    },
    {
        id: "headless",
        name: "Headless browser signals",
        why: "Headless Chrome identifies itself in its user agent, and several public bot-check pages flag that string.",
        where: "Cookbook Recipe 4: Customize Browser Startup Options / Playbook Chapter 1: Browser Lifecycle & Infrastructure",
        book: "cookbook",
    },
    {
        id: "proxy",
        name: "Proxy logins and IP changes mid-session",
        why: "Chrome doesn't take proxy logins the way curl does, and a login cookie that suddenly arrives from a different IP is a common reason sessions get challenged.",
        where: "Cookbook Recipe 21: Reuse Authenticated Sessions / Playbook Chapter 10: Browser Reliability & Fingerprints (Recipe 39, Regional Configuration Testing)",
        book: "playbook",
    },
    {
        id: "blocks",
        name: "Blocks, 403 errors and challenge pages",
        why: "Anti-bot systems look at browser signals, request patterns and behaviour together, so one odd signal can be enough to trigger a check.",
        where: "Cookbook Recipe 28: Build Automation That Resembles Normal Usage / Playbook Chapter 7: Stealth and Resilience",
        book: "cookbook",
    },
    {
        id: "sessions",
        name: "Logging in again on every run",
        why: "Logging in on every run is slow and raises the risk of rate limits, CAPTCHAs or account lockouts.",
        where: "Cookbook Recipe 3: Reuse a Browser Profile Across Sessions and Recipe 21: Reuse Authenticated Sessions / Playbook Chapter 5: Authentication and Session Management",
        book: "cookbook",
    },
    {
        id: "profiles",
        name: "Profiles shared between workers",
        why: "Chrome locks a profile folder while it is open, and workers that share one profile can end up with a locked profile or mixed-up sessions.",
        where: "Cookbook Recipe 22: Manage Multiple Accounts / Playbook Chapter 10: Browser Reliability & Fingerprints (Recipe 38, Browser Profile Isolation)",
        book: "playbook",
    },
    {
        id: "waits",
        name: "Acting before the page is ready",
        why: "A page can fire its load event before the data you need is on the page, so the scraper reads too early and saves empty results.",
        where: "Cookbook Recipe 9: Wait for Meaningful State / Playbook Chapter 3: Reliability & Failure Recovery",
        book: "cookbook",
    },
    {
        id: "silent",
        name: "Failures nobody notices",
        why: "A scraper can finish without an error and still save empty or wrong data, and without logs or checks that can go unnoticed for weeks.",
        where: "Cookbook Recipe 11: Add Useful Logging / Playbook Chapter 12: Production Automation Systems (Recipe 49, Observability and Metrics)",
        book: "playbook",
    },
    {
        id: "environment",
        name: "A setup that works on a laptop but not on a server",
        why: "Servers and Docker images often lack a display, fonts or libraries that a desktop has, so the same script can behave differently there.",
        where: "Cookbook Recipe 12: Customize Cookbook Configuration / Playbook Chapter 12: Production Automation Systems (Recipe 46, Deploy Browser Automation with Docker)",
        book: "playbook",
    },
];

export const TOTAL_MODES = 9;
