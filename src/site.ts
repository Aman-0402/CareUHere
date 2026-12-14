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

// Stock photos, linked from Pexels and Unsplash. They are not this clinic or its staff.
const pexels = (id: number, width: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}`;

// Big home picture. Empty shows a drawing.
export const HERO_PHOTO: string = pexels(39192382, 1600);

// Keyed by the service name above. A service without a photo shows as text only.
export const SERVICE_PHOTOS: Record<string, string> = {
  "General check-up": pexels(7579831, 800),
  "Diabetes and BP care": pexels(39192356, 800),
  "Child health": "https://images.unsplash.com/photo-1758691463080-30a990ef61bb?fm=jpg&q=60&w=800&auto=format&fit=crop",
  "Blood tests": pexels(6285358, 800),
};

// Where to centre a photo when a card crops it (CSS object-position).
export const PHOTO_FOCUS: Record<string, string> = { "Diabetes and BP care": "25% center" };

// "Website by" line. Fill in your own name and number.
export const DEVELOPER = { name: "Your web developer", phone: "" };
