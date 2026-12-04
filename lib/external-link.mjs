export function webLink(value) {
  if (typeof value !== "string") return null;
  const text = value.trim();
  if (!/^https:\/\/[^/\s]+/i.test(text)) return null;
  try {
    const url = new URL(text);
    return url.protocol === "https:" && url.hostname && !url.username && !url.password ? text : null;
  } catch {
    return null;
  }
}

export async function openWebLink(value, openURL) {
  const url = webLink(value);
  if (!url) return false;
  try {
    await openURL(url);
    return true;
  } catch {
    return false;
  }
}
