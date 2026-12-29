import projects from "@/content/resume-projects.json";
export const metadata = { title: "Projects" };

// Projects from the resume, in text. The visual case studies are on Works.
export default function Projects() {
  return (
    <main className="page resume-projects">
      <h1 lang="en">Projects</h1>
      {projects.map((p) => (
        <article className="page-grid" key={p.id}>
          <div className="resume-meta">
            <p>{p.period}</p>
            <p>{p.team}</p>
          </div>
          <div className="resume-body">
            {p.context && <p className="resume-context">{p.context}</p>}
            <h2>{p.title}</h2>
            <p className="resume-role">{p.role}</p>
            <ul>
              {p.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </main>
  );
}
