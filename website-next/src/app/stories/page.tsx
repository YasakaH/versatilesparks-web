import LegalLayout, { legalMetadata } from "../../components/LegalLayout";

export const dynamic = "force-static";

export const metadata = legalMetadata(
    "Reader stories",
    "Used an idea from the Python Browser Automation Cookbook or the Browser Automation Playbook? Share what you built and get featured here with a link back to your project.",
    "/stories"
);

export default function Page() {
    return (
        <LegalLayout
            title="Reader stories"
            description="Used an idea from the Python Browser Automation Cookbook or the Browser Automation Playbook? Share what you built and get featured here with a link back to your project."
        >
            <p>
                The most useful thing a reader can share is what happened after
                they tried an idea from one of the books. If you used one idea in a
                real project, at work or on your own, I would like to hear about it.
            </p>

            <h2 className="text-lg font-bold text-[#f5f2eb] font-mono">What to send</h2>
            <ul>
                <li>Which book, and which recipe or chapter the idea came from.</li>
                <li>What you built, in a few sentences.</li>
                <li>What worked, and anything that did not.</li>
                <li>A link to your project, repo, or post, if you have one and want it shared.</li>
                <li>The name you want shown. A first name or handle is fine.</li>
            </ul>

            <h2 className="text-lg font-bold text-[#f5f2eb] font-mono">What you get</h2>
            <p>
                Selected stories are featured on this page with your permission,
                with a link back to your project, repo, or site if you share one.
                Nothing is published without your OK, and you can ask for your story
                to be removed at any time.
            </p>

            <h2 className="text-lg font-bold text-[#f5f2eb] font-mono">Send your story</h2>
            <p>
                Email{" "}
                <a href="mailto:yasakahanini@gmail.com?subject=Reader%20story" className="text-[#f5f2eb] underline hover:text-[#f2f2f2]">
                    yasakahanini@gmail.com
                </a>{" "}
                with the subject &quot;Reader story&quot;. Please leave out passwords,
                cookies, and anything private from the site you automated.
            </p>

            <h2 className="text-lg font-bold text-[#f5f2eb] font-mono">Stories</h2>
            <p>No reader stories are published yet. Yours could be the first.</p>

            <h2 className="text-lg font-bold text-[#f5f2eb] font-mono">Creators</h2>
            <p>
                If you write or make videos about Python scraping or browser
                automation and want to build a small project with one of the books,
                write to the same address.
            </p>
        </LegalLayout>
    );
}
