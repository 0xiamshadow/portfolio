# Ahmad Hussain — Penetration Testing Portfolio

A production-ready portfolio site for a penetration tester / red team practitioner, built with Next.js and edited through a free, no-code CMS.

**Live site:** _add your Vercel URL here once deployed_

---

## Design system: "Systems Console"

The site's visual identity is deliberately not the usual cybersecurity-portfolio look — no matrix rain, no terminal-prompt homepage, no hooded-hacker imagery. Instead:

- **Signature device:** writeups are tagged with a **severity chip** (`info` / `low` / `medium` / `high` / `critical`) — the same taxonomy real vulnerability reports use — applied consistently across the list and detail views. It's the one recurring visual idea that's actually *about* the subject matter, not decoration.
- **Palette:** a near-black "gunmetal ink" base, not pure black, with a single muted teal-jade accent (`#3FBFAE`) — deliberately not neon hacker-green.
- **Type:** Space Grotesk (display), Inter (body), JetBrains Mono (data/technical strings — ports, CVE-style IDs, stats).
- **Hero:** a compact monospace "engagement ledger" stat strip instead of a giant gradient hero number.

Full rationale for this direction (and the two alternatives that were considered and rejected) is in the conversation history / project brief — this README covers how to run and maintain what was built.

## Tech stack

| Layer | Choice | Why |
|---|---|---|
| Framework | Next.js 14 (App Router) | Static generation for speed/SEO, Server Components keep JS minimal, API routes power the CMS login — all on one free host. |
| Language | TypeScript | Catches content-shape mistakes (e.g. a CMS field renamed) at build time instead of in production. |
| Styling | Tailwind CSS | Design tokens (colors, fonts) are centralized in `tailwind.config.ts` / `globals.css`, not scattered across components. |
| Motion | Framer Motion | Used only for restrained scroll-reveals and one hover/one-time sweep — respects `prefers-reduced-motion`. |
| Icons | lucide-react | Small, tree-shakeable, consistent stroke weight. |
| Content | Markdown + JSON in `/content` | No database needed; content is just files, which is what makes the free Git-based CMS possible. |
| CMS | Decap CMS (free, open-source) | Only free option that (a) has zero recurring cost, (b) commits straight to your GitHub repo — no separate database or backend to babysit. See `docs/CMS_GUIDE.md` for why Decap specifically, and why the alternatives were passed over. |
| Hosting | Vercel (free tier) | Native Next.js support, free serverless functions (needed for the CMS login), free HTTPS + custom domain later. GitHub Pages was considered and rejected — see `docs/DEPLOYMENT.md`. |

## Quick start

```bash
git clone https://github.com/<your-username>/<your-repo>.git
cd <your-repo>
npm install
npm run dev
```

Open `http://localhost:3000`.

Full beginner-friendly walkthroughs are in `/docs`:

- **[docs/GIT_GITHUB_GUIDE.md](docs/GIT_GITHUB_GUIDE.md)** — installing Git, creating the repo, commits, branches, README/license/topics, releases. Assumes zero prior Git knowledge.
- **[docs/CMS_GUIDE.md](docs/CMS_GUIDE.md)** — setting up the free content editor (Decap CMS), and how to add/edit every section without touching code.
- **[docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)** — deploying to Vercel for free, environment variables, custom domains, redeploying after edits.

## Editing content (the two-minute version)

Everything in `/content` is what renders on the site. You have two ways to edit it:

1. **The CMS (recommended, no code):** once deployed and configured (one-time setup in `docs/CMS_GUIDE.md`), go to `yoursite.com/admin`, log in with GitHub, and edit through forms. Saving commits directly to your repo and the site rebuilds automatically.
2. **Directly in Git (fallback):** every content file is plain Markdown or JSON under `/content` — edit, commit, push.

## Project structure

```
├── content/                 # Everything editable — the CMS only ever touches this folder
│   ├── site.json             # Name, tagline, hero copy, social links, stats ledger
│   ├── about.md               # About section (Markdown + frontmatter)
│   ├── skills.json            # Skills grouped by category
│   ├── certifications.json    # Certifications list
│   ├── education.json         # Education list
│   ├── experience.json        # Practical-experience / timeline entries
│   ├── tools.json             # Curated tools grid
│   ├── projects/*.md          # One file per project (folder collection)
│   ├── writeups/*.md          # One file per writeup (folder collection)
│   └── testimonials/*.json    # One file per testimonial (empty until you add one)
│
├── src/
│   ├── app/                  # Routes (Next.js App Router)
│   │   ├── page.tsx            # Homepage — assembles every section
│   │   ├── projects/          # /projects list + /projects/[slug] detail
│   │   ├── writeups/          # /writeups list + /writeups/[slug] detail
│   │   ├── api/decap/         # OAuth proxy so the free CMS can log in via GitHub
│   │   ├── sitemap.ts          # Auto-generated sitemap (includes every project/writeup)
│   │   ├── robots.ts           # robots.txt (disallows /admin from being indexed)
│   │   ├── opengraph-image.tsx # Social-share preview image, generated at build time
│   │   └── layout.tsx           # Fonts, metadata, nav, footer
│   ├── components/
│   │   ├── ui/                 # Primitives: Button, Card, Section, SeverityTag, Reveal…
│   │   ├── layout/              # Nav, Footer, SkipLink
│   │   └── sections/            # One component per homepage section
│   └── lib/
│       ├── content.ts           # Reads everything in /content at build time
│       ├── types.ts             # Shared TypeScript types for all content shapes
│       └── utils.ts              # `cn()` class-merge helper
│
├── public/
│   ├── admin/                 # Decap CMS (index.html + config.yml)
│   ├── resume.pdf             # Powers the "Download résumé" button
│   └── favicon.svg
│
└── docs/                      # Guides referenced above
```

### Why some sections were merged

The brief listed **Blog**, **Writeups**, **Achievements**, and **Tools** as separate sections. Two were deliberately consolidated rather than built twice with near-identical content:

- **Blog + Writeups → Writeups.** A pentester's blog *is* writeups. Two sections with the same kind of content would just split attention with no added value.
- **Achievements** reuses the same stat data as the hero ledger, rendered as larger standalone tiles further down the page — so the numbers exist in one place (`content/site.json`), not duplicated across two content files that could drift out of sync.

## Publishing drafts

The sample "Network Reconnaissance Toolkit" project and "IDOR" writeup are marked `draft: true` — they're starter templates showing the CMS fields in action, not real finished write-ups. Drafts are visible while you run `npm run dev` locally, but automatically excluded from the production build and from the live site until you open them in the CMS (or edit the file) and set `draft` to `false`.

## Accessibility & performance notes

- Skip-to-content link, visible focus rings, semantic landmarks (`<nav>`, `<main>`, `<footer>`).
- All motion respects `prefers-reduced-motion` (Framer Motion's `useReducedMotion` + a CSS-level override).
- Every page is statically generated at build time — no client-side data fetching blocking first paint, except the GitHub-activity cards which stream in as a Server Component with hourly revalidation.
- Images use `next/image`; the Open Graph share image is generated at build time with `next/og` (no external image asset to keep updated).

## License

MIT — see `LICENSE`. See `docs/GIT_GITHUB_GUIDE.md` for why MIT was chosen over the alternatives for a personal portfolio.
