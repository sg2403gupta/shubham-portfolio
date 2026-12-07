# Shubham Gupta – Data Analyst Portfolio

A static portfolio site (plain HTML, CSS and JavaScript, no build step).

## Folder structure

```
shubham-portfolio/
├── index.html                  # page content (hero, projects, GitHub, skills, about, contact)
├── favicon.png                 # browser tab icon
├── vercel.json                 # Vercel settings (caching + security headers)
├── css/
│   └── style.css               # all styling, light and dark theme
├── js/
│   ├── main.js                 # theme toggle, banner, counters, project slider, image zoom
│   └── github.js               # loads your public GitHub repos live (see below)
└── assets/
    ├── resume/
    │   └── Shubham_Gupta_Resume.pdf     # the Download Resume buttons point here
    └── projects/                        # dashboard screenshots used in the project slider
        ├── globalstore-1 … 4 *.jpg
        ├── telecom-1 … 3 *.jpg
        └── recruitment-1-dashboard.jpg
```

## Run locally

```bash
cd shubham-portfolio
python -m http.server 8000     # then open http://localhost:8000
```

## Deploy on Vercel

### Option A: GitHub + Vercel (recommended, auto-redeploys on every push)

1. Put these files at the root of your GitHub repository (for example `shubham-gupta-portfolio`):
   ```bash
   git add .
   git commit -m "New portfolio"
   git push origin main
   ```
2. Go to https://vercel.com/new and sign in with GitHub.
3. Import the repository.
4. Leave **Framework Preset** as `Other`, leave Build Command and Output Directory empty, and keep the Root Directory as `./`.
5. Click **Deploy**. Your site is live at `https://<project-name>.vercel.app`.

If your repo is already connected to Vercel, just push the new files; Vercel redeploys on its own.

### Option B: Vercel CLI (no GitHub needed)

```bash
npm i -g vercel
cd shubham-portfolio
vercel          # first run: log in and answer the prompts (framework: Other)
vercel --prod   # publish to your production URL
```

## Custom domain

Vercel dashboard → your project → **Settings → Domains → Add**, then follow the DNS instructions shown there.

## Automatic GitHub projects

`js/github.js` asks GitHub for the public repos of `sg2403gupta` every time the page loads and rebuilds the
"From my GitHub" cards and the "GitHub projects" counter. The cards already in `index.html` are a fallback that is
shown if GitHub cannot be reached (for example when its anonymous rate limit of about 60 requests per hour per visitor is used up).

- Forks, the profile repo, the portfolio repo and the three featured projects are skipped.
  Edit the `SKIP` list at the top of `js/github.js` to change this.
- To change your username, edit `U` in `js/github.js`.
- Repo descriptions come from GitHub, so add a short description to each repo to make its card look fuller.

## Things you maintain by hand

- The three featured project case studies (text and screenshots) in `index.html`.
- The "Dashboard pages", "Core skills" and "Certifications" numbers in the hero stats.
- The resume: replace `assets/resume/Shubham_Gupta_Resume.pdf` and keep the same file name.
