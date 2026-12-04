// Show dates are calendar days, not UTC timestamps.
export function localDayKey(now = new Date()) {
  return [now.getFullYear(), String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0")].join("-");
}

export function millisecondsUntilNextDay(now = new Date()) {
  const next = new Date(now);
  next.setHours(24, 0, 0, 0);
  return next.getTime() - now.getTime();
}

function isDateKey(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const instant = new Date(value + "T00:00:00Z");
  return Number.isFinite(instant.getTime()) && instant.toISOString().slice(0, 10) === value;
}

export function selectShows(shows, today) {
  const dated = [];
  const undated = [];
  for (const show of shows) {
    if (show.eventDate == null || show.eventDate === "") undated.push(show);
    else if (isDateKey(show.eventDate) && show.eventDate >= today) dated.push(show);
  }
  dated.sort((a, b) => a.eventDate.localeCompare(b.eventDate));
  return { visibleShows: [...dated, ...undated], nextShow: dated[0] ?? null };
}
