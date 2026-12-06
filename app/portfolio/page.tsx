import { FinalCTA } from "@/components/sections/FinalCTA";
import { LeadProduct, type Product } from "@/components/sections/ProofSection";
import { PageIntro } from "@/components/sections/PageIntro";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Portfolio | Machive — Automation Case Study & Products",
    description: "An anonymised automation case study from production client work, and the business software products Machive has built and runs.",
    alternates: {
        canonical: "https://machive.in/portfolio",
    },
    openGraph: {
        title: "Portfolio | Machive — Our Work",
        description: "A provisioning automation that cut 3 hours to under 10 minutes, and the products Machive builds and runs.",
    },
};

// Machive's own products (also shown on the home page, components/sections/ProofSection.tsx).
// Same order and screenshots as the home page; the descriptions are this page's own.
const PORTFOLIO_ITEMS: Product[] = [
    {
        name: "BillHive",
        category: "Business",
        what: "Mobile billing and invoicing application for small businesses and freelancers.",
        url: "https://bill.machive.in",
        host: "bill.machive.in",
        image: "/portfolio/billhive.jpg",
        alt: "BillHive invoice list on a phone, showing paid, pending, overdue and draft invoices",
    },
    {
        name: "SalaryMan",
        category: "Finance",
        what: "Personal finance management app to track income, expenses, and achieve your financial goals.",
        url: "https://salary-man.machive.in",
        host: "salary-man.machive.in",
        image: "/portfolio/salaryman.jpg",
        alt: "SalaryMan dashboard with an income versus expenses chart and recent transactions",
    },
    {
        name: "Ad Manager",
        category: "Marketing",
        what: "AI-powered ad poster generator for creating stunning marketing visuals instantly.",
        url: "https://ad.machive.in",
        host: "ad.machive.in",
        image: "/portfolio/ad-manager.jpg",
        alt: "Ad Manager poster editor with generation controls and a layer panel",
    },
    {
        name: "Mud Pottery",
        category: "E-commerce",
        what: "Artisan pottery e-commerce platform showcasing handcrafted ceramic pieces.",
        url: "https://mud-potter.machive.in",
        host: "mud-potter.machive.in",
        image: "/portfolio/mud-pottery.jpg",
        alt: "Mud Pottery storefront with a product grid of vases, bowls and planters",
    },
    {
        name: "Snapchat Organizer",
        category: "Social Media",
        what: "A powerful tool for organizing and managing your Snapchat content efficiently.",
        url: "https://snapchat-organizer.machive.in",
        host: "snapchat-organizer.machive.in",
        image: "/portfolio/snapchat-organizer.jpg",
        alt: "Snapchat Organizer media library grid with select, download and tag controls",
    },
];

// Anonymised: the client and product stay unnamed. Only the facts already used
// on the home page (TrustStats, Hero figure) appear here; add detail only with
// the founder's say-so.
const CASE_STUDY = [
    {
        term: "The problem",
        detail: "Every new client of an enterprise software product needed its own environment, set up by hand. Each one took about 3 hours of manual work.",
    },
    {
        term: "What I built",
        detail: "I turned the manual setup into an automated run that provisions and configures a new environment end to end, with the same steps every time.",
    },
    {
        term: "The result",
        detail: "A new environment is ready in under 10 minutes instead of about 3 hours.",
    },
];

export default function PortfolioPage() {
    return (
        <div className="flex w-full flex-col items-center">
            <PageIntro
                title="Work in production, and products I run."
                lead="Client work is under NDA, so the case study below leaves out names. The products further down are my own: I built them, and I still run them."
            />

            <section
                id="provisioning"
                aria-labelledby="case-title"
                className="mt-12 w-full max-w-[1440px] px-6 pb-18 md:pb-24 lg:px-20"
            >
                <div className="grid grid-cols-1 gap-x-12 gap-y-12 border-t border-ink pt-12 lg:grid-cols-12">
                    <div className="flex flex-col gap-6 lg:col-span-5">
                        <p className="text-sm text-ink-soft">
                            Case study · enterprise software, client work
                        </p>
                        <h2
                            id="case-title"
                            className="text-3xl leading-tight font-bold tracking-[-0.015em] text-ink [font-stretch:85%] text-balance md:text-4xl"
                        >
                            Setting up a new client environment, from 3&nbsp;hours
                            to under 10 minutes
                        </h2>
                    </div>

                    <dl className="flex flex-col border-t border-ink lg:col-span-7 lg:border-t-0">
                        {CASE_STUDY.map((row) => (
                            <div
                                key={row.term}
                                className="grid grid-cols-1 gap-x-6 gap-y-2 border-b border-rule py-6 sm:grid-cols-[9rem_1fr]"
                            >
                                <dt className="text-sm font-semibold text-ink">
                                    {row.term}
                                </dt>
                                <dd className="max-w-[40rem] text-base leading-relaxed text-ink-soft text-pretty">
                                    {row.detail}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            <div className="mt-12 w-full border-y border-ink bg-pad-deep">
                <div className="mx-auto w-full max-w-[1440px] px-6 py-18 md:py-24 lg:px-20">
                    <div className="flex flex-col gap-6 md:max-w-[44rem]">
                        <h2
                            id="products-title"
                            className="text-3xl leading-tight font-bold tracking-[-0.015em] text-ink [font-stretch:85%] text-balance md:text-4xl"
                        >
                            Products I built and run
                        </h2>
                        <p className="text-lg leading-relaxed text-ink-soft text-pretty">
                            Each one is live. They show how I build business
                            tools end to end, from the data model to the screen
                            a team uses every day.
                        </p>
                    </div>
                    <ul aria-labelledby="products-title" className="mt-12 grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
                        {PORTFOLIO_ITEMS.map((product) => (
                            <li key={product.name} className="min-w-0">
                                <LeadProduct product={product} />
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <FinalCTA
                title="Have a workflow bottleneck? Let's fix it."
                body="Whether you need a focused automation sprint, a clearer dashboard, or a larger internal tool, Machive can help scope the right next step."
                label="Book a Discovery Call"
            />
        </div>
    );
}
