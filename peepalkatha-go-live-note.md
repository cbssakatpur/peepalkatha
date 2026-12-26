# PeepalKatha go-live — checked 25 Dec 2026 (morning)

## What I verified in cbssakatpur/peepalkatha today
- Latest commit is still 509b639 (Chinnu's scene). No `.github/` folder exists yet; `peepalkatha-workflows.zip` still sits in the repo root, unopened by GitHub.
- `index.html` is at the repo root and is a plain static page. It needs only `css/`, `js/`, `data/` and `app/` beside it. No build step.

## The part we had framed wrong
The blocker was never really the workflow upload:
1. GitHub Pages can publish straight from a branch (Settings → Pages → Deploy from a branch → main, root) with no workflow file at all, when there is no build step.
2. But this repo is private. On GitHub Free, Pages needs a public repo; private-repo Pages needs Pro, Team or Enterprise.
3. Even then, a Pages site is public on the internet. Publishing from the repo root would also make every other root file reachable by URL — the scene scripts, sample lessons and both zip files included.
4. Pages terms also bar using it to run a business or commercial SaaS, which PeepalKatha will become.

## Recommendation
Keep the repo private and do not publish from its root. Publish only the site files (`index.html`, `css/`, `js/`, `data/`, `app/`):
- **Option A (fits your defaults): Render static site** from the private repo, with a publish directory or build step that copies only the site files. No Vercel, repo stays private, scripts stay private.
- **Option B: a separate public, site-only repo** for GitHub Pages, keeping content and scripts in the private repo. More moving parts, and Pages' commercial-use limit still applies at launch.

Either way, the workflow zip is not needed, and the sign-up form still needs a real provider before launch (the page itself says so).

Nothing has been changed or pushed. The Tamil Chinnu decision from last evening is untouched — this can wait until after Christmas.
