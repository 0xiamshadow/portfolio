# Git & GitHub Guide — Zero to Published

This assumes you have never used Git before. Follow it top to bottom once; after that you'll only ever need the "Day-to-day workflow" section near the bottom.

## 1. Install Git

**Windows:** download and run the installer from [git-scm.com](https://git-scm.com/download/win). Accept the defaults.

**macOS:** open Terminal and run:
```bash
git --version
```
If it's not installed, macOS will prompt you to install the Xcode Command Line Tools — accept that.

**Linux (Debian/Ubuntu):**
```bash
sudo apt update && sudo apt install git
```

Verify it worked, on any OS:
```bash
git --version
```

## 2. Configure Git (one-time, per computer)

Git stamps every commit with a name and email. Set these once:

```bash
git config --global user.name "Ahmad Hussain"
git config --global user.email "iam.ahmad.in@gmail.com"
```

Use the same email as your GitHub account so commits link to your profile correctly.

## 3. Create a GitHub account

If you don't already have one: [github.com/join](https://github.com/join). Your profile URL becomes `github.com/<username>` — based on the brief, that's `github.com/0xiamshadow`.

## 4. Create the repository

On GitHub:

1. Click the **+** in the top-right → **New repository**.
2. **Repository name:** `portfolio` (lowercase, hyphens not underscores, no spaces). Avoid naming it `<username>.github.io` unless you specifically want GitHub Pages hosting — this project deploys to Vercel instead (see `docs/DEPLOYMENT.md` for why), so a plain descriptive name is better and won't be confused with a Pages site later.
3. **Description:** a one-line, keyword-rich summary recruiters and search will actually read:
   > Penetration testing & red team portfolio — Next.js, TypeScript, Tailwind. Built with a free Git-based CMS for content editing.
4. **Public.** A private portfolio doesn't get you interviews.
5. Do **not** check "Add a README" — this project already has one; adding one on GitHub first causes a conflict you'd have to resolve on your very first push.
6. Click **Create repository**. GitHub will show you a page with commands — ignore it, the steps below cover the same thing with more explanation.

## 5. Push this project to that repository

From inside the project folder on your computer:

```bash
git init
git add .
git commit -m "chore: initial commit — portfolio scaffold"
git branch -M main
git remote add origin https://github.com/0xiamshadow/portfolio.git
git push -u origin main
```

What each line does:
- `git init` — turns this folder into a Git repository (creates a hidden `.git/` folder).
- `git add .` — stages every file (respecting `.gitignore`, so `node_modules` and `.env` never get staged).
- `git commit -m "..."` — saves a snapshot with a message.
- `git branch -M main` — names your default branch `main` (the modern GitHub default).
- `git remote add origin ...` — tells your local repo where "GitHub" is.
- `git push -u origin main` — uploads it, and remembers this pairing so future pushes are just `git push`.

The first time you push, GitHub will ask you to authenticate — use a **Personal Access Token** as your password (Settings → Developer settings → Personal access tokens → Generate new token, `repo` scope), since GitHub no longer accepts your account password over Git. Alternatively, install [GitHub CLI](https://cli.github.com/) and run `gh auth login`, which handles this for you.

## 6. Day-to-day workflow (this is the part you'll actually repeat)

```bash
git status              # see what changed
git add .                # stage changes
git commit -m "..."       # snapshot with a message
git push                   # upload to GitHub
```

### Writing good commit messages

Use [Conventional Commits](https://www.conventionalcommits.org/) — recruiters and interviewers who check your commit history notice this immediately, and it costs nothing extra:

| Prefix | Use for |
|---|---|
| `feat:` | a new feature or section |
| `fix:` | fixing a bug |
| `content:` | adding/editing portfolio content (projects, writeups, resume) |
| `style:` | visual/CSS-only changes, no logic change |
| `refactor:` | restructuring code without changing behavior |
| `docs:` | README/docs changes only |
| `chore:` | dependency bumps, config, tooling |

Examples:
```
feat: add GitHub activity section
content: publish network reconnaissance toolkit writeup
fix: correct broken resume download link
docs: update deployment guide for custom domain
```

Bad commit messages to avoid: `update`, `fix stuff`, `asdf`, `final`, `final final`.

## 7. Branches (when to bother)

For solo portfolio work, committing straight to `main` is fine. Once you're editing content mostly through the CMS (which commits straight to `main` for you, by design — see `docs/CMS_GUIDE.md`), branches matter most when you're making a **risky code change** you don't want live immediately:

```bash
git checkout -b feature/dark-mode-toggle
# make changes, commit as usual
git push -u origin feature/dark-mode-toggle
```

Then open a **Pull Request** on GitHub from that branch into `main`, review your own diff, and merge when happy. This is the same workflow used on real engineering teams — practicing it now is a legitimate talking point in an interview.

## 8. Repository settings that make you look professional

On your repo's GitHub page:

- **About (gear icon, top right of the repo page):**
  - Add the description from Step 4 if you haven't already.
  - Add your live site URL once deployed.
  - **Topics:** add `nextjs`, `typescript`, `tailwindcss`, `portfolio`, `cybersecurity`, `penetration-testing`, `red-team`, `decap-cms`. Topics make your repo discoverable in GitHub search and signal your stack instantly.
- **Pinning:** on your GitHub profile page, click **Customize your pins** and pin this repo (and 2–3 others that best represent you) so it's the first thing anyone sees on `github.com/0xiamshadow`.
- **License:** already included (`LICENSE`, MIT) — GitHub will detect and display it automatically. MIT was chosen because it's the most recognized permissive license and puts zero friction on anyone (including future employers) looking at your code; a stricter license sends the wrong signal for a portfolio meant to be seen.
- **.gitignore:** already included, tuned for Next.js — keeps `node_modules`, `.next`, and your `.env` (secrets) out of GitHub. Never remove the `.env` line.

## 9. Tags & releases (optional, but a nice touch)

Once the site is deployed and you're happy with it, mark the milestone:

```bash
git tag -a v1.0.0 -m "Initial public launch"
git push origin v1.0.0
```

Then on GitHub: **Releases → Draft a new release**, pick the tag, and write 2–3 lines about what's in this version. Use [Semantic Versioning](https://semver.org/) going forward:

- `v1.0.1` — a small fix (typo, broken link)
- `v1.1.0` — a new section or feature (e.g. added a Testimonials section)
- `v2.0.0` — a redesign or structural rebuild

This is genuinely optional for a portfolio site (it's not a versioned library anyone depends on), but it's a cheap, real demonstration that you understand release discipline — worth having if it comes up in an interview.

## 10. Keeping secrets out of GitHub

Your GitHub OAuth **Client Secret** (used by the CMS login, see `docs/CMS_GUIDE.md`) must never be committed. It lives only as an **environment variable in Vercel**, never in a file in this repo. `.env.example` shows what's needed with empty values — that file is safe to commit; a real `.env` (with actual secrets) is excluded by `.gitignore` and must stay that way.
