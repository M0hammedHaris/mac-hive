# Machive website

Source of [machive.in](https://machive.in), the site of Machive, a founder-led software studio run by
Mohammed Haris. The site exists to book discovery calls through its contact form.

## What Machive offers

- **Workflow automation and internal tools** for growing businesses: reports, onboarding, approvals,
  follow-ups, dashboards and admin panels.
- **Websites and SaaS MVPs** built end to end.
- **Frappe development** for ERPNext partners and companies that already run Frappe: custom apps,
  DocTypes, REST APIs and integrations.
- **AI-assisted engineering setup** for small software teams: Claude Code skills, environments and
  review gates inside the team's own repositories.

Own products, shown as proof of shipping: BillHive, SalaryMan, Ad Manager, Mud Pottery, Snapchat
Organizer (see `/portfolio`).

## Stack

Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4, Neon Postgres and Resend for inquiries,
deployed on Vercel. Package manager: pnpm.

```bash
pnpm install
pnpm dev      # local dev server
pnpm build    # production build
pnpm lint     # eslint
```

Environment variables go in `.env.local` (never committed): `DATABASE_URL`, `RESEND_API_KEY`,
`NOTIFICATION_EMAIL`.

See `CLAUDE.md` for project conventions, and `PRODUCT.md` and `DESIGN.md` for positioning and design.
