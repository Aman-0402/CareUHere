import { useState, type FormEvent } from "react";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { DAYS, appointmentMessage, indiaNow, openStatus, time12, whatsappUrl } from "./logic.js";
import { CLINIC, DEVELOPER } from "./site";

const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CLINIC.mapQuery)}`;
const enquiry = whatsappUrl(CLINIC.phone, `Hello ${CLINIC.name}, I want to ask about an appointment.`);
const sessions = (day: number) =>
  CLINIC.hours[day]?.map(([from, to]) => `${time12(from)} to ${time12(to)}`).join(", ") || "Closed";

function Appointment() {
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });

  function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const text = appointmentMessage(CLINIC.name, data as { patient: string; doctor: string; date: string; note: string });
    window.open(whatsappUrl(CLINIC.phone, text), "_blank", "noopener");
  }

  return (
    <form onSubmit={send} className="grid gap-4 rounded-2xl border border-line bg-white p-5 sm:p-6">
      <h2 className="text-xl font-bold">Book an appointment</h2>
      <label className="label">Patient name
        <input className="field" name="patient" required maxLength={60} pattern=".*\S.*" autoComplete="name" />
      </label>
      <label className="label">Doctor
        <select className="field" name="doctor">
          <option>Any available doctor</option>
          {CLINIC.doctors.map((d) => <option key={d.name}>{d.name}</option>)}
        </select>
      </label>
      <label className="label">Preferred date
        <input className="field" type="date" name="date" required min={today} defaultValue={today} />
      </label>
      <label className="label">Problem (optional)
        <textarea className="field min-h-20 py-2" name="note" maxLength={300} />
      </label>
      <button className="btn btn-primary" type="submit"><MessageCircle size={18} aria-hidden />Send on WhatsApp</button>
      <p className="text-sm text-muted">Opens WhatsApp with your details filled in. This website stores nothing.</p>
    </form>
  );
}

export default function App() {
  const now = indiaNow();
  const status = openStatus(CLINIC.hours, now);

  return (
    <>
      <p className="bg-ink px-4 py-2 text-center text-sm text-white">
        Sample website. Names, doctors and address are placeholders.
      </p>

      <header className="wrap flex items-center justify-between gap-3 py-4">
        <a href="#top" className="text-xl font-extrabold tracking-tight">{CLINIC.name}</a>
        <nav className="hidden gap-6 font-medium md:flex">
          <a href="#services">Services</a><a href="#doctors">Doctors</a><a href="#visit">Timings</a>
        </nav>
        <a className="btn btn-primary" href="#book">Book visit</a>
      </header>

      <main id="top">
        <section className="wrap grid items-start gap-8 py-6 md:grid-cols-2 md:py-14">
          <div>
            <p className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold ${status.open ? "bg-open/12 text-open" : "bg-closed/12 text-closed"}`}>
              <span className="size-2 rounded-full bg-current" aria-hidden />{status.text}
            </p>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight text-balance md:text-5xl">
              See a doctor near you, without the long wait
            </h1>
            <p className="mt-4 max-w-prose text-lg text-muted">
              {CLINIC.tagline}. Choose your doctor and date, send one message, and the clinic confirms your time.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a className="btn btn-primary" href={enquiry} target="_blank" rel="noreferrer"><MessageCircle size={18} aria-hidden />WhatsApp us</a>
              <a className="btn" href={directions} target="_blank" rel="noreferrer"><MapPin size={18} aria-hidden />Get directions</a>
            </div>
            <dl className="mt-8 border-t border-line pt-4">
              <dt className="font-semibold">Today, {DAYS[now.day]}</dt>
              <dd className="text-muted">{sessions(now.day)}</dd>
            </dl>
          </div>
          <div id="book" className="scroll-mt-4"><Appointment /></div>
        </section>

        <section id="services" className="border-y border-line bg-white py-12">
          <div className="wrap">
            <h2 className="text-3xl font-bold tracking-tight">What we treat</h2>
            <ul className="mt-6 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
              {CLINIC.services.map(([title, text]) => (
                <li key={title} className="border-t border-line py-4">
                  <h3 className="font-semibold">{title}</h3>
                  <p className="text-muted">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="doctors" className="wrap py-12">
          <h2 className="text-3xl font-bold tracking-tight">Our doctors</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {CLINIC.doctors.map((d) => (
              <li key={d.name} className="flex gap-4 rounded-2xl bg-accent/8 p-5">
                <span className="grid size-16 shrink-0 place-items-center rounded-full bg-accent text-2xl font-bold text-white" aria-hidden>
                  {d.role[0]}
                </span>
                <div>
                  <h3 className="text-lg font-bold">{d.name}</h3>
                  <p className="font-medium text-accent">{d.role}</p>
                  <p className="text-muted">{d.note}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="visit" className="wrap grid gap-8 pb-14 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Timings</h2>
            <table className="mt-4 w-full text-left">
              <tbody>
                {[1, 2, 3, 4, 5, 6, 0].map((day) => (
                  <tr key={day} className={`border-b border-line ${day === now.day ? "font-bold" : ""}`}>
                    <th scope="row" className="py-2 pr-4 font-[inherit]">{DAYS[day]}</th>
                    <td className="py-2">{sessions(day)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Find us</h2>
            <p className="mt-4 text-muted">{CLINIC.address}</p>
            <a className="btn mt-4" href={directions} target="_blank" rel="noreferrer"><MapPin size={18} aria-hidden />Open in Google Maps</a>
            <p className="mt-6 rounded-2xl border border-line p-4 text-sm text-muted">
              In an emergency, go to the nearest hospital or call 112. Do not wait for a reply on WhatsApp.
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-line bg-white pb-24 pt-6 md:pb-6">
        <div className="wrap flex flex-wrap justify-between gap-3 text-sm text-muted">
          <p>{CLINIC.name}, {CLINIC.tagline}</p>
          <p>
            Website by {DEVELOPER.phone
              ? <a className="font-semibold text-accent underline" href={whatsappUrl(DEVELOPER.phone, `I want a website like ${CLINIC.name}.`)} target="_blank" rel="noreferrer">{DEVELOPER.name}</a>
              : <span className="font-semibold">{DEVELOPER.name}</span>}
          </p>
        </div>
      </footer>

      <nav aria-label="Quick actions" className="fixed inset-x-0 bottom-0 flex gap-2 border-t border-line bg-white p-3 md:hidden">
        {CLINIC.phone && <a className="btn flex-1" href={`tel:+91${CLINIC.phone}`}><Phone size={18} aria-hidden />Call</a>}
        <a className="btn flex-1" href={enquiry} target="_blank" rel="noreferrer"><MessageCircle size={18} aria-hidden />WhatsApp</a>
        <a className="btn btn-primary flex-1" href="#book">Book</a>
      </nav>
    </>
  );
}
