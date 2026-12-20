# Sangram Behera — Portfolio

A responsive developer portfolio built with Angular 21. It presents the work history, projects, skills, education, and contact details from Sangram Behera's resume.

## Requirements

- Node.js 20.19 or newer (or Node.js 22.12 or newer)
- npm

## Getting started

```bash
npm install
npm start
```

Open the local URL printed by Angular CLI.

## Available scripts

| Command | Description |
| --- | --- |
| `npm start` | Start the Angular development server |
| `npm run dev` | Start the Angular development server |
| `npm run build` | Create a production build |
| `npm run lint` | Run Oxlint on the application source |

## Project structure

```text
src/
  app/
    components/   Shared navigation
    pages/        Routed portfolio pages
    app.routes.ts Angular routes
    resume.data.ts Resume content
  main.ts         Angular bootstrap
  styles.css      Theme, layout, and responsive styles
public/           Static assets and hosting redirects
```

The site supports light and dark themes, responsive navigation, and a contact form delivered through EmailJS. Update the EmailJS service, template, and public key in `src/app/pages/contact.component.ts` when connecting the form to another account.

The supplied resume PDF is available from the Resume link in the navigation. Production builds are written to `dist/portfolio/browser`.
