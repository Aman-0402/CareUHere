import { Languages, MessageCircle, Stethoscope, UsersRound } from "lucide-react";
import { t } from "../i18n";
import { CLINIC } from "../site";

/** Four things a patient wants to know before anything else. */
export default function Facts() {
  const items = [
    { icon: UsersRound, head: t("{n} doctors", { n: CLINIC.doctors.length }), text: CLINIC.doctors.map((d) => t(d.role)).join(" · ") },
    { icon: Stethoscope, head: t("{n} services under one roof", { n: CLINIC.services.length }), text: t("From check-ups and blood tests to ECG and home visits.") },
    { icon: Languages, head: t("English and Hindi"), text: t("Switch the language at the top of any page.") },
    { icon: MessageCircle, head: t("Booking on WhatsApp"), text: t("No account and no app. The clinic confirms your time.") },
  ];
  return (
    <section className="wrap py-8 sm:py-10" aria-label={t("At a glance")}>
      <ul data-reveal className="facts">
        {items.map(({ icon: Icon, head, text }) => (
          <li key={head}>
            <Icon size={24} aria-hidden />
            <b>{head}</b>
            <span>{text}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
