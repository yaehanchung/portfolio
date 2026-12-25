import entries from "@/content/works.json";
import data from "@/content/projects.json";
import { filters } from "./site";
export type Media = {
  type: "image" | "video" | "pdf";
  src: string;
  alt?: string;
  poster?: string;
  title?: string;
};
export type Project = Omit<(typeof data)[number], "media"> & {
  media: Media[];
  thumbnail?: string;
};
export const projects: Project[] = data.map((p) => ({
  ...p,
  media: p.media.map((m) => {
    if (m.type !== "image" && m.type !== "video" && m.type !== "pdf")
      throw Error("Invalid media: " + m.type);
    return { ...m, type: m.type };
  }),
}));
export function categoryLabel(p: Project) {
  return p.categories
    .map((c) => filters.find((f) => f[1] === c)?.[2] ?? c)
    .join(" / ");
}
export type WorkRow = (typeof entries)[number];
// An index entry can exist before its case study is ready.
export function workRows(slug: string) {
  const filter = filters.find(([key]) => key === slug);
  if (filter && !filter[3]) {
    return projects
      .filter((p) => p.categories.includes(filter[1]))
      .map((p) => entries.find((entry) => entry.id === p.id))
      .filter((entry) => entry !== undefined);
  }
  return entries.filter((entry) => !slug || entry.tags.includes(slug));
}
export function selected(slug: string) {
  return workRows(slug)
    .map((entry) => projects.find((p) => p.id === entry.id))
    .filter((p) => p !== undefined);
}
export const detail = (id: string, slug = "") =>
  "/project/" + id + "/" + (slug ? "?from=" + slug : "");
