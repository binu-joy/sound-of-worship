# Sound of Worship (SOW) Formation Hub

React website MVP for Jesus Youth UK Music Ministry, built with React, TypeScript and Vite. GitHub Pages deployment is prepared. Authentication and backend services are not configured; private documents are not included.

## Run locally

Use Node.js 22 LTS or later and npm.

```sh
cd sound-of-worship
npm install
npm run dev
```

Open the Local URL Vite prints (normally http://127.0.0.1:5173). Stop the server with Ctrl+C. Changes in `src/` reload automatically.

## Production build preview

```sh
npm run build
npm run preview
```

Open the printed URL (normally http://127.0.0.1:4173). `npm run build` runs strict TypeScript checks and produces a static `dist/` directory. These commands do not deploy anything.

## Pages and behaviour

- Home: `#/` — five clickable cards, grouped into Day 1 and Day 2.
- Formation blocks: `#/formation/01` through `#/formation/05`.
- Programme: `#/programme` — illustrative timetable, with liturgy and other activities separate from the five blocks.
- Resource library: `#/resources` — a restricted team Drive folder link, plus searchable and filterable planned resources behind a “Show planned resources” toggle. No individual resource files are linked yet.
- About: `#/about` — purpose, intended audience and approval/access boundaries.

Hash routing supports direct links and browser back/forward without server rewrite rules. A mobile navigation menu, skip link, focus handling, reduced-motion support and responsive tables are included. There is one `h1` per page.

## Update content

`src/data.ts` is the main editorial source: block titles, overviews, proposed objectives, teaching areas, facilitator preparation, activities and the illustrative schedule. Reusable components and page layouts are in `src/main.tsx`; design tokens and responsive styles are in `src/styles.css`.

The library generates three placeholders per block. None links to a file. Replace placeholders only after documents, publication permissions and the access architecture have been approved. Preserve visible approval status until materials are approved. No dates or event location are asserted; all timetable times are illustrative.

## Security and future architecture

This MVP is publicly readable by anyone who can reach its server/build. “Facilitator edition” describes the intended audience, not an access restriction. The development server binds to loopback by default. No fake login or client-side password protection is included.

Before using internal resources, decide on hosting and server-enforced identity/access controls, group membership and document-level authorisation. Protect both the site and the underlying document URLs; hiding links is insufficient. Never commit private documents, tokens, API keys or other secrets. `.env` files are ignored, but anything exposed with `VITE_` is public browser code.

Decorative artwork is CSS only. Fonts use Google Fonts with local system fallbacks; no document content is sent to an AI service. For a completely offline preview, remove the font import in `src/styles.css`.

## Content status

The five-block, 1.5-day structure is approved. All added learning objectives, teaching outlines, activities, resource names and schedule timings are proposed working drafts awaiting review. Mass and Adoration arrangements require organising-team confirmation.

## Verification completed

- Dependencies installed successfully; npm reported no known vulnerabilities at installation.
- `npm run build` passed strict TypeScript checks and the production Vite build.
- Local Vite development server returned HTTP 200.
- Visual browser QA could not run because the session browser access host was unavailable. Mobile layouts and keyboard flows should receive a browser review before release.

## Uploaded reference files

The initial seven uploads have been organised in `reference-materials/`. Its README indexes the renamed files; `inventory.json` retains original filenames and checksums, and `REVIEW-NOTES.md` records editorial issues. Original Office files and artwork are preserved byte-for-byte. This folder and the incoming `file-dump/` folder are ignored by Git, denied by Vite’s file server and excluded from the application build. They are local editorial references, not approved downloads. Do not include them in a deployment archive.

## Publish on GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds on pushes to `main` and deploys only `dist/`. In repository Settings → Pages, select **GitHub Actions** as the build source. Deployment requires an authenticated GitHub account and a repository. The workflow is prepared locally; this README does not imply that a remote repository or live deployment exists.

A public repository and public website expose their tracked source and displayed content. Keep ministry documents in restricted Google Drive folders and link to them once their URLs are available. Never force-add ignored internal files. Before each initial publication, inspect `git ls-files` to confirm that `reference-materials/`, `file-dump/`, credentials and uploaded Office files are absent.

## Ministry branding and resource access

The header uses the original Jesus Youth logo from the official UK website (`https://www.jesusyouth.co.uk/jylogo.svg`). The asset is stored in `src/assets/jesus-youth-logo.svg` without changing its proportions or colours. Other interface icons are consistent decorative SVGs.

The shared Google Drive folder URL is a public-facing link, not a credential. Opening it relies on the visitor’s Google account and the folder’s existing permissions; the website does not grant access or verify membership. Individual document links and approval states remain pending. Planned resources are hidden by default so they are not mistaken for available downloads.
