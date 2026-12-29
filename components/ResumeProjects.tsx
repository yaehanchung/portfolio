import Link from "next/link";
import projects from "@/content/resume-projects.json";

// Resume projects: one summary each, opened for the data, work and result.
export default function ResumeProjects() {
  return projects.map((p) => (
    <details className="about-entry" key={p.id}>
      <summary>
        <h3>{p.title}</h3>
        <svg viewBox="0 0 10 6" aria-hidden="true">
          <path d="m1 1 4 4 4-4" />
        </svg>
        <p className="about-meta">
          {p.period} · {p.role}
        </p>
        <p>{p.line}</p>
      </summary>
      <dl>
        <dt>데이터</dt>
        <dd>{p.data}</dd>
        <dt>한 일</dt>
        <dd>{p.work}</dd>
        <dt>결과물</dt>
        <dd>{p.result}</dd>
      </dl>
      {p.caseStudy && (
        <Link href={`/project/${p.caseStudy}/`}>자세히 보기</Link>
      )}
    </details>
  ));
}
