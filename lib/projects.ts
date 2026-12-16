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
export function selected(slug: string) {
  const f = filters.find((f) => f[0] === slug);
  return slug
    ? projects.filter((p) => p.categories.includes(f?.[1] ?? ""))
    : projects;
}
export const detail = (id: string, slug = "") =>
  "/project/" + id + "/" + (slug ? "?from=" + slug : "");
