# Agent rules and project notes

## Goal

CareUHere is a frontend-only sample website for clinics, shown to clinic owners in Bokaro Steel
City to sell them a website. React, Vite, Tailwind. English. No backend.

## Editing

- Name, phone, address, timings, doctors, services and the "Website by" line: `src/site.ts`.
- Pages: `src/pages/` (Home, Services, Doctors, Contact), shared header in `src/components/`.
- Pictures: `HERO_PHOTO` and `SERVICE_PHOTOS` in `src/site.ts`.
- Logic (open status, WhatsApp message): `src/logic.js`, tested in `test/`.
- Commands: `npm run dev` (port 5181), `npm test`, `npm run check`, `npm run build`.
- Live: https://aman-0402.github.io/CareUHere/

## Rules

- After every change or upgrade, save progress here, then commit and push to `origin/main`
  without waiting to be asked.
- No `Co-Authored-By` line or other co-author or tool attribution in commits.
- Add a log entry below with every change.
- Keep the "Sample website" banner and `noindex`. No real clinic's or doctor's name, no invented
  reviews, ratings, patient counts or qualifications.
- This repository is public: no lead data, no secrets.

## Design

- Mix of calm medical, warm family clinic and bold premium. Ink navy, blue, marigold.
- Bricolage Grotesque for headings, Figtree for text. Max width 1500px, phones from 360px.
- Picture-led, icons only where needed. Design one section at a time, homepage first.

## Progress

Done:

- Separate pages: Home, Services, Doctors, Contact.
- Homepage section 1: header, first screen with photo, info strip.
- Homepage section 2: large service cards (`src/components/ServiceCards.tsx`).
- Open/closed status and weekly timings (India time).
- Appointment form that sends the details on WhatsApp.
- Services, doctors, Google Maps directions and emergency note.
- Mobile bottom bar (Call shows once a clinic phone is set).

Pending:

- Next homepage sections. Redesign of Services, Doctors and Contact pages.
- Store copies of the stock photos in the repo (now linked from Pexels and Unsplash).
- ECG and home visit photos.
- Replace the child health photo with one where the child is clothed.
- "Website by" name and number in `src/site.ts`.
- Clinic phone in `src/site.ts`.

## Log

- First version of the clinic demo. Developer name and phone are still placeholders.
- 2026-12-14: Added the progress section and made the save, commit and push rule explicit.
- 2026-12-14: Split into four pages, new header and first screen, 1500px layout.
- 2026-12-14: Linked stock photos on the home first screen and four services.
- 2026-12-15: Added the large service cards to the home page.
- 2026-12-15: Checked the live photos and reframed the blood pressure photo.
