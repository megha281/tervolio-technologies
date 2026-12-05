# Tervolio Technologies

A responsive React 18 + Vite website for Tervolio Technologies. The existing contact form continues to post to the configured `VITE_FORM_ENDPOINT`.

## Run locally

Install Node.js 18 or newer, then open PowerShell:

```powershell
cd C:\path\to\tervolio
npm.cmd install
npm.cmd run dev
```

Open the local URL printed by Vite. Build and preview:

```powershell
npm.cmd run build
npm.cmd run preview
```

The contact form needs the existing `VITE_FORM_ENDPOINT`. If it is unset, it validates the form and explains that no message was sent; the published email address remains available as a fallback.

## Environment variables

Copy `.env.example` to `.env` for local development. Keep existing production values when updating the current Vercel project.

| Variable | Purpose |
| --- | --- |
| `VITE_FORM_ENDPOINT` | Existing contact-form service URL |
| `VITE_CONTACT_EMAIL` | Optional public contact email override |
| `VITE_SOVRIXA_URL` | Optional Sovrixa AI website URL |
| `VITE_LINKEDIN_URL`, `VITE_GITHUB_URL`, `VITE_X_URL`, `VITE_INSTAGRAM_URL` | Optional footer social links |

## Deployment

For Vercel, keep the existing project and production domain. Build with `npm.cmd run build`; the output directory is `dist`. Preserve the existing contact-form environment variable.

For other static hosts, `npm.cmd run build` creates `dist/`. The project retains its relative Vite base for static hosting.

The canonical URL and Google Search Console verification tag remain in `index.html`; the original logo remains `public/logo.jpeg`.

## Project structure

```text
index.html
src/
  main.jsx
  App.jsx
  components/
  data/content.js
  styles/global.css
public/
```
