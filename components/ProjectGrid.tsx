import Link from "next/link";
import { asset } from "@/lib/site";
import { categoryLabel, projects, detail, type Project } from "@/lib/projects";
function ProjectCard({ p, gallery }: { p: Project; gallery: boolean }) {
  return (
    <Link href={detail(p.id)} className="work" id={"work-" + p.id}>
      <img
        className="thumb"
        alt={gallery ? p.title : ""}
        src={asset(p.thumbnail || p.cover)}
      />
      {!gallery && (
        <div className="work-details">
          <div className="caption">
            <h2>{p.title}</h2>
            <span>{p.year}</span>
          </div>
          <p className="category">{categoryLabel(p)}</p>
          <p className="summary">{p.summary}</p>
        </div>
      )}
    </Link>
  );
}
export default function ProjectGrid({
  gallery = false,
}: {
  gallery?: boolean;
}) {
  return (
    <main className="page" aria-label={gallery ? "Gallery" : "Projects"}>
      <div className="works-grid">
        {projects.map((p) => (
          <ProjectCard key={p.id} p={p} gallery={gallery} />
        ))}
      </div>
    </main>
  );
}
