# Hosting on GitHub Pages

Your site is a **static export** (the `out/` folder after `npm run build`). You can host it on GitHub Pages in two ways.

---

## Option 1: GitHub Actions (recommended)

Push your code; GitHub builds and deploys the site for you. Works for both **user/org sites** and **project sites**.

### 1. Push your code to GitHub

Create a repo and push (if you haven’t already):

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

- **User/org site:** repo name must be `YOUR_USERNAME.github.io` → site at **https://YOUR_USERNAME.github.io**
- **Project site:** any other name (e.g. `portfolio`) → site at **https://YOUR_USERNAME.github.io/portfolio**

### 2. Turn on GitHub Pages and use Actions

1. On GitHub: **Settings** → **Pages**.
2. Under **Build and deployment**:
   - **Source:** choose **GitHub Actions** (not “Deploy from a branch”).

The repo already includes `.github/workflows/deploy.yml`. It runs on every push to `main`, builds with the right `basePath` for project sites, and deploys the `out/` folder.

### 3. Deploy

Push to `main` (or re-run the workflow). After it finishes, the site will be live at the URL shown in **Settings → Pages**.

---

## Option 2: Deploy from your machine with `gh-pages`

You build locally and push the `out/` folder to a `gh-pages` branch.

### 1. Install and add deploy script

```bash
npm install --save-dev gh-pages
```

In `package.json`, add a deploy script:

```json
"scripts": {
  "dev": "next dev",
  "build": "next build",
  "deploy": "gh-pages -d out"
}
```

### 2. Build, then deploy

**If the site will be at a project URL** (e.g. **https://username.github.io/portfolio**):

```bash
GITHUB_PAGES=true GITHUB_REPOSITORY=YOUR_USERNAME/portfolio npm run build
npm run deploy
```

Use your real GitHub username and repo name.

**If the repo is `username.github.io`** (user site at **https://username.github.io**):

```bash
npm run build
npm run deploy
```

### 3. Configure Pages to use `gh-pages` branch

1. **Settings** → **Pages**.
2. **Source:** **Deploy from a branch**.
3. **Branch:** `gh-pages` → **/ (root)** → **Save**.

The first time you run `npm run deploy`, it will create the `gh-pages` branch and push `out/`. The site will be available after a short delay.

---

## Summary

| Method              | When to use                         |
|---------------------|-------------------------------------|
| **GitHub Actions**   | You want push-to-deploy; no local deploy step. |
| **gh-pages CLI**     | You prefer building and deploying from your machine. |

**Important:** For a **project site** (e.g. `portfolio`), the build must use `basePath` so assets and routes work. The Actions workflow sets `GITHUB_PAGES` and `GITHUB_REPOSITORY` for you. With the `gh-pages` method, you must set them yourself when running `npm run build` (see step 2 above).
