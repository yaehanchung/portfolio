"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { followTone } from "@/lib/nav-tone";
import { asset } from "@/lib/site";
import Contact from "./Contact";

const links = [
  ["works", "Works", "작업"],
  ["gallery", "Gallery", "갤러리"],
  ["projects", "Projects", "프로젝트"],
  ["about", "About", "소개"],
] as const;

export default function Header() {
  const path = usePathname();
  const page = path.split("/")[1];
  const header = useRef<HTMLElement>(null);
  const [ko, setKo] = useState(false);
  useEffect(() => followTone(() => header.current), [path]);
  return (
    <header
      className="site-header"
      ref={header}
      // These pages are dark from the first paint, before any script runs.
      data-dark={page === "project" || page === "about" ? "" : undefined}
    >
      <Link href="/" className="wordmark">
        yaehanchung
        <span className="signature">
          <img alt="" src={asset("signature.png")} />
        </span>
      </Link>
      <nav className="navigation" aria-label="Main navigation">
        {links.map(([slug, en, kr]) => (
          <Link
            key={slug}
            href={"/" + slug + "/"}
            aria-current={
              page === slug || (page === "project" && slug === "works")
                ? "page"
                : undefined
            }
          >
            {ko ? kr : en}
          </Link>
        ))}
      </nav>
      <div className="header-actions">
        <div className="nav-language" role="group" aria-label="Menu language">
          <button type="button" aria-pressed={!ko} onClick={() => setKo(false)}>
            ENG
          </button>
          <span aria-hidden="true">/</span>
          <button type="button" aria-pressed={ko} onClick={() => setKo(true)}>
            KOR
          </button>
        </div>
        <Contact direct={page === "contact"} ko={ko} />
      </div>
    </header>
  );
}
