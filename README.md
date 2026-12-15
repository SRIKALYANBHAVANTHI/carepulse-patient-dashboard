# CarePulse — Patient Care Overview

CarePulse is a responsive, front-end patient-care dashboard concept built with React, TypeScript and Vite. It brings a small set of fictional patient records, vital signs, appointments and recent care-team updates into one workspace.

> **Important:** This repository is a portfolio/demo application. All patient records are synthetic examples. It is not a medical device, does not provide clinical decision support, and must not be used with real patient information or for real-world care decisions.

## What is included

- Patient directory with live search by name, record ID or condition.
- Selectable patient summaries with demographics, latest vitals, medications and allergy notes.
- Responsive dashboard metrics and a blood-pressure trend visualization.
- Appointment schedule and recent activity feed.
- Small-screen navigation and a demo-only add-patient information dialog.
- Typed patient data kept separately from the UI for straightforward extension.

## Tech stack

- React + TypeScript
- Vite
- Recharts for the trend visualization
- Lucide React for interface icons
- CSS with responsive layouts and component-level styling

## Run locally

Requires Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Create a production build:

```bash
npm run build
npm run preview
```

## Project structure

```text
carepulse-patient-dashboard/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── App.tsx
    ├── data.ts
    ├── main.tsx
    └── styles.css
```

## Notes and next steps

The current build is intentionally client-side: actions are local UI state and data is held in `src/data.ts`. A production system would need an authenticated backend, role-based access controls, audit logging, encryption, input validation, retention policies and a security/privacy review before any real health information could be handled. Clinical data must only be integrated through an approved, compliant system.

## License

This project is provided for learning and portfolio demonstration. Add a license before redistributing it as an open-source package.
