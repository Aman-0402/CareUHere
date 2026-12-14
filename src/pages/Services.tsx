import { CLINIC } from "../site";

export default function Services() {
  return (
    <>
        <section id="services" className="py-12">
          <div className="wrap">
            <h1 className="title">What we treat</h1>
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

    </>
  );
}
