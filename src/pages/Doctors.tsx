import { CLINIC } from "../site";

export default function Doctors() {
  return (
    <>
        <section id="doctors" className="wrap py-12">
          <h1 className="title">Our doctors</h1>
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

    </>
  );
}
