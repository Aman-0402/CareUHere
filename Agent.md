# Agent rules and project notes

## Goal

CareUHere is a frontend-only sample website for clinics, shown to clinic owners in Bokaro Steel
City to sell them a website. React, Vite, Tailwind. English. No backend.

## Editing

- Name, phone, address, timings, doctors, services and the "Website by" line: `src/site.ts`.
- Logic (open status, WhatsApp message): `src/logic.js`, tested in `test/`.
- Commands: `npm run dev` (port 5181), `npm test`, `npm run check`, `npm run build`.
- Live: https://aman-0402.github.io/CareUHere/

## Rules

- After every change, commit and push to `origin/main` without waiting to be asked.
- No `Co-Authored-By` line or other co-author or tool attribution in commits.
- Add a log entry below with every change.
- Keep the "Sample website" banner and `noindex`. No real clinic's or doctor's name, no invented
  reviews, ratings, patient counts or qualifications.
- This repository is public: no lead data, no secrets.

## Log

- First version of the clinic demo. Developer name and phone are still placeholders.
