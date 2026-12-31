import LegalLayout, { legalMetadata } from "../../components/LegalLayout";

export const dynamic = "force-static";

export const metadata = legalMetadata(
    "Interview questions",
    "Fifteen questions Yasaka Hanini is glad to answer in writing for newsletters, blogs, and podcasts that publish written Q&As.",
    "/interview"
);

const questions: string[] = [
    "Why did you write books about nodriver instead of Selenium or Playwright?",
    "What does nodriver do differently from Selenium-based tools?",
    "Who are the Cookbook and the Playbook each written for?",
    "How do the two books fit together, and which one should a reader start with?",
    "What is the most common mistake people make when they start automating a browser with Python?",
    "Why do browser profiles and saved sessions cause so many problems in automation?",
    "What changes when a browser script moves from a laptop to a server or a schedule?",
    "How should developers think about bot detection without crossing legal or ethical lines?",
    "How do you keep code examples working when browsers and libraries keep changing?",
    "Why publish recipe-style books instead of one long tutorial?",
    "What does a production browser automation setup need beyond a working script?",
    "How do proxies fit into browser automation, and where do they commonly go wrong?",
    "What free tools and resources have you released alongside the books?",
    "How do readers report mistakes, and how do corrections reach the books?",
    "What are you working on next for the books and the Versatile Sparks site?",
];

export default function Page() {
    return (
        <LegalLayout
            title="Interview questions"
            description="Fifteen questions Yasaka Hanini is glad to answer in writing for newsletters, blogs, and podcasts that publish written Q&As."
        >
            <p>
                If you run a newsletter, blog, or podcast that publishes written
                interviews, you are welcome to pick any of the questions below, or
                send your own. Answers come back by email, in writing. Pick as many
                or as few as you like.
            </p>

            <h2 className="text-lg font-bold text-[#f5f2eb] font-mono">Questions</h2>
            <ol className="list-decimal pl-6 space-y-2">
                {questions.map((q) => (
                    <li key={q}>{q}</li>
                ))}
            </ol>

            <h2 className="text-lg font-bold text-[#f5f2eb] font-mono">How to ask</h2>
            <p>
                Email{" "}
                <a href="mailto:yasakahanini@gmail.com?subject=Written%20interview%20questions" className="text-[#f5f2eb] underline hover:text-[#f2f2f2]">
                    yasakahanini@gmail.com
                </a>{" "}
                with the questions you picked, where the interview will be published,
                and your deadline if you have one.
            </p>

            <h2 className="text-lg font-bold text-[#f5f2eb] font-mono">About the books</h2>
            <ul>
                <li>
                    <a href="/books/cookbook/" className="text-[#f5f2eb] underline hover:text-[#f2f2f2]">Python Browser Automation Cookbook</a>:
                    30 recipes for controlling Chrome from Python with nodriver.
                </li>
                <li>
                    <a href="/books/playbook/" className="text-[#f5f2eb] underline hover:text-[#f2f2f2]">Browser Automation Playbook</a>:
                    running nodriver automation in production.
                </li>
                <li>
                    <a href="/changelog/" className="text-[#f5f2eb] underline hover:text-[#f2f2f2]">Book changelog</a>: what changed in each edition.
                </li>
            </ul>
        </LegalLayout>
    );
}
