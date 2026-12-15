import { useState, type FormEvent } from "react";
import { MapPin, MessageCircle } from "lucide-react";
import { PageHead } from "../components/Blocks";
import DayLine from "../components/DayLine";
import { directions } from "../clinic";
import { appointmentMessage, groupHours, indiaDate, startDate, whatsappUrl } from "../logic.js";
import { useNow } from "../motion";
import { CLINIC, SERVICE_PHOTOS } from "../site";

function Appointment() {
  const today = indiaDate();
  const asked = new URLSearchParams(location.search);
  const [form, setForm] = useState({
    patient: "",
    doctor: CLINIC.doctors.find((d) => d.name === asked.get("doctor"))?.name ?? "Any available doctor",
    date: startDate(asked.get("date"), today),
    note: (asked.get("note") ?? "").slice(0, 300),
  });
  const field = (name: keyof typeof form) => ({
    name,
    value: form[name],
    onChange: (e: { target: { value: string } }) => setForm({ ...form, [name]: e.target.value }),
  });
  const message = appointmentMessage(CLINIC.name, form);
  const preview = appointmentMessage(CLINIC.name, { ...form, patient: form.patient.trim() ? form.patient : "your name" });

  function send(e: FormEvent) {
    e.preventDefault();
    window.open(whatsappUrl(CLINIC.phone, message), "_blank", "noopener");
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
      <form data-reveal onSubmit={send} className="grid gap-4 rounded-[2rem] border border-line bg-white p-6 sm:p-10">
        <h2 className="font-display text-3xl font-bold">Book an appointment</h2>
        <label className="label">Patient name
          <input className="field" required maxLength={60} pattern=".*\S.*" autoComplete="name" {...field("patient")} />
        </label>
        <label className="label">Doctor
          <select className="field" {...field("doctor")}>
            <option>Any available doctor</option>
            {CLINIC.doctors.map((d) => <option key={d.name}>{d.name}</option>)}
          </select>
        </label>
        <label className="label">Preferred date
          <input className="field" type="date" required min={today} {...field("date")} />
        </label>
        <label className="label">Problem (optional)
          <textarea className="field min-h-24 py-2" maxLength={300} {...field("note")} />
        </label>
        <button className="btn btn-primary btn-lg" type="submit"><MessageCircle size={20} aria-hidden />Send on WhatsApp</button>
        <p className="text-sm text-muted">Opens WhatsApp with your details filled in. This website stores nothing.</p>
      </form>

      <div data-reveal className="rounded-[2rem] bg-[#e4eefd] p-6 sm:p-8 lg:sticky lg:top-24 lg:self-start">
        <h2 className="font-display text-2xl font-bold">Your message</h2>
        <p className="mb-6 text-muted">This is what {CLINIC.name} will receive on WhatsApp.</p>
        <p key={form.doctor} className="bubble ml-auto max-w-full rounded-2xl rounded-br-sm bg-[#d8f5c8] p-4 break-words whitespace-pre-wrap shadow">{preview}</p>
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
          <iframe title="Map of the clinic area" loading="lazy" className="mt-4 h-80 w-full rounded-[2rem] border border-line"
            src={`https://www.google.com/maps?q=${encodeURIComponent(CLINIC.mapQuery)}&output=embed`} />
          <a className="btn mt-4" href={directions} target="_blank" rel="noreferrer"><MapPin size={18} aria-hidden />Open in Google Maps</a>
          <p className="mt-4 rounded-2xl bg-sun-soft p-4">
            In an emergency, go to the nearest hospital or call <a className="font-bold underline" href="tel:112">112</a>. Do not wait for a reply on WhatsApp.
          </p>
        </div>
      </section>
    </>
  );
}
