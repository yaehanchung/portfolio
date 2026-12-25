import Link from "next/link";
import { asset, worksPath, filters } from "@/lib/site";
import { projects, detail, workRows } from "@/lib/projects";

export default function Works({ slug = "" }: { slug?: string }) {
  const rows = workRows(slug);
  return (
    <main className="works-index page-grid" aria-label="Works">
      <h1>Works</h1>
      <nav className="filters" aria-label="Filter by category">
        {filters.map(
          ([key, , , label]) =>
            label &&
            (key === "" || workRows(key).length > 0) && (
              <Link
                key={key}
                href={worksPath(key)}
                aria-current={key === slug ? "page" : undefined}
              >
                {label}
              </Link>
            ),
        )}
      </nav>
      <div className="work-preview" aria-hidden="true" />
      <div className="work-list">
        {rows.map((item) => {
          const project = projects.find((p) => p.id === item.id);
          const description = (
            <>
              <div>
                <h2>{item.title}</h2>
                <p>{item.subtitle}</p>
              </div>
              <span>{item.type}</span>
            </>
          );
          return project ? (
            <Link
              key={item.id}
              href={detail(item.id, slug)}
              id={"work-" + item.id}
              className="work-row work"
            >
              {description}
              <img
                className="work-hover"
                src={asset(project.thumbnail || project.cover)}
                alt=""
              />
            </Link>
          ) : (
            <div key={item.id} className="work-row">
              {description}
            </div>
          );
        })}
        {!rows.length && <p>아직 등록된 작업이 없습니다.</p>}
      </div>
    </main>
  );
}
