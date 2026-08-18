export function slugify(input) {
  return input
    .toLowerCase()
    .split(/[\s_]+/)
    .map((word) => word.replace(/[^a-z0-9]/g, ""))
    .filter((word) => word.length > 0)
    .join("-");
}
