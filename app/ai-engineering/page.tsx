import { FinalCTA } from "@/components/sections/FinalCTA";
import { PageIntro } from "@/components/sections/PageIntro";
import { BreadcrumbSchema, FAQSchema } from "@/components/seo/JsonLd";
import { PrimaryLink, TextLink } from "@/components/ui/action-link";
import type { Metadata } from "next";

const title = "AI Engineering Setup | Machive — Claude Code for Software Teams";
const description =
    "Machive sets up Claude Code in your team's repositories with shared rules, skills, guard-rail hooks, review agents and CI checks. Fixed price, from a $500 audit.";

export const metadata: Metadata = {
    title,
    description,
    alternates: {
        canonical: "https://machive.in/ai-engineering",
    },
    openGraph: {
        title,
        description,
        url: "https://machive.in/ai-engineering",
    },
};

// What we usually find when a team adopts AI coding one developer at a time.
const findings = [
    "Every developer prompts differently, so the code reads like five authors",
    "AI-written changes reach main without a test or a real review",
    "Nobody wrote down the project's commands and conventions, so the AI guesses",
    "Secrets and .env files sit one careless edit away",
    "Big AI-generated PRs that nobody wants to review",
];

// Fixed-price packages. Prices are in US dollars.
const packages = [
    {
        name: "AI workflow audit",
        price: "$500",
        length: "48 hours",
        description:
            "One repository and one 60-minute call. You get a written report that scores your current setup on ten points and names the three changes with the biggest payoff.",
        includes: [
            "Score against a 10-point checklist",
            "Top three fixes, with effort for each",
            "Credited in full if you book the Kickstart",
        ],
    },
    {
        name: "Kickstart",
        price: "$2,500",
        length: "1 week",
        description:
            "The full setup installed and tuned on your codebase, plus two hands-on training sessions where each developer ships a real ticket with the new workflow.",
        includes: [
            "Project rules file written from your real code",
            "Guard-rail hooks: secrets, lint on edit, tests before done",
            "Three skills for your most repeated tasks",
            "Two live training sessions",
        ],
    },
    {
        name: "Team rollout",
        price: "$5,000",
        length: "2 to 3 weeks",
        description:
            "Everything in the Kickstart, wired into CI and your tools, with a written playbook so new hires work the same way from day one.",
        includes: [
            "AI review on every pull request",
            "MCP servers for your issue tracker, docs and database",
            "Parallel-session workflow with git worktrees",
            "Team playbook and a two-week check-in",
        ],
    },
];

// The pieces that end up in the client's repository.
const installed = [
    {
        name: "Project rules",
        detail: "A CLAUDE.md every session reads first: stack, real commands, conventions, definition of done.",
    },
    {
        name: "Guard-rail hooks",
        detail: "Block edits to secrets, lint each file the moment it changes, refuse to finish while tests fail.",
    },
    {
        name: "Team skills",
        detail: "Plan a feature, write tests, ship a PR: written once, used the same way by everyone.",
    },
    {
        name: "Review agent",
        detail: "A read-only reviewer that reports file, line, severity and a failing input for each problem.",
    },
    {
        name: "CI checks",
        detail: "Lint, types and tests on every PR, plus an AI review comment next to the human one.",
    },
];

const week = [
    { day: "Day 1", step: "Audit", description: "How the team uses AI today and what broke recently." },
    { day: "Day 2", step: "Install and tune", description: "Rules file, hooks and permissions fitted to your stack." },
    { day: "Day 3", step: "Team skills", description: "Your three most repeated tasks turned into skills." },
    { day: "Day 4", step: "CI and review", description: "Checks and AI review running on every pull request." },
    { day: "Day 5", step: "Training", description: "Each developer ships one real ticket with the workflow." },
];

