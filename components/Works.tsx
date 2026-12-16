import Link from "next/link";
import { asset } from "@/lib/site";
import { categoryLabel, selected, detail, type Project } from "@/lib/projects";
function ProjectCard({ p, slug }: { p: Project; slug: string }) {
  return (
    <Link href={detail(p.id, slug)} className="work" id={"work-" + p.id}>
      <img className="thumb" alt="" src={asset(p.thumbnail || p.cover)} />
      <div className="work-details">
        <div className="caption">
          <h2>{p.title}</h2>
          <span>{p.year}</span>
        </div>
        <p className="category">{categoryLabel(p)}</p>
        <p className="summary">{p.summary}</p>
      </div>
    </Link>
  );
}
export default function Works({ slug = "" }: { slug?: string }) {
  const list = selected(slug);
  return (
    <main className="page" aria-label="Works">
      <div className="works-grid">
        {list.map((p) => (
          <ProjectCard key={p.id} p={p} slug={slug} />
        ))}
        {!list.length && <p>No projects in this category yet.</p>}
      </div>
    </main>
  );
}
