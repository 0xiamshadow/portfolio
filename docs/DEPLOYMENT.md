# Deployment Guide

## Why Vercel instead of GitHub Pages

The brief asked to use GitHub Pages "if appropriate" — here it isn't, for one specific technical reason: **the CMS login (`/api/decap/auth` and `/api/decap/callback`) is a server-side API route.** GitHub Pages only serves static files; it cannot run any server code, so the entire free CMS login flow (the "MOST IMPORTANT requirement" in the brief) would simply not work there.

Vercel is the alternative, and it isn't a compromise:
- It's **free** for a personal project like this (Hobby plan).
- It's built by the creators of Next.js — App Router, API routes, image optimization, and static generation all work with zero configuration.
- It gives you free HTTPS, a free `*.vercel.app` subdomain immediately, and supports a custom domain later at no extra cost (domain registration itself isn't free, but connecting one to Vercel is).

## 1. Push the code to GitHub first

If you haven't yet, follow `docs/GIT_GITHUB_GUIDE.md` up through Step 5.

## 2. Create a Vercel account and import the project

1. Go to [vercel.com/signup](https://vercel.com/signup) and sign up **with your GitHub account** (this is what lets Vercel auto-deploy on every push, with no extra setup).
2. Click **Add New → Project**.
3. Select your `portfolio` repository from the list (you may need to click "Configure GitHub App" and grant Vercel access to it if it doesn't show up).
4. Vercel auto-detects Next.js. Leave the defaults:
   - **Build command:** `next build`
   - **Output directory:** (leave blank — Next.js manages this)
   - **Install command:** `npm install`
5. **Before clicking Deploy**, open **Environment Variables** on this same screen and add:

   | Name | Value |
   |---|---|
   | `NEXT_PUBLIC_SITE_URL` | `https://your-project-name.vercel.app` (you can see/confirm the exact URL after the first deploy, then update this and redeploy) |
   | `OAUTH_GITHUB_CLIENT_ID` | from Step 4 below |
   | `OAUTH_GITHUB_CLIENT_SECRET` | from Step 4 below |

   It's fine to deploy once first without the OAuth values just to see the site live, then add them and redeploy — the rest of the site works without them; only `/admin` login needs them.

6. Click **Deploy**. First deploys typically take 1–2 minutes.

## 3. Set up the custom GitHub OAuth App (for CMS login)

This is a one-time setup so the free CMS (`/admin`) can authenticate you via GitHub:

1. On GitHub: **Settings → Developer settings → OAuth Apps → New OAuth App**.
2. **Application name:** `Portfolio CMS` (anything recognizable).
3. **Homepage URL:** your Vercel URL, e.g. `https://portfolio-ahmad.vercel.app`.
4. **Authorization callback URL:** the same URL + `/api/decap/callback`, e.g. `https://portfolio-ahmad.vercel.app/api/decap/callback`.
5. Click **Register application**.
6. Copy the **Client ID** shown on the resulting page.
7. Click **Generate a new client secret**, copy it immediately (GitHub only shows it once).
8. Back in Vercel: **Project → Settings → Environment Variables**, add/update `OAUTH_GITHUB_CLIENT_ID` and `OAUTH_GITHUB_CLIENT_SECRET` with these two values.
9. **Project → Deployments → (latest) → Redeploy**, so the new environment variables take effect.

## 4. Point config.yml at your real deployment

Open `public/admin/config.yml` and update two lines to match your actual repo and URL:

```yaml
backend:
  name: github
  repo: 0xiamshadow/portfolio          # ← your real "owner/repo"
  branch: main
  base_url: https://your-project.vercel.app   # ← your real Vercel URL
  auth_endpoint: api/decap/auth
```

Commit and push this change — it needs to be live for `/admin` to work.

## 5. Verify

Visit `https://your-project.vercel.app/admin`. Click **Login with GitHub**, authorize the OAuth app the first time, and you should land in the CMS with every collection listed (Site Settings, About, Skills, Projects, Writeups, etc.).

## Updating the site after future edits

- **Content edits through the CMS:** just save in the CMS — it commits to `main` directly, and Vercel automatically rebuilds and redeploys within about a minute. Nothing else to do.
- **Code edits on your computer:**
  ```bash
  git add .
  git commit -m "feat: ..."
  git push
  ```
  Vercel is watching your GitHub repo and redeploys automatically on every push to `main`. You never manually run a deploy command.

## Custom domain (later, optional)

1. Buy a domain from any registrar (Namecheap, Google Domains successor Squarespace Domains, Cloudflare Registrar, etc. — domain registration itself is never free, but everything on the Vercel side is).
2. In Vercel: **Project → Settings → Domains → Add**, enter your domain.
3. Vercel shows you DNS records to add at your registrar (usually one `A` record and one `CNAME`, or just an `CNAME`/`ALIAS` if using a subdomain).
4. Once DNS propagates (minutes to a few hours), Vercel issues a free HTTPS certificate automatically.
5. Update `NEXT_PUBLIC_SITE_URL`, the GitHub OAuth App's Homepage/Callback URLs, and `config.yml`'s `base_url` to the new domain, then redeploy.

## Local development

```bash
npm install
cp .env.example .env       # fill in values if you want to test the CMS locally
npm run dev
```

Runs at `http://localhost:3000`. Draft projects/writeups (`draft: true`) are visible locally but hidden once built for production — see the README's "Publishing drafts" section.
