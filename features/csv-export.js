/**
 * CampusConnect — Reusable CSV Exporter
 * Safely quotes cells for Excel and Google Sheets compatibility.
 */
function escapeCell(value) {
  const s = String(value ?? "");
  return `"${s.replaceAll('"', '""')}"`;
}

export function toCSV(headers, rows) {
  const head = headers.map(escapeCell).join(",");
  const body = rows.map((row) => row.map(escapeCell).join(","));
  return [head, ...body].join("\r\n");
}

export function downloadCSV(filename, headers, rows) {
  const blob = new Blob([toCSV(headers, rows)], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename.endsWith(".csv") ? filename : `${filename}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}
