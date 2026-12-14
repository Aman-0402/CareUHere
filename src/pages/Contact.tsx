import { type FormEvent } from "react";
import { MapPin, MessageCircle } from "lucide-react";
import { DAYS, appointmentMessage, indiaNow, whatsappUrl } from "../logic.js";
import { CLINIC } from "../site";
import { directions, sessions } from "../clinic";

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


export default function Contact() {
  const now = indiaNow();

  return (
    <>
      <section id="book" className="wrap max-w-2xl scroll-mt-24 py-10">
        <h1 className="title mb-6">Visit or book</h1>
        <Appointment />
      </section>
        <section id="visit" className="wrap grid gap-8 pb-14 md:grid-cols-2">
          <div>
            <h2 className="title">Timings</h2>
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
    </>
  );
}
