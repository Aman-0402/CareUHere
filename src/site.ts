// Made-up details. Replace all of them with the real clinic's before it goes live for them.
export const CLINIC = {
  name: "CareUHere",
  tagline: "Family clinic in Bokaro Steel City",
  // 10-digit mobile without +91. Empty: WhatsApp asks which contact, Call is hidden.
  phone: "9852104967",
  address: "Main Road, Sector 4, Bokaro Steel City, Jharkhand 827004",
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
    { name: "Dr. Ira Sengar", role: "General physician", note: "Fever, sugar, blood pressure and family health." },
    { name: "Dr. Kabir Ahlawat", role: "Child specialist", note: "Vaccination, growth checks and childhood illness." },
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

// Stock photos from Pexels, saved in public/photos/. They are not this clinic or its staff.
const photo = (file: string) => `${import.meta.env.BASE_URL}photos/${file}.webp`;

// Big home picture, small and large. Empty shows a drawing.
export const HERO_PHOTO: string = photo("hero-1600");
export const HERO_PHOTO_SMALL: string = photo("hero-800");

// Keyed by the service name above.
export const SERVICE_PHOTOS: Record<string, string> = {
  "General check-up": photo("general-check-up"),
  "Diabetes and BP care": photo("diabetes-and-bp-care"),
  "Child health": photo("child-health"),
  "Blood tests": photo("blood-tests"),
  "ECG": photo("ecg"),
  "Home visit": photo("home-visit"),
};

// Where to centre a photo when a card crops it (CSS object-position).
export const PHOTO_FOCUS: Record<string, string> = { "Diabetes and BP care": "25% center" };

// "Website by" line in the footer. Hidden until a name is filled in.
export const DEVELOPER = { name: "", phone: "" };
