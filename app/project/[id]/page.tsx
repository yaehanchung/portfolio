import { Suspense, Fragment } from "react";
import { notFound } from "next/navigation";
import { asset, filters } from "@/lib/site";
import { projects, selected, detail, categoryLabel } from "@/lib/projects";
import Gallery from "@/components/Gallery";
import ProjectNav from "@/components/ProjectNav";
type Props = { params: Promise<{ id: string }> };
export function generateStaticParams() {
  return projects.map(({ id }) => ({ id }));
}
export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  return { title: projects.find((p) => p.id === id)?.title };
}
export default async function Page({ params }: Props) {
  const { id } = await params;
  const p = projects.find((p) => p.id === id);
  if (!p) notFound();
  const routes: Record<string, string[]> = {};
  for (const [slug] of filters) {
    const list = selected(slug);
    const i = list.indexOf(p);
    if (i >= 0)
      routes[slug] =
        list.length < 2
          ? []
          : [-1, 1].map((n) =>
              detail(list[(i + n + list.length) % list.length].id, slug),
            );
  }
  const facts = {
    Category: categoryLabel(p),
    Period: p.period,
    Role: p.role,
    Team: p.team,
  };
  return (
    <main className="page project">
      <Suspense>
        <ProjectNav id={id} routes={routes} back />
      </Suspense>
      <article id="project">
        <header className="page-grid project-intro">
          <div className="project-name">
            <h1>{p.title}</h1>
            <p>{p.summary}</p>
          </div>
          <dl className="facts">
            {Object.entries(facts).map(([k, v]) => (
              <Fragment key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </Fragment>
            ))}
          </dl>
        </header>
        <img className="cover" src={asset(p.cover)} alt={p.coverAlt} />
        {p.sections.map((s) => (
          <section className="page-grid story" key={s.heading}>
            <h2>{s.heading}</h2>
            <p>{s.text}</p>
          </section>
        ))}
        <Gallery media={p.media} />
      </article>
      <Suspense>
        <ProjectNav id={id} routes={routes} />
      </Suspense>
    </main>
  );
}
