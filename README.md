# MADRASAH

A free-first madrasa management app starter for Qawmi and Alia institutions. Built as an installable Progressive Web App (PWA) using React and Vite.

## Current status

This repository contains an early prototype, not a production-ready student information system. It currently includes a responsive dashboard, Bangla/English language toggle, and a local demo student list with an add-student form.

Authentication, role-based access, cloud sync, finance ledger, guardian portal, and complete offline synchronization are not implemented yet. Do not enter real or sensitive student information into this prototype.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Deploy

The included GitHub Actions workflow builds the Vite app and deploys it to GitHub Pages when changes are pushed to `main`. Enable GitHub Pages with **GitHub Actions** as the build and deployment source in repository Settings → Pages.

## Project requirements

See [SRS.md](./SRS.md) for the initial requirements and planned modules.

## Technology

- React + Vite
- Progressive Web App manifest and service worker
- Browser localStorage for prototype-only demo data
- GitHub Pages for free static hosting

## License

No license has been assigned yet. All rights reserved by the repository owner unless a license is added.
