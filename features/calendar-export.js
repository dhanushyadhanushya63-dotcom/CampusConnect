/**
 * CampusConnect — Calendar (.ics) Export Utility
 * Generates downloadable calendar invites for any college event.
 */
export function buildEventICS(evt) {
  const datePart = String(evt.date || "2027-01-18").replaceAll("-", "");
  const uid = `${evt.id || "event"}@campusconnect.edu`;
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//CampusConnect//College Events//EN",
    "BEGIN:VEVENT",
    `UID:${uid}`,
    `DTSTART:${datePart}T093000`,
    `DTEND:${datePart}T123000`,
    `SUMMARY:${evt.title}`,
    `LOCATION:${evt.venue || "Campus"}`,
    `DESCRIPTION:${(evt.description || "").replace(/\n/g, " ")}`,
    "END:VEVENT",
    "END:VCALENDAR"
  ].join("\r\n");
}

export function downloadEventICS(evt) {
  const blob = new Blob([buildEventICS(evt)], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${evt.id || "campus-event"}.ics`;
  a.click();
  URL.revokeObjectURL(url);
}
