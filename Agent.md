# Agent rules and project notes

## Goal

CareUHere is a frontend-only sample website for clinics, shown to clinic owners in Bokaro Steel
City to sell them a website. React, Vite, Tailwind. English and Hindi (switch in the header, decided
2026-12-16). No backend.

## Editing

- Name, phone, address, timings, doctors, services and the "Website by" line: `src/site.ts`.
- Pages: `src/pages/` (Home, Services, Doctors, Contact), shared header in `src/components/`.
- Pictures: `public/photos/*.webp`, named in `HERO_PHOTO` and `SERVICE_PHOTOS` in `src/site.ts`. Each page head image is preloaded in that page's `index.html`: change both together.
- Logic (open status, WhatsApp message): `src/logic.js`, tested in `test/`.
- Hindi: every visible text goes through `t()` or `rich()` from `src/i18n.tsx`; the English text is the key
  and its Hindi is in `src/hi.js`. Words that `logic.js` builds into sentences (days, open status, form
  errors) are in `src/locale.js`. `test/hi.test.mjs` fails if a `t("...")` text has no Hindi. In dev,
  `window.__missing` lists any English text shown in Hindi without a translation.
- The clinic model ("Step inside the clinic" on Home): the building is `src/three/clinic.ts`, the camera
  `src/three/tour.ts`, the section `src/components/Tour.tsx`. There is one room per service and `ROOMS`/`PLACES`
  follow the service titles (`test/tour.test.mjs` fails if they differ). Phones show the pictures
  `public/photos/room-*.webp` until asked for 3D. After changing the model, retake them: `npm run dev`, then in
  the browser console `(await import("/src/stills.ts")).shoot()` and save each pair as `public/photos/<name>.webp`.
- Opening: `src/components/Loader.tsx`, plain drawn SVG and CSS (`.cu-*` and `.intro-screen` in `src/index.css`), no WebGL: a pulse line is drawn, pulse, blood pressure and temperature come up, then the name. Once per visit; `?intro` replays it; reduced motion skips it. The only 3D left is the clinic model.
- Facts strip on Home: `src/components/Facts.tsx` (doctors, services, languages, WhatsApp booking), text in `hi.js`.
- Commands: `npm run dev` (port 5181), `npm test`, `npm run check`, `npm run build`.
- Live: https://aman-0402.github.io/CareUHere/

## Rules

- After every change or upgrade, save progress here, then commit and push to `origin/main`
  without waiting to be asked.
- No `Co-Authored-By` line or other co-author or tool attribution in commits.
- Add a log entry below with every change.
- The site should read like a real clinic's: no "sample" banner or wording (decided 2026-12-15).
  The footer demo line was removed too (2026-12-18). Keep `noindex`, since the clinic is fictional.