const faqs = [
    {
        question: "Can we try it before paying?",
        answer: "Yes. The base setup is the open-source Claude Code team kit on GitHub (github.com/M0hammedHaris/claude-code-team-kit). Install it on one repository. The $500 audit then tells you what to fix first, and the Kickstart fits the setup to your code and trains your team.",
    },
    {
        question: "Do we need to switch AI tools?",
        answer: "No. The setup is built around Claude Code, and most of it (rules, review gates, CI checks, small PRs) also improves work done with Cursor or Copilot.",
    },
    {
        question: "Will you see our code?",
        answer: "Only the repositories you choose, under an NDA if you want one. The audit needs read access to one repository. Nothing leaves your GitHub organisation.",
    },
    {
        question: "Which stacks do you support?",
        answer: "TypeScript, JavaScript and Python are the most common. The hooks and skills are adapted to whatever test, lint and build commands your project already uses.",
    },
    {
        question: "Which time zones do you work in?",
        answer: "Calls run in Gulf and Southeast Asia working hours, so teams in the UAE, Singapore and Malaysia get same-day answers.",
    },
];

export default function AiEngineeringPage() {
    return (
        <div className="flex w-full flex-col items-center">
            <BreadcrumbSchema
                items={[
                    { name: "Home", url: "https://machive.in" },
                    { name: "AI Engineering Setup", url: "https://machive.in/ai-engineering" },
                ]}
            />
            <FAQSchema items={faqs} />

            <PageIntro
                title="Make your team's AI-written code something you can merge without worrying."
                lead="I set up Claude Code inside your repositories with the same lifecycle I use every day: shared rules, guard-rail hooks, team skills, a review agent and CI checks. Your developers ship faster and the code stays reviewable."
            >
                <PrimaryLink href="/contact">Book a $500 audit</PrimaryLink>
                <TextLink href="#packages">See the packages</TextLink>
            </PageIntro>

            <section
                aria-labelledby="findings-title"
                className="mt-12 w-full border-y border-ink bg-pad-deep"
            >
                <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-x-12 gap-y-8 px-6 py-18 md:py-24 lg:grid-cols-12 lg:px-20">
                    <h2
                        id="findings-title"
                        className="text-3xl leading-tight font-bold tracking-[-0.015em] text-ink [font-stretch:85%] text-balance md:text-4xl lg:col-span-5"
                    >
                        What an audit usually finds
                    </h2>
                    <ul className="border-t border-ink lg:col-span-7">
                        {findings.map((item) => (
                            <li
                                key={item}
                                className="border-b border-rule py-3 text-base leading-relaxed text-ink-soft text-pretty"
                            >
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <section
                id="packages"
                aria-labelledby="packages-title"
                className="w-full max-w-[1440px] scroll-mt-24 px-6 py-18 md:py-24 lg:px-20"
            >
                <div className="flex flex-col gap-6 md:max-w-[44rem]">
                    <h2
                        id="packages-title"
                        className="text-3xl leading-tight font-bold tracking-[-0.015em] text-ink [font-stretch:85%] text-balance md:text-4xl"
                    >
                        Three fixed prices. Start small.
                    </h2>
                    <p className="text-lg leading-relaxed text-ink-soft text-pretty">
                        Most teams start with the audit. If you go on to the
                        Kickstart, the audit fee comes off the price.
                    </p>
                </div>

                <ol className="mt-12 border-t border-ink">
                    {packages.map((pkg) => (
                        <li
                            key={pkg.name}
                            className="grid grid-cols-1 gap-x-12 gap-y-4 border-b border-rule py-8 md:grid-cols-[14rem_1fr] lg:grid-cols-12"
                        >
                            <div className="flex flex-col gap-1 lg:col-span-4">
                                <h3 className="text-xl font-semibold text-ink text-balance md:text-2xl">
                                    {pkg.name}
                                </h3>
                                <p className="font-mono text-3xl font-semibold text-ink tabular-nums">
                                    {pkg.price}
                                </p>
                                <p className="text-sm text-ink-soft">{pkg.length}</p>
                            </div>
                            <div className="flex max-w-[42rem] flex-col gap-4 lg:col-span-8">
                                <p className="text-base leading-relaxed text-ink-soft text-pretty">
                                    {pkg.description}
                                </p>
                                <ul className="list-disc space-y-1 pl-5 text-base leading-relaxed text-ink-soft marker:text-ink">
                                    {pkg.includes.map((item) => (
                                        <li key={item}>{item}</li>
                                    ))}
                                </ul>
                            </div>
                        </li>
                    ))}
                </ol>
            </section>

            <section
                aria-labelledby="installed-title"
                className="w-full border-t border-ink bg-pad-deep"
            >
                <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-x-12 gap-y-8 px-6 py-18 md:py-24 lg:grid-cols-12 lg:px-20">
                    <div className="flex flex-col gap-6 lg:col-span-5">
                        <h2
                            id="installed-title"
                            className="text-3xl leading-tight font-bold tracking-[-0.015em] text-ink [font-stretch:85%] text-balance md:text-4xl"
                        >
                            What ends up in your repository
                        </h2>
                        <p className="text-lg leading-relaxed text-ink-soft text-pretty">
                            Plain files your team owns and can change. No
                            platform to subscribe to, nothing that stops working
                            when the engagement ends.
                        </p>
                        <p className="text-lg leading-relaxed text-ink-soft text-pretty">
                            The base setup is open source. Try the{" "}
                            <a
                                href="https://github.com/M0hammedHaris/claude-code-team-kit"
                                className="font-semibold text-ink underline underline-offset-4"
                            >
                                Claude Code team kit on GitHub
                            </a>
                            . The audit tells you what to fix first, and the
                            Kickstart fits it to your codebase.
                        </p>
                    </div>
                    <dl className="border-t border-ink lg:col-span-7">
                        {installed.map((item) => (
                            <div
                                key={item.name}
                                className="grid grid-cols-1 gap-x-6 gap-y-1 border-b border-rule py-4 md:grid-cols-[11rem_1fr]"
                            >
                                <dt className="text-base font-semibold text-ink">
                                    {item.name}
                                </dt>
                                <dd className="text-base leading-relaxed text-ink-soft text-pretty">
                                    {item.detail}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            <section
                aria-labelledby="week-title"
                className="w-full max-w-[1440px] px-6 py-18 md:py-24 lg:px-20"
            >
                <h2
                    id="week-title"
                    className="text-3xl leading-tight font-bold tracking-[-0.015em] text-ink [font-stretch:85%] text-balance md:text-4xl"
                >
                    The Kickstart week
                </h2>
                <ol className="mt-12 border-t border-ink">
                    {week.map((item) => (
                        <li
                            key={item.day}
                            className="grid grid-cols-[5rem_1fr] gap-x-6 gap-y-1 border-b border-rule py-5 md:grid-cols-[7rem_14rem_1fr]"
                        >
                            <span className="font-mono text-base font-semibold text-ink tabular-nums">
                                {item.day}
                            </span>
                            <span className="text-lg font-semibold text-ink">
                                {item.step}
                            </span>
                            <span className="col-start-2 text-base leading-relaxed text-ink-soft text-pretty md:col-start-3">
                                {item.description}
                            </span>
                        </li>
                    ))}
                </ol>
            </section>

            <section
                aria-labelledby="faq-title"
                className="w-full border-t border-ink bg-pad-deep"
            >
                <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-x-12 gap-y-8 px-6 py-18 md:py-24 lg:grid-cols-12 lg:px-20">
                    <h2
                        id="faq-title"
                        className="text-3xl leading-tight font-bold tracking-[-0.015em] text-ink [font-stretch:85%] text-balance md:text-4xl lg:col-span-5"
                    >
                        Questions teams ask first
                    </h2>
                    <dl className="border-t border-ink lg:col-span-7">
                        {faqs.map((faq) => (
                            <div key={faq.question} className="border-b border-rule py-5">
                                <dt className="text-lg font-semibold text-ink">
                                    {faq.question}
                                </dt>
                                <dd className="mt-2 text-base leading-relaxed text-ink-soft text-pretty">
                                    {faq.answer}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            <FinalCTA
                title="Find out what's slowing your team down, in 48 hours."
                body="Book the $500 audit. One repository, one call, a written report with the three fixes worth making first. Credited in full against the Kickstart."
                label="Book a $500 audit"
            />
        </div>
    );
}
