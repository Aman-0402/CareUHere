import { useState, type FormEvent } from "react";
import { CircleAlert, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageHead } from "../components/Blocks";
import DayLine from "../components/DayLine";
import Faq from "../components/Faq";
import { directions } from "../clinic";
import { appointmentMessage, groupHours, indiaDate, startDate, validateAppointment, whatsappUrl } from "../logic.js";
import { useNow } from "../motion";
import { CLINIC, SERVICE_PHOTOS } from "../site";

type Name = "patient" | "doctor" | "date" | "note";
const ORDER: Name[] = ["patient", "doctor", "date", "note"];
const NOTE_LIMIT = 300;

function FieldError({ name, text }: { name: Name; text?: string }) {
  if (!text) return null;
  return (
    <span id={`e-${name}`} className="flex items-center gap-1.5 font-semibold text-closed">
      <CircleAlert size={16} className="shrink-0" aria-hidden />{text}
    </span>
  );
}

function Appointment() {
  const now = useNow();
  const today = indiaDate();
  const lastDay = new Date(Date.parse(today) + 60 * 86_400_000).toISOString().slice(0, 10);
  const asked = new URLSearchParams(location.search);
  const [form, setForm] = useState({
    patient: "",
    doctor: CLINIC.doctors.find((d) => d.name === asked.get("doctor"))?.name ?? "Any available doctor",
    date: startDate(asked.get("date"), today),
    note: (asked.get("note") ?? "").slice(0, NOTE_LIMIT),
  });
  const [touched, setTouched] = useState<Partial<Record<Name, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [sent, setSent] = useState(false);

  const errors = validateAppointment(form, { today, now, hours: CLINIC.hours, doctors: CLINIC.doctors.map((d) => d.name) });
  const shown = (name: Name) => (touched[name] || submitted ? errors[name] : undefined);
  const field = (name: Name) => ({
    id: `f-${name}`,
    name,
    value: form[name],
    onChange: (e: { target: { value: string } }) => { setForm({ ...form, [name]: e.target.value }); setSent(false); },
    onBlur: () => setTouched((t) => ({ ...t, [name]: true })),
    "aria-invalid": shown(name) ? true : undefined,
    "aria-describedby": shown(name) ? `e-${name}` : undefined,
  });

  const message = appointmentMessage(CLINIC.name, form);
  const preview = appointmentMessage(CLINIC.name, { ...form, patient: form.patient.trim() ? form.patient : "your name" });
  const link = whatsappUrl(CLINIC.phone, message);

  function send(e: FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    const first = ORDER.find((name) => errors[name]);
    if (first) {
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    window.open(link, "_blank", "noopener");
    setSent(true);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
      <form data-reveal noValidate onSubmit={send} className="grid gap-4 rounded-[2rem] border border-line bg-white p-6 sm:p-10">
        <h2 className="font-display text-3xl font-bold">Book an appointment</h2>

        <label className="label">Patient name
          <input className="field" autoComplete="name" {...field("patient")} />
          <FieldError name="patient" text={shown("patient")} />
        </label>

        <label className="label">Doctor
          <select className="field" {...field("doctor")}>
            <option>Any available doctor</option>
            {CLINIC.doctors.map((d) => <option key={d.name}>{d.name}</option>)}
          </select>
          <FieldError name="doctor" text={shown("doctor")} />
        </label>

        <label className="label">Preferred date
          <input className="field" type="date" min={today} max={lastDay} {...field("date")} />
          <FieldError name="date" text={shown("date")} />
        </label>

        <label className="label">Problem (optional)
          <textarea className="field min-h-24 py-2" {...field("note")} aria-describedby={shown("note") ? "e-note" : "count-note"} />
          {shown("note")
            ? <FieldError name="note" text={shown("note")} />
            : <span id="count-note" className="text-right text-xs font-normal text-muted">{form.note.length}/{NOTE_LIMIT}</span>}
        </label>

        <button className="btn btn-primary btn-lg" type="submit"><MessageCircle size={20} aria-hidden />Send on WhatsApp</button>
        <p role="status" className="min-h-6 text-sm font-semibold text-open">
          {sent && <>WhatsApp is opening in a new tab. Nothing opened? <a className="underline" href={link} target="_blank" rel="noreferrer">Open WhatsApp</a>.</>}
        </p>
        <p className="text-sm text-muted">Opens WhatsApp with your details filled in. This website stores nothing.</p>
      </form>

      <div data-reveal className="rounded-[2rem] bg-[#e4eefd] p-6 sm:p-8 lg:sticky lg:top-24 lg:self-start">
        <h2 className="font-display text-2xl font-bold">Your message</h2>
        <p className="mb-6 text-muted">This is what {CLINIC.name} will receive on WhatsApp.</p>
        <p key={form.doctor} className="bubble ml-auto max-w-full rounded-2xl rounded-br-sm bg-[#d8f5c8] p-4 [overflow-wrap:anywhere] whitespace-pre-wrap shadow">{preview}</p>
      </div>
    </div>
  );
}

/** The map loads from Google only when asked, so a visit to this page tells Google nothing. */
function MapEmbed() {
  const [on, setOn] = useState(false);
  if (on) {
    return (
      <iframe title="Map of the clinic area" className="mt-4 h-80 w-full rounded-[2rem] border border-line"
        src={`https://www.google.com/maps?q=${encodeURIComponent(CLINIC.mapQuery)}&output=embed`} />
    );
  }
  return (
    <div className="mt-4 grid h-80 place-items-center rounded-[2rem] border border-line bg-[#e4eefd] p-6 text-center">
      <div className="grid justify-items-center gap-4">
        <MapPin size={36} className="text-accent" aria-hidden />
        <button type="button" className="btn btn-primary btn-lg" onClick={() => setOn(true)}>Show map</button>
        <p className="max-w-[34ch] text-sm text-muted">The map is loaded by Google, so it can see your visit. It loads only when you ask.</p>
      </div>
    </div>
  );
}

export default function Contact() {
  const now = useNow();

  return (
    <>
      <PageHead title="Visit or book" text="Send a request, check today's hours and find your way here." photo={SERVICE_PHOTOS["Home visit"]} focus="55% 30%" />
      <section id="book" className="wrap scroll-mt-24 py-14"><Appointment /></section>
      <section className="wrap grid gap-6 py-14 lg:grid-cols-2">
        <div data-reveal>
          <h2 className="title">Timings</h2>
          <table className="mt-6 w-full text-left text-lg">
            <tbody>
              {groupHours(CLINIC.hours).map(({ days, label, text }) => (
                <tr key={label} className={`border-b border-line ${days.includes(now.day) ? "bg-sun-soft font-bold" : ""}`}>
                  <th scope="row" className="p-3 font-[inherit]">{label}</th>
                  <td className="p-3">{text}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-8"><DayLine /></div>
        </div>
        <div data-reveal>
          <h2 className="title">Find us</h2>
          <p className="mt-6 text-lg text-muted">{CLINIC.address}</p>
          {CLINIC.phone && (
            <a className="btn btn-lg mt-4" href={`tel:+91${CLINIC.phone}`}><Phone size={20} aria-hidden />Call {CLINIC.phone.slice(0, 5)} {CLINIC.phone.slice(5)}</a>
          )}
          <MapEmbed />
          <a className="btn mt-4" href={directions} target="_blank" rel="noreferrer"><MapPin size={18} aria-hidden />Open in Google Maps</a>
          <p className="mt-4 rounded-2xl bg-sun-soft p-4">
            In an emergency, go to the nearest hospital or call <a className="font-bold underline" href="tel:112">112</a>. Do not wait for a reply on WhatsApp.
          </p>
        </div>
      </section>
      <Faq />
    </>
  );
}
