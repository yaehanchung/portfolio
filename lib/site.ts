export const asset = (path: string) =>
  /^(https?:|blob:)/.test(path)
    ? path
    : (process.env.NEXT_PUBLIC_BASE_PATH || "") + "/" + path.replace(/^\//, "");
// The last field is the label in the Works index. Keep old category URLs reachable.
export const filters = [
  ["", "All", "All", "ALL"],
  ["research", "UX Research", "UX Research", "UX Research"],
  ["gui", "GUI", "GUI", "GUI"],
  ["branding", "Branding", "Branding", "Branding"],
  ["motion", "Motion Design", "Motion", "Motion"],
  ["ai", "AI", "AI design", "AI Design"],
  ["arts", "Fine Arts", "Arts", "Arts"],
  ["ux", "UX", "UX design", null],
  ["graphic", "Graphic Design", "Graphic", null],
] as const;
export const worksPath = (slug = "") =>
  slug ? "/works/" + slug + "/" : "/works/";
