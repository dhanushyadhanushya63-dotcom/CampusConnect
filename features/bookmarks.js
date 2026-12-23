/**
 * CampusConnect — Event Bookmarks Manager
 * Persists student favorite events in localStorage.
 */
const KEY = "campusconnect_bookmarks_v1";

export function getBookmarks() {
  try {
    const data = JSON.parse(localStorage.getItem(KEY) || "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export function isBookmarked(eventId) {
  return getBookmarks().includes(eventId);
}

export function toggleBookmark(eventId) {
  const list = new Set(getBookmarks());
  if (list.has(eventId)) list.delete(eventId);
  else list.add(eventId);
  const updated = [...list];
  localStorage.setItem(KEY, JSON.stringify(updated));
  return updated.includes(eventId);
}
