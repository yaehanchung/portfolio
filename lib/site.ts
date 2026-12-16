export const asset = (path: string) =>
  /^(https?:|blob:)/.test(path)
    ? path
    : (process.env.NEXT_PUBLIC_BASE_PATH || "") + "/" + path.replace(/^\//, "");
export const filters = [
  ["", "All", "All"],
  ["ux", "UX", "UX design"],
  ["ai", "AI", "AI design"],
  ["motion", "Motion Design", "Motion"],
  ["graphic", "Graphic Design", "Graphic"],
  ["arts", "Fine Arts", "Arts"],
] as const;
export const worksPath = (slug = "") =>
  slug ? "/works/" + slug + "/" : "/works/";
