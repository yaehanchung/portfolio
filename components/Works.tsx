import type { CSSProperties } from "react";
import Link from "next/link";
import { asset } from "@/lib/site";
import { detail, workRows } from "@/lib/projects";

// One project per full-width colour section. Entries without a feature in
// content/works.json stay hidden until their image and case study are ready.
export default function Works({ slug = "" }: { slug?: string }) {
  const rows = workRows(slug).filter((row) => row.feature);
  return (
    <>
      <main className="works-page" aria-label="Works">
        <header className="works-intro">
          <h1>
            현장의 목소리를 듣고
            <br />
            화면으로 답합니다.
          </h1>
          <p>UX 프로덕트 디자이너 정예한</p>
        </header>
        {rows.map(({ id, feature }, n) => (
          <section
            key={id}
            id={"work-" + id}
            className="feature"
            data-flush={feature!.flush || undefined}
            style={{ background: feature!.background, color: feature!.ink }}
          >
            <h2>{feature!.name}</h2>
            <p>{feature!.line}</p>
            <Link
              href={detail(id, slug)}
              aria-label={feature!.name + " 자세히 보기"}
            >
              자세히 보기
            </Link>
            <img
              src={asset(feature!.image)}
              alt={feature!.alt}
              width={feature!.width}
              height={feature!.height}
              loading={n ? "lazy" : "eager"}
              data-fade={feature!.fade || undefined}
              style={{ "--max": feature!.maxWidth + "px" } as CSSProperties}
            />
          </section>
        ))}
        {!rows.length && (
          <p className="works-empty">아직 등록된 작업이 없습니다.</p>
        )}
      </main>
      <footer className="works-footer">
        <div>
          <p>
            글로벌한 경험과 시각으로
            <br />
            성실하고 책임감 있게.
          </p>
          <span className="signature">
            <img src={asset("signature-dark.png")} alt="Behart 서명" />
          </span>
        </div>
        <div>
          <nav aria-label="Social links">
            <a href="mailto:yaehan0308@gmail.com">Gmail</a>
            <a
              href="https://www.linkedin.com/in/%EC%98%88%ED%95%9C-%EC%A0%95-89217a34a/"
              target="_blank"
              rel="noopener"
            >
              LinkedIn
            </a>
            <a
              href="https://www.instagram.com/behart__/"
              target="_blank"
              rel="noopener"
            >
              Instagram
            </a>
          </nav>
          <small>© 2026 Yaehan Chung</small>
        </div>
      </footer>
    </>
  );
}
