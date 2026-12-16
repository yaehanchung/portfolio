"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { filters, worksPath } from "@/lib/site";
import Contact from "./Contact";
export default function Header() {
  const path = usePathname();
  const [, page, slug = ""] = path.split("/");
  const works = page === "works";
  return (
    <header className={works ? "site-header works-header" : "site-header"}>
      <Link href="/" className="wordmark">
        yaehanchung <span>Portfolio</span>
      </Link>
      {works && (
        <nav className="filters" aria-label="Filter by category">
          {filters.map(([key, , label]) => (
            <Link
              href={worksPath(key)}
              key={key}
              aria-current={key === slug ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>
      )}
      <nav className="navigation" aria-label="Main navigation">
        <Link
          className="text-button"
          href="/about/"
          aria-current={page === "about" ? "page" : undefined}
        >
          About
        </Link>
        <Link
          className="text-button"
          href="/works/"
          aria-current={works || page === "project" ? "page" : undefined}
        >
          Works
        </Link>
        <Contact direct={page === "contact"} />
      </nav>
    </header>
  );
}