- Names and address are made up. No real clinic's or doctor's name, no made-up phone number
  (it could be a stranger's), no invented reviews, ratings, patient counts or qualifications.
  The clinic phone in `src/site.ts` (9852104967) was given by the owner on 2026-12-15 and is public.
- This repository is public: no lead data, no secrets.
- The footer ends with the domain line: "On a real site you buy your own domain, in your own name and with your own ID, for the years you choose. The domain, its renewals and any legal matter about it are yours, not ours." (same meaning as `DOMAIN_NOTE` in the freelancer repo's `src/content/packages.ts`; owner's words, 2026-12-31). Keep it in the footer of every page and in any new demo built from this one. The Hindi is in `src/hi.js`; a test fails if it is missing.

## Design

- Mix of calm medical, warm family clinic and bold premium. Ink navy, blue, marigold.
- Bricolage Grotesque for headings, Figtree for text. Max width 1500px, phones from 360px.
- Picture-led, icons only where needed. Design one section at a time, homepage first.

## New clinic checklist

Making this site for a real clinic (do not push a real clinic's data to this public repo; work in a copy):

1. `src/site.ts` and `src/hi.js`: add Hindi for every new name, service, note and address in `hi.js`.
   `CLINIC` (name, tagline, phone without +91, address, `mapQuery`, `hours`, doctors, services),
   `DOCTOR_DETAILS`, `SERVICE_DETAILS`, `DEVELOPER`. Keep the doctor names, qualifications and services
   exactly as the clinic confirms. Nothing invented.
2. Photos: replace `public/photos/*.webp` (keep the file names or update `HERO_PHOTO` and `SERVICE_PHOTOS`).
   Use the clinic's own photos if it has them. Update the preload tags in each `index.html` if a name changes.
3. Doctor pictures: swap the drawn `Figure` for real photos once the clinic gives them.
4. `public/og.jpg`: redraw the 1200x630 share image with the new name.
5. Web address: `base` in `vite.config.ts`, the `/CareUHere/` links in the four page `index.html` files
   (`og:url`, `og:image`), and `.github/workflows` if the repository name changes.
6. `404.html` and `get-a-website/` have no share tags. Add them only if those pages are shared.
7. Remove the `noindex` meta tag and the footer demo line, and delete `get-a-website/` (and its link in
   `Footer.tsx`), because the clinic is real and the pitch page is for selling.
8. `npm test`, `npm run check`, `npm run build`, then check Home and Contact at 390 px and run Lighthouse twice.

## Progress

- 2026-12-22: redesign and new opening. The 3D intro (`three/intro.ts` and its worker path) is replaced by an instant drawn check-up opening (pulse line, three vitals, name; about 4.2 s). Home has a facts strip after the moving band. Base font size is 106.25%, and the header was tightened so it fits at 320px in English and Hindi. Checked: tsc, 25 tests, build, axe 0 on all pages at 1280 and 390 (English) and on Home at 390 (Hindi), no sideways scroll 320 to 2560 in English and at 320, 390 and 1280 in Hindi. Not tested: real iPhone, Mac or Android devices.
- 2026-12-22: `recover.ts` (a build plugin) adds `recover.js` to every page: if a script or stylesheet of the site 404s after a deploy (old cached HTML), the page reloads once by itself instead of staying blank.
- 2026-12-22: the two 3D scenes (intro and clinic model) now build and draw in a worker (`src/three/view.ts` is the page side, `scene.worker.ts` the worker, `messages.ts` what they say), so starting them no longer freezes the page: desktop Lighthouse speed on a local build went from 82 to 100. Older browsers draw on the page as before. Scene files must not use `document` or `window`.
- 2026-12-22: the Lighthouse line on get-a-website now states measured scores (it said 100 for speed, which was not true of every page), and the page has a description.
- 2026-12-22: Retina and other high-density screens: the 3D canvases were drawn too big (zoomed and pushed to the bottom right, loading screen included). They now fit their boxes.
- 2026-12-22: on short laptop screens (1280x690) the booking bar no longer runs off the first screen.
- 2026-12-18: added README.md (what the site is, live link, pages).
Done:

- All four pages designed: Home, Services, Doctors, Contact.
- Photos for all six services and the home first screen, saved as WebP in `public/photos/` (from Pexels).
- Animations in `src/motion.css` and `src/motion.ts`: heartbeat line, scroll reveals, card glow,
  moving service strip, live day timeline, page transitions, hero photo zoom on scroll (`.hero-zoom`),
  card tilt toward the mouse (`data-glow` cards). All stop for reduced motion.
- Booking form with live WhatsApp message preview and doctor preselect. Checked by
  `validateAppointment` in `src/logic.js` (name, doctor, date, closed days, note length); errors show
  under each field after leaving it or on send, and the first bad field gets focus.
- Mobile bottom bar (Call shows once a clinic phone is set; it is set now).
- Home upgrade pass 1: photo-led first screen, quick booking strip (doctor and date go to the
  contact form through `?doctor=` and `?date=`), "When and where" section with address and 112.
- Services upgrade: photo page head, sticky jump chips, bigger photos, each Book button fills the
  form's problem box with the service (`?note=`).
- Services rows: tinted panels with a "What we help with" list, "Bring with you" tip, the doctor who
  sees it, and a WhatsApp question button. Text lives in `SERVICE_DETAILS` in `src/site.ts`.
- Share preview: each page has Open Graph tags and `public/og.jpg` (1200x630, drawn from the hero
  photo). The image URL in the four `index.html` files is the live address; change it if the site moves.
- Footer (`Footer`): address, directions, phone, WhatsApp, hours with today marked, page links.
- FAQ (`Faq`) on Home and Contact: native open/close list, one answer open at a time. Answers use
  only what the site already says; hours come from `src/site.ts`.
- Doctors page: one large panel per doctor (`DoctorPanels`) with what they see patients for
  (`DOCTOR_DETAILS` in `src/site.ts`), their services (from `SERVICE_DETAILS`), Book and Ask on
  WhatsApp buttons. Home keeps the compact cards (`Doctors`).
- Doctors upgrade: photo page head, bigger cards with two different drawn figures, "Not sure who
  to see?" block, headed hours section.
- Contact upgrade: photo page head, blue message preview that stays in view, identical days
  joined in the timings table (`groupHours`), day timeline moved under the timings.
- Booking form "Preferred time" (No preference, Morning, Evening). Options come from the real hours
  of the chosen date (`sessionsFor` in `src/logic.js`); closed or already ended sessions are greyed and
  rejected by `validateAppointment`. The choice goes into the WhatsApp message.
- Page not found: `404.html` (page `notfound`, `src/pages/NotFound.tsx`). GitHub Pages serves it for
  any unknown address; it is a Vite input and uses absolute `/CareUHere/` asset paths so it works at any depth.
- "Skip to content" link (first Tab stop, in `App.tsx`) jumps to `<main id="main">`.
- "Add to contacts" button (`SaveContact`) on Contact and in the Footer: builds `CareUHere.vcf` in the browser
  from `CLINIC` with `clinicVCard` in `src/logic.js` (tested). Hidden with the phone if no phone is set (Footer).
- Pitch page `get-a-website/` (`src/pages/Pitch.tsx`, page `pitch`): for clinic owners. Only claims what the
  site really does; no prices, no reviews. Not in the main menu. The WhatsApp button and the footer link
  to it appear only once `DEVELOPER` is filled in `src/site.ts`.
- Colour pass: page background warmer (`#f9f8f5`); closing banner (`CallToAction`, Pitch) and the day
  timeline (`DayLine`) are light now (marigold tint, white card) so navy stays for photo heads and the
  footer; open/closed status is a soft green or marigold pill (`--color-open-soft`).
- Hindi/English switch (header button, shows the other language's name). Choice saved in the browser
  (`careuhere-lang`); `?lang=hi` or `?lang=en` in the address wins; first visit follows the browser language.
  All pages, form errors, open status and FAQ switch without a reload; `<html lang>` and the tab title
  follow. Devanagari font `Noto Sans Devanagari` (self-hosted, loads only when Hindi is shown). The
  WhatsApp messages (booking request, general enquiry, doctor and service questions, pitch) are written
  in the language being shown; the booking message labels are in `src/locale.js` (`message`). Doctor names, services and address have Hindi spellings in `src/hi.js`.
- All four pages upgraded. `PageHead` takes an optional `photo`.
- Lighthouse on the production build (mobile): performance 94 to 100, accessibility 100, best
  practices 100. SEO is 63 only because of the deliberate `noindex`.

- Clinic model on Home: a cutaway 3D building with reception, a room for each service and the home-visit van.
  Pick a room (chips or tap on the model), drag to turn, or "Take the tour". The card beside it has the service
  details, Book and Ask on WhatsApp. English and Hindi. Three.js loads only near the section, on wide screens
  with a real GPU; phones get pictures and an "Open the 3D view" button.
- Intro (3.8 s): a 3D medical cross assembles, a heart beats and a pulse line runs past. Phones get a flat
  drawn version without Three.js. Skip button; none with reduced motion.
- "Website by" is filled in (`DEVELOPER` in `src/site.ts`), so the footer and pitch page show it.
- Content Security Policy in the build (`vite.config.ts`): own files only, plus the Google map frame. A new
  outside script, font or frame needs adding there.

Pending:

- Doctor pictures are drawings until a clinic gives real photos.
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
- 2026-12-15: Lighthouse fixes: stock photos saved in the repo as small WebP files (no more third-party cookie), hero and page head images preloaded, doctor names are `h2` on the Doctors page. LCP fell from about 4 s to 1.3 to 2.5 s.
- 2026-12-15: `vite preview` served the JS as HTML under the `/CareUHere/` base (blank page). Test a production build with a plain static server instead.
- 2026-12-15: Added hero photo zoom on scroll and card tilt. CSS and a few lines in `motion.ts`, no new package. Both off for reduced motion; tilt is mouse only.
- 2026-12-15: New ECG photo (Pexels 8460089): a patient with electrodes next to an ECG machine. Replaces the blood pressure monitor picture.
- 2026-12-15: Fixed `#section` links (for example `services/#ecg`, `contact/#book`) not jumping on a fresh page load: `App` now scrolls to the section once the page is drawn.
- 2026-12-15: Form validation: `validateAppointment` (with tests), inline errors, focus on the first bad field, sent message with a fallback link, cleaned message text. Contact map now loads only after "Show map" (lazy and private). Fixed a long note stretching the preview bubble and squeezing the form. Photos decode async.
- 2026-12-15: Lighthouse varies on the first run after a server starts (Contact 94 then 100). Run it twice and use the second.
- 2026-12-15: Set the clinic phone (9852104967): Call buttons now show, WhatsApp goes to that number, Call link on the Contact page. Removed the scroll progress bar.
- 2026-12-15: Services page made more detailed: each service has a panel with what it covers, what to bring, who sees it, Book and Ask on WhatsApp buttons (`SERVICE_DETAILS`).
- 2026-12-15: Doctors page made more detailed the same way as Services: large panels, "Sees patients for", linked services, Ask on WhatsApp. `slug` moved to `src/clinic.ts`.
- 2026-12-15: Added the WhatsApp share preview (Open Graph tags and `og.jpg`), a richer navy footer and a FAQ section on Home and Contact. Lighthouse stays at 100 for speed, accessibility and best practices.
- 2026-12-15: Added morning/evening preferred time to the booking form (`sessionsFor`, session rules in `validateAppointment`, "Preferred time" line in the message). Choice resets if the new date lacks that session. Tests: 16 pass.
- 2026-12-15: Added a branded page not found page (`404.html`, `NotFound.tsx`): big 404, heartbeat line, Book, WhatsApp, Call and page links. Checked on a static build at desktop and 390 px.
- 2026-12-15: Added a skip to content link: hidden until keyboard focus, first Tab stop on every page, moves focus into `main`.
- 2026-12-15: Added an Add to contacts button (vCard 3.0 download: name, tagline, phone, address) on Contact and in the footer. `clinicVCard` tested. Tests: 18 pass.
- 2026-12-15: Added the "Get a website like this" pitch page (`get-a-website/`): what patients get, what is in the site, 3 steps, WhatsApp button to the developer (hidden until `DEVELOPER` is set). Footer links to it next to "Website by".
- 2026-12-15: Colour pass: warmer page background, lighter closing banner and day timeline, green "Open now" pill (marigold pill when closed). Less navy overall. Revert with `git revert` if not liked.
- 2026-12-16: Lighthouse on the colour pass (mobile, production build, second run): Home, Services, Doctors, Contact 100 / 100 / 100. Pitch page was 93 (no image preload); added the hero preload to `get-a-website/index.html`, now 98. Checked Home and Pitch at 390 px: no sideways overflow. Added the New clinic checklist.
- 2026-12-16: Added the Hindi/English switch: `src/i18n.tsx` (language store, `t`, `rich`), `src/hi.js` (dictionary), `src/locale.js` (days, status and error words for `logic.js`, with a `lang` argument that defaults to English), Devanagari font, Hindi line-height and letter-spacing rules. Tests: 23 pass (Hindi logic, every key has Hindi). Lighthouse (mobile, production build): English and Hindi Home 100 / 100 / 100, Hindi Contact 100 / 100 / 100.
- 2026-12-16: Stale dev server lock ("Found another Vite dev process ... PID 9704"): that process was a leftover from an earlier session and no longer listened on 5181. Stopped it by PID and started `npm run dev` again.
- 2026-12-16: WhatsApp messages now follow the chosen language (booking request with doctor and time in Hindi, general enquiry, ask about a doctor or service, pitch and developer messages). `appointmentMessage(clinic, fields, lang)` stays English by default; `enquiry` in `src/clinic.ts` is now a function. Tests: 24 pass. Replaces the earlier choice to keep the message in English.
- 2026-12-16: Lighthouse on the Hindi pages (mobile, production build, second run): Home, Services, Doctors, Contact 100 / 100 / 100 (LCP 1.3 to 1.4 s). The pitch page was 86 because it preloaded the 1600 px photo on phones, which slowed the main script (the English pitch page had dropped to 90 too). `PageHead` takes an optional `small` photo (`srcSet`), and the pitch page now preloads the 800 px photo on phones like Home: performance 98 English, 94 Hindi, FCP 0.9 s, LCP 1.1 s. Open: layout shift on the pitch page only (0.084 English, 0.153 Hindi) from its long heading re-wrapping when the web fonts load.
- 2026-12-16: Pitch page heading shift: `get-a-website/index.html` preloads the two main latin fonts (Vite rewrites the `/node_modules/@fontsource-variable/...` paths to the hashed build files). English pitch page: layout shift 0, performance 100. Hindi pitch page still shifts (0.152) because the Devanagari font (120 KB) arrives late; not preloaded, so English visitors do not download it. Font preloads on the other pages made slow Lighthouse runs more frequent (FCP 2.7 s instead of 0.9 s), so they were removed there. Lighthouse swings between two values on some runs; repeat three to five times before judging a change.

- Footer now says only "Photos from Pexels." (removed the demo / fictional clinic wording, 2026-12-18). `noindex` kept.
- Design polish: the line between booking steps reveals with a clip instead of scaling from zero.
- 2026-12-20: Added the 3D clinic model, the intro, the "Website by" line, the security policy and a pitch page
  line about the model. Fixed the header pushing Book appointment off screen at about 768 px (the full menu
  now starts at 1024 px). Tests: 25 pass. axe: no violations on the five pages.
- 2026-12-20: The bottom bar on phones clipped "Book" at 320 px. Call is now an icon there (WhatsApp too on the narrowest phones).

## Copyright header

Every source file starts with the copyright notice from LICENSE (`/*! ... */` in ts, tsx, js, mjs and css; an HTML comment in html). Put the same notice at the top of every new file and never remove it. Keep `LICENSE`, the README section and the package.json author and license fields.
- 2026-12-30: made for Uttar Pradesh rules. Sample address moved to Lucknow. New Registration and rates section on the Doctors page (linked from the footer): medical council number for each doctor, clinic registration number, a sample rate list (`RATES` in `src/registration.ts`) and what the clinic does not claim (no cure promise, no before-and-after pictures, no invented reviews, not a diagnosis). Numbers and rates are made up; replace them for a real clinic. Hindi added.

## Photos (2026-12-31)
The two doctor cards (Home and Doctors page) now use Pexels stock portraits (`public/photos/doctor-ira.webp`, `doctor-kabir.webp`) instead of drawn figures. They are stand-ins, not the clinic's staff, and are credited in `PHOTOS.md`. The footer already says "Photos from Pexels." Keep new photos to free licences.
