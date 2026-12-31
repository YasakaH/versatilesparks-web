export interface CompareRow {
    label: string;
    a: string;
    b: string;
}

export interface CompareFaq {
    q: string;
    a: string;
}

export interface CompareLink {
    href: string;
    label: string;
}

export interface CompareContent {
    slug: string;
    title: string;
    metaTitle: string;
    description: string;
    intro: string[];
    columns: [string, string];
    rows: CompareRow[];
    sections: { heading: string; paragraphs: string[] }[];
    faqs: CompareFaq[];
    related: CompareLink[];
    cta: {
        book: "cookbook" | "playbook";
        heading: string;
        text: string;
        label: string;
    };
}

export const BENCHMARK_URL = "/benchmark/";

export const COMPARE_PAGES: CompareContent[] = [
    {
        slug: "nodriver-vs-playwright-stealth",
        title: "nodriver vs Playwright stealth",
        metaTitle: "nodriver vs Playwright Stealth: A Fair Comparison for Python Scraping",
        description:
            "How nodriver compares with Playwright plus a stealth plugin for Python scraping: architecture, defaults, maintenance and what our weekly detection benchmark shows.",
        intro: [
            "Playwright is a browser automation library built mainly for testing. \"Playwright stealth\" usually means Playwright plus a plugin or patched build that tries to hide signs of automation. nodriver is a Python library that talks to Chrome directly through the Chrome DevTools Protocol (CDP), with no WebDriver in between.",
            "This page compares them for one job: collecting data from sites that check for bots. It is not a verdict on which library is better overall. For testing your own web app, Playwright's test runner, auto-waiting and cross-browser support are strong reasons to choose it.",
        ],
        columns: ["nodriver", "Playwright + stealth"],
        rows: [
            { label: "How it controls Chrome", a: "Directly over CDP, no separate driver binary", b: "Through Playwright's own protocol and driver; stealth adds scripts or patches on top" },
            { label: "Language", a: "Python, async", b: "Python, Node.js, Java, .NET" },
            { label: "Licence", a: "AGPL-3.0", b: "Playwright: Apache-2.0. Stealth add-ons vary by project" },
            { label: "Built-in test runner", a: "No", b: "Yes" },
            { label: "Browsers", a: "Chrome and Chromium-based browsers", b: "Chromium, Firefox and WebKit" },
            { label: "Maintenance of stealth", a: "Part of the library itself", b: "Depends on the add-on. playwright-stealth describes itself as a port of puppeteer-extra-plugin-stealth and says not to expect it to get past more than the simplest bot checks" },
        ],
        sections: [
            {
                heading: "What our benchmark shows",
                paragraphs: [
                    "Our weekly benchmark runs five Python tools in default configuration, both headful (a visible window under Xvfb) and headless, against six public bot-detection test pages. In the first run, on Chrome 157, headful nodriver passed 6 of 6 pages. Default Playwright passed 0 of 6, both headful and headless.",
                    "The benchmark does not test Playwright with a stealth plugin or a patched build, so it says nothing about how those setups score. It also tests public detection test pages, not commercial websites. Treat it as a check of default settings, not a ranking of every possible setup.",
                    "Headless mode matters for every tool. In the same run, headless nodriver passed 0 of 6, because headless Chrome sends \"HeadlessChrome\" in its user agent.",
                ],
            },
            {
                heading: "When each one fits",
                paragraphs: [
                    "Choose Playwright when you test your own application, need Firefox or WebKit, or want its test runner and tooling. Add a stealth layer only after checking that the add-on is maintained and that you understand what it changes.",
                    "Choose nodriver when the job is data collection from sites that screen out automated browsers, and you are comfortable with async Python. If you build a commercial product on nodriver, check the AGPL-3.0 licence first.",
                    "Some teams use both: Playwright for their test suite, and nodriver for collection jobs.",
                ],
            },
            {
                heading: "Where the books cover this",
                paragraphs: [
                    "Cookbook Recipe 28 (Build Automation That Resembles Normal Usage) covers the signals that make automation stand out. Playbook Chapter 7 (Stealth and Resilience) goes further into how anti-bot systems judge a browser, and Playbook Chapter 10 (Browser Reliability & Fingerprints) covers differences between environments.",
                ],
            },
        ],
        faqs: [
            {
                q: "Is nodriver better than Playwright for scraping?",
                a: "For scraping sites that check for bots, nodriver's defaults did better in our benchmark: headful nodriver passed 6 of 6 public test pages, while default Playwright passed 0 of 6. For testing your own web app, Playwright is usually the better fit. The benchmark does not include Playwright with stealth add-ons.",
            },
            {
                q: "Does Playwright stealth make Playwright undetectable?",
                a: "No tool can promise that. The playwright-stealth package describes itself as a port of puppeteer-extra-plugin-stealth and says not to expect it to get past more than the simplest bot detection. Detection methods change, so test against the sites you actually work with.",
            },
            {
                q: "Does nodriver work in headless mode?",
                a: "It runs headless, but in our first benchmark run headless nodriver passed 0 of 6 test pages, because headless Chrome sends HeadlessChrome in its user agent. Headful nodriver passed 6 of 6.",
            },
            {
                q: "Can I use nodriver in a commercial product?",
                a: "nodriver is licensed under AGPL-3.0, which has obligations if you modify it and offer it to users over a network. Read the licence, or ask whoever handles licensing at your company, before building a product on it.",
            },
        ],
        related: [
            { href: "/blog/nodriver-vs-playwright/", label: "nodriver vs Playwright in 2026" },
            { href: "/compare/puppeteer-extra-stealth-python/", label: "puppeteer-extra-stealth equivalents in Python" },
            { href: "/benchmark/", label: "Weekly scraper detection benchmark" },
        ],
        cta: {
            book: "cookbook",
            heading: "Working with nodriver on sites that check for bots?",
            text: "The Python Browser Automation Cookbook has 30 nodriver recipes, including Recipe 28 on automation that resembles normal usage.",
            label: "Get the Python Browser Automation Cookbook ($29)",
        },
    },
    {
        slug: "undetected-chromedriver-alternatives",
        title: "undetected-chromedriver alternatives",
        metaTitle: "undetected-chromedriver Alternatives: nodriver, SeleniumBase UC and More",
        description:
            "Alternatives to undetected-chromedriver for Python scraping, compared fairly: nodriver, SeleniumBase UC mode and Selenium with stealth patches, with results from our weekly benchmark.",
        intro: [
            "undetected-chromedriver is a modified Selenium ChromeDriver that patches the driver to reduce automation signals. Its GitHub repository describes nodriver as its successor, written by the same author.",
            "If you are looking for an alternative, the right choice depends on whether you want to keep Selenium-style code, move to async Python, or stay close to the original project.",
        ],
        columns: ["Option", "What it is"],
        rows: [
            { label: "nodriver", a: "Successor to undetected-chromedriver", b: "Async Python library that talks to Chrome over CDP, with no ChromeDriver binary. AGPL-3.0." },
            { label: "SeleniumBase UC mode", a: "Selenium-based", b: "SeleniumBase's undetected mode, started with Driver(uc=True). Keeps a Selenium-style API." },
            { label: "selenium-stealth", a: "Selenium add-on", b: "A package that applies stealth changes to Selenium. Its GitHub repository's last commit was in November 2020." },
            { label: "Stay on undetected-chromedriver", a: "Original project", b: "Still usable if it works for you. Its last commit on GitHub was in July 2025." },
        ],
        sections: [
            {
                heading: "What our benchmark shows",
                paragraphs: [
                    "In the first run of our weekly benchmark, on Chrome 157, with every tool in default configuration and headful (a visible window under Xvfb): nodriver passed 6 of 6 public bot-detection test pages, undetected-chromedriver passed 4 of 6, and SeleniumBase UC mode passed 3 of 6.",
                    "In headless mode, SeleniumBase UC mode passed 3 of 6, while nodriver and undetected-chromedriver passed 0 of 6. Headless Chrome sends \"HeadlessChrome\" in its user agent, which several test pages flag.",
                    "The benchmark uses public detection test pages, not commercial websites, and results can change from week to week as browsers and checks change.",
                ],
            },
            {
                heading: "Choosing an alternative",
                paragraphs: [
                    "If you want to keep writing Selenium-style code, SeleniumBase UC mode is the closest option. If you are open to async Python and want the project the original author describes as the successor, nodriver is the natural next step.",
                    "Moving from undetected-chromedriver to nodriver is not a line-by-line change: nodriver is async, and it does not use Selenium's API.",
                ],
            },
            {
                heading: "Where the books cover this",
                paragraphs: [
                    "Cookbook Recipe 1 (Launch and Close a Browser) starts with how nodriver runs Chrome. Cookbook Recipe 28 (Build Automation That Resembles Normal Usage) covers detection signals. Playbook Chapter 1 (Browser Lifecycle & Infrastructure) covers launching, profiles and startup options in production.",
                ],
            },
        ],
        faqs: [
            {
                q: "What is the successor to undetected-chromedriver?",
                a: "nodriver. Its GitHub repository describes it as the successor of undetected-chromedriver, and both projects are by the same author.",
            },
            {
                q: "Is SeleniumBase UC mode a good replacement for undetected-chromedriver?",
                a: "It is a reasonable choice if you want to keep a Selenium-style API. In our first benchmark run, headful SeleniumBase UC mode passed 3 of 6 public test pages and headful undetected-chromedriver passed 4 of 6. In headless mode, SeleniumBase UC mode passed 3 of 6 and undetected-chromedriver passed 0 of 6.",
            },
            {
                q: "Is undetected-chromedriver still maintained?",
                a: "The last commit on its GitHub repository was in July 2025, when we checked on 31 December 2026. Check the repository for newer activity before deciding.",
            },
            {
                q: "Does nodriver use Selenium?",
                a: "No. nodriver talks to Chrome directly through the Chrome DevTools Protocol and does not use ChromeDriver or Selenium's API.",
            },
        ],
        related: [
            { href: "/compare/selenium-alternatives-cloudflare/", label: "Selenium alternatives for Cloudflare-protected sites" },
            { href: "/compare/nodriver-vs-playwright-stealth/", label: "nodriver vs Playwright stealth" },
            { href: "/benchmark/", label: "Weekly scraper detection benchmark" },
        ],
        cta: {
            book: "cookbook",
            heading: "Moving to nodriver?",
            text: "The Python Browser Automation Cookbook has 30 nodriver recipes, starting with launching Chrome and reusing browser profiles.",
            label: "Get the Python Browser Automation Cookbook ($29)",
        },
    },
    {
        slug: "selenium-alternatives-cloudflare",
        title: "Selenium alternatives for Cloudflare-protected sites",
        metaTitle: "Selenium Alternatives for Cloudflare-Protected Sites (Python)",
        description:
            "Python alternatives to Selenium for sites behind Cloudflare checks: nodriver, undetected-chromedriver, SeleniumBase UC mode and Playwright, compared with results from our weekly benchmark.",
        intro: [
            "Default Selenium drives Chrome through ChromeDriver, and that leaves signals many bot checks look for, including navigator.webdriver. On sites behind Cloudflare or similar services, those signals can lead to a check page, a 403 error or a CAPTCHA.",
            "No library guarantees access to any site. What a library can change is how many automation signals the browser shows. This page compares common Python options on that basis, and it assumes you collect data you are allowed to collect, within the site's terms.",
        ],
        columns: ["Option", "What changes compared with Selenium"],
        rows: [
            { label: "nodriver", a: "Async Python, CDP directly", b: "No ChromeDriver and no WebDriver layer. Described by its author as the successor of undetected-chromedriver." },
            { label: "undetected-chromedriver", a: "Selenium-style API", b: "A patched ChromeDriver that reduces common automation signals." },
            { label: "SeleniumBase UC mode", a: "Selenium-style API", b: "SeleniumBase's undetected mode, started with Driver(uc=True)." },
            { label: "Playwright", a: "Different API, several languages", b: "Built for testing. Default Playwright showed WebDriver signals in our benchmark." },
        ],
        sections: [
            {
                heading: "What our benchmark shows",
                paragraphs: [
                    "In the first run of our weekly benchmark, on Chrome 157, with default configuration and headful (a visible window under Xvfb): nodriver passed 6 of 6 public bot-detection test pages, undetected-chromedriver passed 4 of 6, SeleniumBase UC mode passed 3 of 6, and Selenium and Playwright passed 0 of 6.",
                    "In headless mode, SeleniumBase UC mode passed 3 of 6, and nodriver, undetected-chromedriver, Selenium and Playwright passed 0 of 6. Headless Chrome sends \"HeadlessChrome\" in its user agent.",
                    "The benchmark does not test Cloudflare itself. It uses six public bot-detection test pages, so it shows which default setups expose common automation signals, not whether a tool will get through a particular site.",
                ],
            },
            {
                heading: "The library is only part of it",
                paragraphs: [
                    "Blocks also depend on request rate, IP reputation, session handling and how the script behaves on the page. Switching libraries does not fix a scraper that logs in on every run or sends requests too quickly.",
                ],
            },
            {
                heading: "Where the books cover this",
                paragraphs: [
                    "Cookbook Recipe 28 (Build Automation That Resembles Normal Usage) covers the signals that make automation stand out. Playbook Chapter 7 (Stealth and Resilience) covers how anti-bot systems such as Cloudflare judge a browser and its traffic. Playbook Chapter 5 (Authentication and Session Management) covers logins and session reuse.",
                ],
            },
        ],
        faqs: [
            {
                q: "Why does Selenium get blocked by Cloudflare?",
                a: "Default Selenium controls Chrome through ChromeDriver, which leaves automation signals such as navigator.webdriver. Bot checks can use these signals, together with request patterns and behaviour, to decide whether to show a check.",
            },
            {
                q: "What is the best Selenium alternative for Cloudflare-protected sites?",
                a: "There is no single best choice, and no tool guarantees access. In our first benchmark run, headful nodriver passed 6 of 6 public bot-detection test pages, undetected-chromedriver 4 of 6 and SeleniumBase UC mode 3 of 6, while Selenium passed 0 of 6. The benchmark does not test Cloudflare itself.",
            },
            {
                q: "Can I keep Selenium syntax and reduce detection?",
                a: "undetected-chromedriver and SeleniumBase UC mode both keep a Selenium-style API while reducing common automation signals.",
            },
            {
                q: "Is scraping Cloudflare-protected sites allowed?",
                a: "That depends on the site's terms, the data and your location. Check the terms and robots.txt, prefer an official API when one exists, and keep request rates modest.",
            },
        ],
        related: [
            { href: "/compare/undetected-chromedriver-alternatives/", label: "undetected-chromedriver alternatives" },
            { href: "/blog/nodriver-getting-blocked/", label: "Why your nodriver scraper gets blocked" },
            { href: "/benchmark/", label: "Weekly scraper detection benchmark" },
        ],
        cta: {
            book: "playbook",
            heading: "Running into checks and blocks?",
            text: "The Browser Automation Playbook covers stealth and resilience in Chapter 7, and sessions, environments and recovery in production.",
            label: "Get the Browser Automation Playbook ($59)",
        },
    },
    {
        slug: "puppeteer-extra-stealth-python",
        title: "puppeteer-extra-stealth equivalents in Python",
        metaTitle: "puppeteer-extra-stealth Equivalents in Python",
        description:
            "Python options for people coming from puppeteer-extra-plugin-stealth: playwright-stealth, Patchright, SeleniumBase UC mode, undetected-chromedriver and nodriver, with benchmark results.",
        intro: [
            "puppeteer-extra-plugin-stealth is a plugin for Puppeteer (and playwright-extra) in Node.js. It applies a set of evasion techniques that change how the browser looks to detection scripts. Puppeteer itself is a Node.js library, so Python users usually look for an equivalent rather than the plugin itself.",
            "The last release of puppeteer-extra-plugin-stealth on npm is 2.11.2, published in March 2023. If you rely on it, it is worth knowing which Python options exist and how actively they are maintained.",
        ],
        columns: ["Python option", "How it relates to puppeteer-extra stealth"],
        rows: [
            { label: "playwright-stealth", a: "Port of the same evasions", b: "Describes itself as a fork of a port of puppeteer-extra-plugin-stealth, and says not to expect it to get past more than the simplest bot detection." },
            { label: "Patchright", a: "Patched Playwright", b: "A patched version of Playwright for Python that its project describes as undetected and a drop-in replacement for Playwright." },
            { label: "SeleniumBase UC mode", a: "Different approach", b: "Selenium-based undetected mode. In our benchmark it passed 3 of 6 test pages, both headful and headless." },
            { label: "undetected-chromedriver", a: "Different approach", b: "Patched Selenium ChromeDriver. Headful, it passed 4 of 6 test pages in our benchmark." },
            { label: "nodriver", a: "Different approach", b: "Async Python over CDP, no driver binary. Headful, it passed 6 of 6 test pages in our benchmark." },
        ],
        sections: [
            {
                heading: "Two kinds of approach",
                paragraphs: [
                    "Stealth plugins mostly change what the page's JavaScript can see, by patching browser properties before the page loads. Other tools change how the browser is driven in the first place. nodriver, for example, talks to Chrome over CDP without a WebDriver layer.",
                    "Neither approach removes every signal, and detection methods change over time.",
                ],
            },
            {
                heading: "What our benchmark shows",
                paragraphs: [
                    "In the first run of our weekly benchmark, on Chrome 157, with default configuration and headful (a visible window under Xvfb): nodriver passed 6 of 6 public bot-detection test pages, undetected-chromedriver passed 4 of 6, SeleniumBase UC mode passed 3 of 6, and Playwright and Selenium passed 0 of 6.",
                    "The benchmark does not include puppeteer-extra-plugin-stealth, playwright-stealth or Patchright, so it does not compare those directly. In headless mode, headless Chrome sends \"HeadlessChrome\" in its user agent, and only SeleniumBase UC mode passed any pages (3 of 6).",
                ],
            },
            {
                heading: "Where the books cover this",
                paragraphs: [
                    "Cookbook Recipe 28 (Build Automation That Resembles Normal Usage) covers detection signals in nodriver. Playbook Chapter 7 (Stealth and Resilience) and Chapter 10 (Browser Reliability & Fingerprints) cover how anti-bot systems read a browser and how environments differ.",
                ],
            },
        ],
        faqs: [
            {
                q: "Is there a Python version of puppeteer-extra-plugin-stealth?",
                a: "The closest match is playwright-stealth, which describes itself as a fork of a port of puppeteer-extra-plugin-stealth. It also says not to expect it to get past more than the simplest bot detection.",
            },
            {
                q: "Is puppeteer-extra-plugin-stealth still maintained?",
                a: "The last release on npm is 2.11.2, published in March 2023, when we checked on 31 December 2026.",
            },
            {
                q: "What can I use in Python instead of Puppeteer with stealth?",
                a: "Common options are playwright-stealth, Patchright, SeleniumBase UC mode, undetected-chromedriver and nodriver. They differ in API, approach and maintenance, so test them against the sites you work with.",
            },
            {
                q: "Does nodriver use stealth plugins?",
                a: "No. nodriver talks to Chrome directly through the Chrome DevTools Protocol and does not rely on a stealth plugin.",
            },
        ],
        related: [
            { href: "/compare/nodriver-vs-playwright-stealth/", label: "nodriver vs Playwright stealth" },
            { href: "/compare/undetected-chromedriver-alternatives/", label: "undetected-chromedriver alternatives" },
            { href: "/benchmark/", label: "Weekly scraper detection benchmark" },
        ],
        cta: {
            book: "cookbook",
            heading: "Coming to Python and nodriver from Puppeteer?",
            text: "The Python Browser Automation Cookbook has 30 nodriver recipes, from launching Chrome to automation that resembles normal usage.",
            label: "Get the Python Browser Automation Cookbook ($29)",
        },
    },
];

export function getComparePage(slug: string): CompareContent | undefined {
    return COMPARE_PAGES.find((p) => p.slug === slug);
}
