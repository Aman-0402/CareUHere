import { CLINIC, PHOTO_FOCUS, SERVICE_PHOTOS } from "../site";

export default function Services() {
  return (
    <>
        <section id="services" className="py-12">
          <div className="wrap">
            <h1 className="title">What we treat</h1>
            <ul className="mt-6 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
              {CLINIC.services.map(([title, text]) => (
                <li key={title} className="border-t border-line py-4">
                  {SERVICE_PHOTOS[title] && (
                    <img src={SERVICE_PHOTOS[title]} alt="" style={{ objectPosition: PHOTO_FOCUS[title] }} loading="lazy" className="mb-3 aspect-[4/3] w-full rounded-2xl object-cover"
                      onError={(e) => e.currentTarget.remove()} />
                  )}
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
