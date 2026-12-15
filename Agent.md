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
- The site should read like a real clinic's: no "sample" banner or wording (decided 2026-12-15).
  Keep the small footer demo line and `noindex`, since the clinic is fictional.
- Names and address are made up. No real clinic's or doctor's name, no made-up phone number
  (it could be a stranger's), no invented reviews, ratings, patient counts or qualifications.
- This repository is public: no lead data, no secrets.

## Design

- Mix of calm medical, warm family clinic and bold premium. Ink navy, blue, marigold.
- Bricolage Grotesque for headings, Figtree for text. Max width 1500px, phones from 360px.
- Picture-led, icons only where needed. Design one section at a time, homepage first.

## Progress

Done:

- All four pages designed: Home, Services, Doctors, Contact.
- Photos for all six services and the home first screen (linked from Pexels and Unsplash).
- Animations in `src/motion.css` and `src/motion.ts`: heartbeat line, scroll reveals, card glow,
  moving service strip, live day timeline, page transitions. All stop for reduced motion.
- Booking form with live WhatsApp message preview and doctor preselect.
- Mobile bottom bar (Call shows once a clinic phone is set).
- Home upgrade pass 1: photo-led first screen, quick booking strip (doctor and date go to the
  contact form through `?doctor=` and `?date=`), "When and where" section with address and 112.
- Services upgrade: photo page head, sticky jump chips, bigger photos, each Book button fills the
  form's problem box with the service (`?note=`).
- Doctors upgrade: photo page head, bigger cards with two different drawn figures, "Not sure who
  to see?" block, headed hours section.
- Contact upgrade: photo page head, blue message preview that stays in view, identical days
  joined in the timings table (`groupHours`), day timeline moved under the timings.
- All four pages upgraded. `PageHead` takes an optional `photo`.

Pending:

- "Website by" name and number (line hidden until then), and clinic phone, in `src/site.ts`.
- Store copies of the stock photos in the repo (needs the photo sites allowed).
- Doctor pictures are drawings until a clinic gives real photos.
- The ECG service photo shows a blood pressure monitor; find a better ECG photo.
- Dev note: after adding a new component file, touch `src/index.css` if Tailwind classes are missing.

## Log

- First version of the clinic demo. Developer name and phone are still placeholders.
- 2026-12-14: Added the progress section and made the save, commit and push rule explicit.
- 2026-12-14: Split into four pages, new header and first screen, 1500px layout.
- 2026-12-14: Linked stock photos on the home first screen and four services.
- 2026-12-15: Added the large service cards to the home page.
- 2026-12-15: Checked the live photos and reframed the blood pressure photo.
- 2026-12-15: Completed all pages with animations; new child health, ECG and home visit photos.
- 2026-12-15: Removed sample wording; added made-up doctor names and address.
- 2026-12-15: Home upgrade: photo-led hero, quick booking strip, lighter card shading, "When and where" section, heartbeat moved to the closing banner. Added `indiaDate` and `startDate` with tests.
- 2026-12-15: Services upgrade: photo `PageHead`, jump chips, service-aware Book buttons.
- 2026-12-15: Dev note: a dev server can cache an empty file if it is read while being rewritten; touching the file fixes it.
- 2026-12-15: Doctors upgrade: photo `PageHead`, bigger cards, different drawn figures, "Not sure who to see?" block.
- 2026-12-15: Contact upgrade: photo `PageHead`, sticky message preview, grouped timings, timeline under timings. Added `groupHours` with a test.
