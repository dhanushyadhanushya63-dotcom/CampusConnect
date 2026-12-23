import assert from "node:assert/strict";
import test from "node:test";
import { buildEventICS } from "../features/calendar-export.js";

test("buildEventICS outputs valid calendar fields", () => {
  const ics = buildEventICS({
    id: "evt-101",
    title: "AI Hackathon",
    date: "2027-01-18",
    venue: "Main Auditorium",
    description: "24-hour coding event"
  });
  assert.match(ics, /BEGIN:VCALENDAR/);
  assert.match(ics, /SUMMARY:AI Hackathon/);
  assert.match(ics, /LOCATION:Main Auditorium/);
  assert.match(ics, /END:VCALENDAR/);
});
