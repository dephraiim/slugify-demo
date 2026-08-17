export function slugify(input) {
  return input
    .toLowerCase()
    .split(/\s+/)
    // BUG: slice(0, -1) drops the last character of every word.
    .map((word) => word.replace(/[^a-z0-9]/g, "").slice(0, -1))
    .filter((word) => word.length > 0)
    .join("-");
}
