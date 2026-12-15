export const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/** "17:00" -> "5:00 pm" */
export function time12(value) {
  const [h, m] = value.split(":").map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "am" : "pm"}`;
}

/** Day number and "HH:MM" in India, whatever the visitor's clock zone is. */
export function indiaNow(date = new Date()) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata", weekday: "long", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
    }).formatToParts(date).map((p) => [p.type, p.value]),
  );
  return { day: DAYS.indexOf(parts.weekday), time: `${parts.hour}:${parts.minute}` };
}

export function openStatus(hours, { day, time }) {
  const today = hours[day] ?? [];
  const current = today.find(([from, to]) => time >= from && time < to);
  if (current) return { open: true, text: `Open now, until ${time12(current[1])}` };
  const later = today.find(([from]) => time < from);
  if (later) return { open: false, text: `Closed now, opens ${time12(later[0])}` };
  for (let i = 1; i <= 7; i++) {
    const next = (day + i) % 7;
    if (hours[next]?.length) {
      return { open: false, text: `Closed now, opens ${i === 1 ? "tomorrow" : DAYS[next]} ${time12(hours[next][0][0])}` };
    }
  }
  return { open: false, text: "Closed" };
}

export const whatsappUrl = (phone, text) =>
  `https://wa.me/${phone ? `91${phone}` : ""}?text=${encodeURIComponent(text)}`;

/** Hidden control characters out, runs of spaces made single. */
const clean = (text) => text.replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, "").replace(/[ \t]+/g, " ").trim();

export function appointmentMessage(clinic, { patient, doctor, date, note, time }) {
  return [
    `Appointment request for ${clinic}`,
    `Patient: ${clean(patient)}`,
    `Doctor: ${doctor}`,
    `Preferred date: ${date.split("-").reverse().join("-")}`,
    time && `Preferred time: ${time}`,
    clean(note) && `Problem: ${clean(note)}`,
  ].filter(Boolean).join("\n");
}

/** Where "HH:MM" falls between two times, as 0 to 100. */
export function dayPercent(time, start, end) {
  const mins = (value) => value.split(":").reduce((h, m) => h * 60 + Number(m), 0);
  return Math.min(100, Math.max(0, ((mins(time) - mins(start)) / (mins(end) - mins(start))) * 100));
}

/** Today's date in India as "YYYY-MM-DD". */
export const indiaDate = (date = new Date()) => date.toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });

/** A date asked for in the page address, if it is a real day from today on. */
export function startDate(asked, today) {
  const time = Date.parse(asked ?? "");
  const real = !Number.isNaN(time) && new Date(time).toISOString().slice(0, 10) === asked;
  return real && asked >= today ? asked : today;
}

/** Opening times for the whole week, Monday first, with days that share the same times joined. */
export function groupHours(hours) {
  const text = (day) => hours[day]?.map(([from, to]) => `${time12(from)} to ${time12(to)}`).join(", ") || "Closed";
  const groups = [];
  for (const day of [1, 2, 3, 4, 5, 6, 0]) {
    const last = groups[groups.length - 1];
    if (last && last.text === text(day)) last.days.push(day);
    else groups.push({ days: [day], text: text(day) });
  }
  return groups.map(({ days, text }) => {
    const [first, last] = [days[0], days[days.length - 1]];
    const label = days.length === 1 ? DAYS[first] : days.length === 2 ? `${DAYS[first]} and ${DAYS[last]}` : `${DAYS[first]} to ${DAYS[last]}`;
    return { days, label, text };
  });
}

const addDays = (date, days) => new Date(Date.parse(date) + days * 86_400_000).toISOString().slice(0, 10);

/**
 * Problems with an appointment request, by field. Empty when it is fine.
 * @returns {Record<string, string>}
 */
export function validateAppointment({ patient, doctor, date, note, session = "any" }, { today, now, hours, doctors }) {
  const errors = {};

  const name = patient.trim();
  if (!name) errors.patient = "Enter the patient's name.";
  else if (name.length < 2) errors.patient = "The name is too short.";
  else if (name.length > 60) errors.patient = "Keep the name to 60 letters or fewer.";
  else if (!/^\p{L}[\p{L}\p{M}\s.'-]*$/u.test(name)) errors.patient = "Use letters only. Spaces, dots, apostrophes and hyphens are fine.";

  if (doctor !== "Any available doctor" && !doctors.includes(doctor)) errors.doctor = "Choose a doctor from the list.";

  const real = !Number.isNaN(Date.parse(date)) && new Date(Date.parse(date)).toISOString().slice(0, 10) === date;
  if (!real) errors.date = "Choose a date.";
  else if (date < today) errors.date = "Choose today or a later date.";
  else if (date > addDays(today, 60)) errors.date = "Bookings open up to 60 days ahead.";
  else {
    const day = new Date(Date.parse(date)).getUTCDay();
    const sessions = hours[day] ?? [];
    if (!sessions.length) errors.date = `The clinic is closed on ${DAYS[day]}s. Choose another day.`;
    else if (date === today && now.time >= sessions[sessions.length - 1][1]) errors.date = "The clinic is closed for today. Choose another day.";
  }

  if (!["any", "morning", "evening"].includes(session)) errors.session = "Choose a time from the list.";
  else if (session !== "any" && !errors.date) {
    const day = new Date(Date.parse(date)).getUTCDay();
    const chosen = sessionsFor(hours, day).find((x) => x.id === session);
    if (!chosen) errors.session = `The clinic has no ${session} session on ${DAYS[day]}s. Choose another time or day.`;
    else if (date === today && now.time >= chosen.to) errors.session = `The ${session} session has ended for today. Choose another time.`;
  }

  if (note.length > 300) errors.note = "Keep it to 300 characters or fewer.";
  return errors;
}

/** The morning and evening sessions of one weekday, named for the booking form. */
export function sessionsFor(hours, day) {
  return (hours[day] ?? []).map(([from, to]) => {
    const id = from < "12:00" ? "morning" : "evening";
    return { id, from, to, label: `${id === "morning" ? "Morning" : "Evening"} (${time12(from)} to ${time12(to)})` };
  });
}

/** One vCard 3.0 text for the clinic, ready to save as a .vcf file. */
export function clinicVCard({ name, phone, address, tagline }) {
  const esc = (t) => String(t).replace(/\\/g, "\\\\").replace(/\r?\n/g, "\\n").replace(/([,;])/g, "\\$1");
  const lines = ["BEGIN:VCARD", "VERSION:3.0", `FN:${esc(name)}`, `N:${esc(name)};;;;`, `ORG:${esc(name)}`];
  if (tagline) lines.push(`TITLE:${esc(tagline)}`);
  if (phone) lines.push(`TEL;TYPE=WORK,VOICE:+91${phone}`);
  lines.push(`ADR;TYPE=WORK:;;${esc(address)};;;;`, "END:VCARD");
  return lines.join("\r\n") + "\r\n";
}
