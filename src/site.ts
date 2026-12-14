// Everything to change before showing this demo to a clinic.
export const CLINIC = {
  name: "CareUHere",
  tagline: "Family clinic in Bokaro Steel City",
  // 10-digit mobile without +91. Empty: WhatsApp asks which contact, Call is hidden.
  phone: "",
  address: "Sector 4, Bokaro Steel City, Jharkhand (sample address)",
  mapQuery: "Sector 4, Bokaro Steel City",
  // 0 is Sunday. Times are India time, 24 hour.
  hours: {
    0: [["10:00", "13:00"]],
    1: [["09:00", "13:00"], ["17:00", "20:30"]],
    2: [["09:00", "13:00"], ["17:00", "20:30"]],
    3: [["09:00", "13:00"], ["17:00", "20:30"]],
    4: [["09:00", "13:00"], ["17:00", "20:30"]],
    5: [["09:00", "13:00"], ["17:00", "20:30"]],
    6: [["09:00", "13:00"], ["17:00", "20:30"]],
  } as Record<number, [string, string][]>,
  doctors: [
    { name: "Dr. Your Name", role: "General physician", note: "Fever, sugar, blood pressure and family health." },
    { name: "Dr. Second Doctor", role: "Child specialist", note: "Vaccination, growth checks and childhood illness." },
  ],
  services: [
    ["General check-up", "Fever, cold, stomach and body pain."],
    ["Diabetes and BP care", "Regular monitoring and medicine review."],
    ["Child health", "Vaccination schedule and growth records."],
    ["Blood tests", "Sample collection at the clinic."],
    ["ECG", "Done during consultation hours."],
    ["Home visit", "For elderly patients, on request."],
  ],
};

// Big home picture: put a file in public/ and write its name here. Empty shows a drawing.
export const HERO_PHOTO: string = "";

// "Website by" line. Fill in your own name and number.
export const DEVELOPER = { name: "Your web developer", phone: "" };
