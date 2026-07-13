# CMS Guide — Editing Your Site Without Touching Code

## Why Decap CMS

The brief asked for a free, Canva-like editor and named a few options to consider. Here's the comparison and why **Decap CMS** won:

| Option | Cost | How content is stored | Verdict |
|---|---|---|---|
| **Decap CMS** | Free, forever, open-source | Commits directly to your GitHub repo as Markdown/JSON | **Chosen.** No database, no vendor lock-in, works with the static-site-in-Git architecture this project already uses. |
| TinaCMS | Free tier exists, but the visual/live-editing mode requires a paid Tina Cloud account | Git-based, similar to Decap | Rejected: the actually free version is closer to Decap's editing experience anyway, but with a smaller community and less mature GitHub-backend documentation. |
| Static CMS | Free | Git-based | This is a maintained fork with a very similar API to Decap; either would have worked. Decap has a larger community and more search-engine-findable troubleshooting, which matters more once you're maintaining this alone. |
| Custom JSON admin panel | Free (your own time) | Whatever you build | Rejected: this means building and maintaining your own authentication, file-writing, and Git-commit logic — the opposite of "under two minutes," and a maintenance burden with no upside over a mature existing tool. |

Decap needs one piece of custom infrastructure to work without paying anyone: a **GitHub OAuth login proxy**, since Decap's GitHub backend needs a server to safely exchange an OAuth code for a token (the secret can never live in the browser). That proxy is the two files at `src/app/api/decap/auth/route.ts` and `.../callback/route.ts` — about 90 lines total, already written and included in this project, running as free Vercel serverless functions. This is the one place a little custom code was unavoidable; everything else is off-the-shelf.

## One-time setup

Follow `docs/DEPLOYMENT.md` Steps 3–4 first (create the GitHub OAuth App, set the three environment variables, update `config.yml` with your real repo/URL). Once that's done, everything below just works.

## Logging in

1. Go to `yoursite.vercel.app/admin`.
2. Click **Login with GitHub**.
3. The first time, GitHub asks you to authorize the OAuth App — click **Authorize**.
4. You land in the CMS with a sidebar listing every collection.

## Editing each section (all under two minutes)

### Update your About text, tagline, or hero copy
**Site Settings** or **About Section** in the sidebar → edit the fields → **Save**. Saving commits to `main`; the live site updates automatically within about a minute (Vercel rebuilds on every push).

### Add a project
**Projects → New Project.** Fill in:
- Title, Summary, Tech Stack (add one chip at a time), Category
- GitHub URL / Live Demo URL (optional)
- Cover Screenshot — click **Choose an image**, upload from your computer; it's stored in `public/images/uploads` automatically
- Body — a full Markdown editor for the Overview / Objective / Technologies / Methodology / Challenges / Solutions / Results / Lessons Learned / Future Improvements write-up
- **Draft** checkbox — leave this **checked** while you're still writing; the project stays invisible on the live site until you uncheck it. Uncheck it and Save when it's ready to publish.

### Edit or remove a project
**Projects** → click the entry → edit any field, or use the **⋮** menu → **Delete entry** to remove it entirely.

### Add a writeup
**Writeups → New Writeup.** Same idea as projects, plus:
- **Vulnerability Class** (e.g. `IDOR`, `SSRF`, `XSS`)
- **Severity** — a dropdown (`info`/`low`/`medium`/`high`/`critical`). This drives the colored tag shown next to the title everywhere the writeup appears.
- **Source** — where the finding/lab came from (e.g. `PortSwigger Web Security Academy`, `TryHackMe`, `HackTheBox`)
- Leave **Draft** checked until it's ready, same as projects.

### Update certifications, skills, education, tools, or experience
Each has its own sidebar entry (**Certifications**, **Skills**, **Education**, **Tools**, **Practical Experience**) — one form per section with an **Add** button under each list to add a new entry, or a trash icon to remove one.

### Update your resume
**Site Settings → Resume (PDF)** → click to upload a new file. It replaces `public/resume.pdf`, which is what the "Download Resume" button on the site links to — no other change needed.

### Update social links
**Site Settings → GitHub URL / LinkedIn URL / Email.**

### Add a blog post
There isn't a separate "Blog" collection — **Writeups doubles as the blog** (see the README's "Why some sections were merged" note). Add it as a writeup.

### Add a testimonial
**Testimonials → New Testimonial.** This section is hidden entirely on the live site until at least one testimonial exists — add the first one whenever you have a real quote to add, and the section will appear automatically.

## What happens after you click Save

1. Decap commits the change directly to your `main` branch on GitHub (you can see it appear in your repo's commit history, authored by you).
2. Vercel detects the new commit and automatically rebuilds and redeploys — typically live within 60–90 seconds.
3. No build commands, no terminal, no `git push` — that's the entire "Canva-like" workflow.

## If login fails

- **"Missing OAUTH_GITHUB_CLIENT_ID" error:** the environment variables aren't set in Vercel yet — see `docs/DEPLOYMENT.md` Step 3.
- **Redirected back to a blank/error popup:** double check the OAuth App's **Authorization callback URL** exactly matches `https://yoursite.vercel.app/api/decap/callback` (no trailing slash, correct domain).
- **"Invalid or expired OAuth state":** the login attempt timed out or a cookie was blocked — try again; if it persists, check that your browser isn't blocking third-party cookies for the popup window.
