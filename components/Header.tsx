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
        <div className="nav-language">
          <select
            aria-label="Menu language"
            value={ko ? "ko" : "en"}
            onChange={(e) => setKo(e.target.value === "ko")}
          >
            <option value="en">ENG</option>
            <option value="ko">KOR</option>
          </select>
          <svg viewBox="0 0 10 6" aria-hidden="true">
            <path d="m1 1 4 4 4-4" />
          </svg>
        </div>
        <Contact direct={page === "contact"} ko={ko} />
      </div>
    </header>
  );
}
