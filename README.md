# CarePulse — Patient Care Dashboard

CarePulse is a responsive, front-end patient-care dashboard concept built with React, TypeScript and Vite. It uses fictional patient records to demonstrate how a care team could review patient information, appointments and care-plan progress in one workspace.

> **Important:** This repository is a portfolio/demo application. All patient records and clinical details are synthetic examples. It is not a medical device, does not provide clinical decision support, and must not be used with real patient information or for real-world care decisions.

## Dashboard sections

The application includes six navigable views:

- **Overview:** Dashboard metrics, a patient summary, a blood-pressure trend chart, upcoming schedule items and recent activity.
- **Patients:** Searchable patient directory with selectable records and a patient detail summary.
- **Appointments:** Appointment schedule view using sample appointment data.
- **Clinical Notes:** Example clinical-note entries for demonstration purposes.
- **Care Plans:** Sample care-plan goals and progress indicators.
- **Settings:** Demo profile and privacy information, plus local interface preferences such as the compact layout option.

The interface is designed to adapt to desktop and smaller screens. Interactions are demonstration-only and do not connect to a live clinical system or persist to a backend.

## Tech stack

- React + TypeScript
- Vite
- Recharts for data visualization
- Lucide React for interface icons
- CSS with responsive layouts and component-level styling

## Run locally

Requires Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Create and preview a production build:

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
    ├── styles.css
    └── vite-env.d.ts
```

The `vite-env.d.ts` file provides Vite client type declarations used by the TypeScript build.

## Notes and next steps

The current application is intentionally client-side: sample data is held in `src/data.ts`, and interface interactions use local UI state. It has no production backend, authentication, or data persistence.

A real healthcare application would require an authenticated backend, role-based access controls, audit logging, encryption, input validation, retention policies and a security/privacy review before any real health information could be handled. Clinical data must only be integrated through an approved, compliant system.

## License

This project is provided for learning and portfolio demonstration. Add a license before redistributing it as an open-source package.
