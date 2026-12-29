import Link from "next/link";
import { asset } from "@/lib/site";
import { projects, detail } from "@/lib/projects";

export default function ProjectGrid() {
  return (
    <main className="page" aria-label="Gallery">
      <div className="works-grid">
        {projects.map((p) => (
          <Link
            key={p.id}
            href={detail(p.id)}
            className="work"
            id={"work-" + p.id}
          >
            <img
              className="thumb"
              alt={p.title}
              src={asset(p.thumbnail || p.cover)}
            />
          </Link>
        ))}
      </div>
    </main>
  );
}
