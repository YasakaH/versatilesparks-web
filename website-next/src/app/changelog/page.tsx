import LegalLayout, { legalMetadata } from "../../components/LegalLayout";

export const dynamic = "force-static";

export const metadata = legalMetadata(
    "Book changelog",
    "Version history for the Python Browser Automation Cookbook and the Browser Automation Playbook.",
    "/changelog"
);

export default function Page() {
    return (
        <LegalLayout
            title="Book changelog"
            description="Version history for the Python Browser Automation Cookbook and the Browser Automation Playbook."
        >
            <p>
                The books are updated over time, like software. This page lists
                what changed in each edition. Both books include free updates.
                Known corrections are tracked on the{" "}
                <a href="/errata/" className="text-[#f5f2eb] underline hover:text-[#f2f2f2]">Errata</a> page.
            </p>

            <h2 className="text-lg font-bold text-[#f5f2eb] font-mono">Python Browser Automation Cookbook</h2>

            <h3 className="text-md font-bold text-[#f5f2eb] font-mono">Kindle edition update submitted 31 December 2026</h3>
            <ul>
                <li>Added a closing page, &quot;Where to go next&quot;, which points to the Browser Automation Playbook and asks for an honest review.</li>
                <li>Added the closing page to the Kindle table of contents.</li>
            </ul>

            <h3 className="text-md font-bold text-[#f5f2eb] font-mono">Version 1.0.0, July 2026</h3>
            <ul>
                <li>Initial release.</li>
            </ul>

            <h2 className="text-lg font-bold text-[#f5f2eb] font-mono">Browser Automation Playbook</h2>

            <h3 className="text-md font-bold text-[#f5f2eb] font-mono">Kindle edition update submitted 31 December 2026</h3>
            <ul>
                <li>Added a closing page, &quot;Before or after this book&quot;, which points to the Python Browser Automation Cookbook and asks for an honest review.</li>
                <li>Added the closing page to the Kindle table of contents.</li>
            </ul>

            <h3 className="text-md font-bold text-[#f5f2eb] font-mono">Version 2.0.0, July 2026</h3>
            <ul>
                <li>Initial Production Engineering Edition release.</li>
                <li>Includes the Production Reference Library: Architecture Field Guide, Failure Playbook, Pattern Catalog, Design Review Checklist, and War Stories.</li>
            </ul>

            <h2 className="text-lg font-bold text-[#f5f2eb] font-mono">Corrections</h2>
            <p>
                Found a mistake? The{" "}
                <a href="/errata/" className="text-[#f5f2eb] underline hover:text-[#f2f2f2]">Errata</a> page explains how to report it.
            </p>
        </LegalLayout>
    );
}
