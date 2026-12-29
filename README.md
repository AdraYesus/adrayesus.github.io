# Adrael Daniel | Personal portfolio

React + TypeScript + Vite; no server, analytics, third-party fonts, forms or tracking. Designed to work in a GitHub Pages user account repository or a project repository.

## Review before publication

- Confirm the professional biography, role in each project, and project status.
- The AMIMAS and Aureon graphics are original anonymized explanatory diagrams, not internal screenshots.
- The AMIMAS dashboard visualization is an AI-assisted interface study based on the implemented system and uses illustrative stock, QA and sales data. It is not a screenshot of the original operating dashboard. Confirm permission before adding real screenshots or operational data.
- GitHub and LinkedIn links are included; personal email is omitted until authorized.
- Keep project descriptions and outcomes aligned with the work performed; verify any added metrics before publication.
- Replace copyright year if appropriate.

## Run locally

Install Node.js 22 on your Windows PC. Extract the archive, open the folder in VS Code, then run:

```powershell
npm install
npm run dev
```

Open the local URL printed by Vite. Build and preview:

```powershell
npm run build
npm run preview
```

Commit the generated package-lock.json after successful installation. A standalone preview HTML file is included outside the source folder for no-install review. It mirrors the static JSX content and CSS but is not the production React build.

## Deployment (only after Adrael approves)

1. Check whether the GitHub account already has an `AdraYesus.github.io` repository. If not, create a public repository with that exact name.
2. Open the extracted source folder and initialize Git if needed:

```powershell
git init
git add .
git commit -m "Build personal portfolio"
git branch -M main
git remote add origin https://github.com/AdraYesus/AdraYesus.github.io.git
git push -u origin main
```

Do not overwrite an existing repository; inspect its contents first and merge safely.
3. In GitHub repository Settings > Pages, choose GitHub Actions as the source. Run the included workflow manually from the Actions tab. It has no automatic push trigger, so pushing source alone does not publish the site.
4. After the workflow succeeds, open the URL reported by the deployment job (normally https://adrayesus.github.io/). Confirm desktop/mobile layout, links, keyboard access and project claims before sharing it anywhere.

## Validation

The authoring workspace blocks npm registry access, so dependency installation and the React production build could not be executed here. Run the commands above in a network-enabled environment first. The standalone preview is suitable for immediate visual review, not proof that the React code built successfully.

Official GitHub Pages source configuration: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
