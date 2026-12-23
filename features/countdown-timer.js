/**
 * CampusConnect — Event Countdown Helper
 * Computes human-friendly remaining time until an event date.
 */
export function getCountdownParts(isoDate) {
  const target = new Date(`${isoDate}T09:30:00`).getTime();
  const diff = Math.max(0, target - Date.now());
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  return { days, hours, minutes, ended: diff === 0 };
}

export function formatCountdown(isoDate) {
  const { days, hours, minutes, ended } = getCountdownParts(isoDate);
  if (ended) return "Live / Completed";
  return `${days}d ${hours}h ${minutes}m left`;
}
