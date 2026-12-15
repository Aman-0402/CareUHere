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

export function appointmentMessage(clinic, { patient, doctor, date, note }) {
  return [
    `Appointment request for ${clinic}`,
    `Patient: ${patient.trim()}`,
    `Doctor: ${doctor}`,
    `Preferred date: ${date.split("-").reverse().join("-")}`,
    note.trim() && `Problem: ${note.trim()}`,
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
