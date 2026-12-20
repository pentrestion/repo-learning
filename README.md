# Repo School

Repo School is a beginner-friendly learning site built with Astro and the official `@astrojs/starlight` documentation theme. It teaches repository structure, Git basics, publishing to GitHub, and introductory GitHub Actions. The site is static; the live inspector makes read-only requests to GitHub’s public API in the visitor’s browser.

## Set up the project

To create a fresh copy from the official Starlight template:

```sh
npm create astro@latest repo-learning -- --template starlight --install --no-git --yes
cd repo-learning
npm install
```

In this repository, dependencies are already declared and locked. Run `npm install` after cloning, then start the local preview with:

```sh
npm run dev
```

## Project structure

```text
.
├── .github/
│   └── workflows/
│       └── deploy.yml
├── .vscode/
│   ├── extensions.json
│   └── launch.json
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── RepoExplorer.astro
│   │   └── StackBlitzEmbed.astro
│   ├── content/
│   │   └── docs/
│   │       ├── guides/
│   │       │   ├── create-and-publish.mdx
│   │       │   ├── repo-structures.mdx
│   │       │   └── running-code.mdx
│   │       ├── tools/
│   │       │   └── repo-inspector.mdx
│   │       └── index.mdx
│   ├── styles/
│   │   └── custom.css
│   └── content.config.ts
├── astro.config.mjs
├── AGENTS.md
├── .gitignore
├── package.json
├── package-lock.json
└── tsconfig.json
```

## Configure GitHub Pages

Before deploying, edit the `site` and `base` settings near the top of `astro.config.mjs`:

- For a **project site** such as `https://USERNAME.github.io/REPOSITORY_NAME/`, set `site` to `https://USERNAME.github.io` and `base` to `/REPOSITORY_NAME`.
- For a **user or organization site** such as `https://USERNAME.github.io/`, set `site` to `https://USERNAME.github.io` and `base` to `/`.

The configured base path is used by Astro/Starlight when building links and assets. Keep the leading slash and do not add a trailing slash to a project base. Replace the example placeholders with the actual GitHub Pages URL and repository name before publishing.

Push the project to the `main` branch. In the repository on GitHub, open **Settings → Pages**, and under **Build and deployment → Source**, select **GitHub Actions**. This is a one-time repository setting. The workflow at `.github/workflows/deploy.yml` then builds and deploys on every push to `main`; you can also start it from **Actions → Deploy documentation → Run workflow**.

Check the latest workflow run under the repository’s **Actions** tab. When the deploy job succeeds, visit the Pages URL shown in the run summary or under **Settings → Pages**.

## Useful commands

```sh
npm run dev      # Start the local development server.
npm run build    # Build the production site into dist/.
npm run preview  # Preview the production build locally.
```
