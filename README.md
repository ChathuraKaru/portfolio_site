# Chathura Karunasekara – Portfolio

Personal portfolio site for **Chathura Karunasekara**, **Senior Backend Engineer**, built with **Next.js** and configured for **static export** so it can be hosted on **GitHub Pages**.

## Tech stack

- **Framework**: Next.js (App Router, static export)
- **UI**: Hand-crafted responsive layout with modern, dark-themed styling
- **Deployment target**: GitHub Pages (served from static `out` directory)

## Getting started

### 1. Install dependencies

From the project root:

```bash
npm install
```

### 2. Run locally (development)

```bash
npm run dev
```

Then open `http://localhost:3000` in your browser.

## Building for GitHub Pages

This project is configured to export a static site so it can be deployed to GitHub Pages.

### 1. Build & export

```bash
npm run build
```

This runs:

- `next build`
- `next export`

The static site will be generated into the `out` directory.

### 2. Create a GitHub repository

1. Create a new repository on GitHub, for example: `chathura-karunasekara.github.io` **or** `portfolio`.
2. Initialize git in this folder (if you haven’t already):

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin git@github.com:<your-username>/<your-repo>.git
git push -u origin main
```

### 3. Configure GitHub Pages

There are two common approaches:

#### Option A – Deploy from `gh-pages` branch (recommended)

Use the `out` directory as the source for a `gh-pages` branch, for example with `gh-pages` CLI:

```bash
npm install --save-dev gh-pages
```

Add scripts to `package.json`:

```json
"scripts": {
  "dev": "next dev",
  "build": "next build && next export",
  "deploy": "npm run build && gh-pages -d out"
}
```

Then deploy:

```bash
npm run deploy
```

On GitHub, in **Settings → Pages**, set:

- **Source**: `Deploy from a branch`
- **Branch**: `gh-pages` / `/ (root)`

#### Option B – Deploy from `out` folder via GitHub Actions

If you prefer GitHub Actions:

1. Build locally or in CI (running `npm run build`).
2. Upload the `out` folder as the artifact to the `gh-pages` branch using a workflow like:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches:
      - main

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm install
      - run: npm run build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./out
```

Then configure **Settings → Pages** to use `gh-pages` as the source.

## GitHub Pages configuration (basePath & assetPrefix)

The `next.config.mjs` file is already configured to work well with GitHub Pages:

- `output: 'export'` – enables static export via `next export`.
- `images.unoptimized: true` – compatible with static hosting.
- `basePath` and `assetPrefix` are automatically inferred when running on GitHub Actions with `GITHUB_PAGES=true` and `GITHUB_REPOSITORY` set.

If you deploy manually (e.g. via `gh-pages` CLI) to a repository named `portfolio`, the app will be served at:

- `https://<your-username>.github.io/portfolio/`

You usually don’t need to change anything as long as:

- You build using `npm run build`.
- You deploy the contents of `out` to the root of GitHub Pages.

## Customizing content

Most of the content is defined directly in:

- `app/page.jsx` – sections for **Summary**, **Skills**, **Experience**, **Education**, and **Contact**.

Update the text, roles, or add new sections there as your experience evolves.

