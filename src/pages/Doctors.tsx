import { CallToAction, PageHead } from "../components/Blocks";
import DayLine from "../components/DayLine";
import DoctorCards from "../components/Doctors";

export default function Doctors() {
  return (
    <>
      <PageHead title="Our doctors" text="Choose who you would like to see, then send your request on WhatsApp." />
      <section className="wrap py-14" aria-label="Doctor profiles"><DoctorCards /></section>
      <section className="wrap py-6" aria-label="Today's hours"><DayLine /></section>
      <CallToAction />
    </>
  );
}
