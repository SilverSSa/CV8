![CV8 — Interactive Space Resume & Portfolio](docs/images/banner.png)

<p align="center">
  <img alt="React" src="https://img.shields.io/badge/React-SPA-61DAFB?style=flat-square&logo=react&logoColor=black">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript&logoColor=white">
  <img alt="Vite" src="https://img.shields.io/badge/Vite-Build-646CFF?style=flat-square&logo=vite&logoColor=white">
  <img alt="Tailwind" src="https://img.shields.io/badge/Tailwind-CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white">
</p>

An interactive **space-themed portfolio and resume web application** built with React, TypeScript, Vite, and Tailwind CSS — showcasing skills, projects, certifications, and a protected content-management admin panel.

## Highlights

- **Interactive Starfield Experience:** Custom `StarField` and `GameStarField` components backing `GameDevPortfolio` sections.
- **Protected Admin Panel:** Context-driven auth (`AuthContext`, `ProtectedRoute`, `LoginModal`) with `AdminPanel` and live `NotificationSystem` toasts.
- **Modular Data Layer:** Clean separation across `src/components/`, `src/contexts/`, `src/data/`, `src/hooks/`, and `src/pages/`.

## Local Development

```bash
npm install
npm run dev       # start Vite dev server
npm run lint      # run ESLint
npm run build     # production build
npm run preview   # preview built bundle
```
