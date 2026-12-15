import assert from "node:assert/strict";
import { test } from "node:test";
import { appointmentMessage, dayPercent, groupHours, indiaDate, indiaNow, openStatus, startDate, whatsappUrl } from "../src/logic.js";

const hours = { 1: [["09:00", "13:00"], ["17:00", "20:30"]], 3: [["09:00", "13:00"]] };

test("indiaNow converts from UTC", () => {
  // 2026-12-13 is a Sunday; 20:00 UTC is Monday 01:30 in India.
  assert.deepEqual(indiaNow(new Date("2026-12-13T20:00:00Z")), { day: 1, time: "01:30" });
});

test("openStatus covers open, between sessions and next open day", () => {
  assert.equal(openStatus(hours, { day: 1, time: "09:00" }).text, "Open now, until 1:00 pm");
  assert.equal(openStatus(hours, { day: 1, time: "13:00" }).text, "Closed now, opens 5:00 pm");
  assert.equal(openStatus(hours, { day: 1, time: "21:00" }).text, "Closed now, opens Wednesday 9:00 am");
  assert.equal(openStatus(hours, { day: 0, time: "10:00" }).text, "Closed now, opens tomorrow 9:00 am");
});

test("appointment message and WhatsApp link", () => {
  const text = appointmentMessage("CareUHere", { patient: " Ravi ", doctor: "Any doctor", date: "2026-12-20", note: "" });
  assert.equal(text, "Appointment request for CareUHere\nPatient: Ravi\nDoctor: Any doctor\nPreferred date: 20-12-2026");
  assert.equal(whatsappUrl("", "a b"), "https://wa.me/?text=a%20b");
  assert.equal(whatsappUrl("9000012345", "x"), "https://wa.me/919000012345?text=x");
});

test("dayPercent places a time on the day bar and stays inside it", () => {
  assert.equal(dayPercent("14:00", "08:00", "20:00"), 50);
  assert.equal(dayPercent("06:00", "08:00", "20:00"), 0);
  assert.equal(dayPercent("23:00", "08:00", "20:00"), 100);
});

test("indiaDate is the calendar date in India", () => {
  assert.equal(indiaDate(new Date("2026-12-13T20:00:00Z")), "2026-12-14");
});

test("startDate keeps a real date from today on, else today", () => {
  assert.equal(startDate("2026-12-20", "2026-12-15"), "2026-12-20");
  assert.equal(startDate("2026-12-01", "2026-12-15"), "2026-12-15");
  assert.equal(startDate("2027-02-30", "2026-12-15"), "2026-12-15");
  assert.equal(startDate("soon", "2026-12-15"), "2026-12-15");
  assert.equal(startDate(null, "2026-12-15"), "2026-12-15");
});

test("groupHours joins days that share the same timings", () => {
  const week = { 0: [["10:00", "13:00"]], 1: [["09:00", "13:00"]], 2: [["09:00", "13:00"]], 3: [["09:00", "13:00"]], 4: [["09:00", "13:00"]], 6: [["09:00", "13:00"]] };
  assert.deepEqual(groupHours(week), [
    { days: [1, 2, 3, 4], label: "Monday to Thursday", text: "9:00 am to 1:00 pm" },
    { days: [5], label: "Friday", text: "Closed" },
    { days: [6], label: "Saturday", text: "9:00 am to 1:00 pm" },
    { days: [0], label: "Sunday", text: "10:00 am to 1:00 pm" },
  ]);
  assert.equal(groupHours({ 1: [["09:00", "10:00"]], 2: [["09:00", "10:00"]] })[0].label, "Monday and Tuesday");
});
