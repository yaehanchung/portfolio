"use client";
import { useState } from "react";
import Link from "next/link";
import { asset, worksPath, filters } from "@/lib/site";
import { projects, detail, workRows } from "@/lib/projects";
import WorkWall from "./WorkWall";

export default function Works({ slug = "" }: { slug?: string }) {
  const rows = workRows(slug);
  const [active, setActive] = useState<string | null>(null);
  // The preview rests on the first project that has a cover.
  const shown =
    active ?? rows.find((row) => projects.some((p) => p.id === row.id))?.id;
  const preview = projects.find((p) => p.id === shown);
  return (
    <main className="works-page" aria-label="Works">
      <WorkWall rows={rows} slug={slug} active={active} onActive={setActive} />
      <div className="works-index page-grid">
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
        <div className="work-preview" aria-hidden="true">
          {preview && (
            <img src={asset(preview.thumbnail || preview.cover)} alt="" />
          )}
        </div>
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
            const hover = {
              "data-active": item.id === active || undefined,
              onMouseEnter: () => setActive(item.id),
              onMouseLeave: () => setActive(null),
            };
            return project ? (
              <Link
                key={item.id}
                href={detail(item.id, slug)}
                id={"work-" + item.id}
                className="work-row work"
                onFocus={() => setActive(item.id)}
                onBlur={() => setActive(null)}
                {...hover}
              >
                {description}
              </Link>
            ) : (
              <div key={item.id} className="work-row" {...hover}>
                {description}
              </div>
            );
          })}
          {!rows.length && <p>아직 등록된 작업이 없습니다.</p>}
        </div>
      </div>
    </main>
  );
}
