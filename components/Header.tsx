"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { asset } from "@/lib/site";
import Contact from "./Contact";

const links = [
  ["works", "Works", "작업"],
  ["gallery", "Gallery", "갤러리"],
  ["projects", "Projects", "프로젝트"],
  ["about", "About", "소개"],
] as const;

export default function Header() {
  const page = usePathname().split("/")[1];
  const [ko, setKo] = useState(false);
  return (
    <header className="site-header">
      <Link href="/" className="wordmark">
        yaehanchung
        <span className="signature">
          <img alt="" src={asset("signature-dark.png")} />
        </span>
      </Link>
      <nav className="navigation" aria-label="Main navigation">
        {links.map(([path, en, kr]) => (
          <Link
            key={path}
            href={"/" + path + "/"}
            aria-current={
              page === path || (page === "project" && path === "works")
                ? "page"
                : undefined
            }
          >
            {ko ? kr : en}
          </Link>
        ))}
      </nav>
      <div className="header-actions">
        <label className="nav-language">
          <select
            aria-label="Navigation language"
            value={ko ? "ko" : "en"}
            onChange={(e) => setKo(e.target.value === "ko")}
          >
            <option value="en">ENG</option>
            <option value="ko">KOR</option>
          </select>
          <img src={asset("language.svg")} alt="" />
        </label>
        <Contact direct={page === "contact"} ko={ko} />
      </div>
    </header>
  );
}
