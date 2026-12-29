"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
export default function BioIndex() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const index = ref.current!;
    const sections = [
      ...index.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'),
    ].map((link) => ({
      link,
      section: document.getElementById(link.hash.slice(1))!,
    }));
    let current: (typeof sections)[number] | undefined;

    function updateIndex() {
      const marker =
        parseFloat(getComputedStyle(sections[0].section).scrollMarginTop) + 2;
      const active = sections.findLast(
        (item) => item.section.getBoundingClientRect().top <= marker,
      );
      if (active === current) return;

      current?.link.removeAttribute("aria-current");
      current = active;
      if (!current) {
        index.scrollLeft = 0;
        return;
      }

      current.link.setAttribute("aria-current", "location");
      const link = current.link.getBoundingClientRect();
      const panel = index.getBoundingClientRect();
      if (link.left < panel.left || link.right > panel.right) {
        index.scrollLeft +=
          link.left - panel.left - (panel.width - link.width) / 2;
      }
    }

    window.addEventListener("scroll", updateIndex, { passive: true });
    window.addEventListener("resize", updateIndex);
    window.addEventListener("pageshow", updateIndex);
    document.fonts.ready.then(() => {
      if (index.isConnected) updateIndex();
    });
    updateIndex();

    return () => {
      for (const type of ["resize", "scroll", "pageshow"])
        window.removeEventListener(type, updateIndex);
    };
  }, []);
  return (
    <nav ref={ref} className="bio-index" aria-label="프로필 목차" lang="en">
      <a href="#experience">Work Experiences</a>
      <Link href="/projects/">Projects</Link>
      <a href="#education">Education</a>
      <a href="#awards">Awards</a>
      <a href="#activities">Activities</a>
      <a href="#international">International</a>
      <a href="#languages">Linguistic Skills</a>
      <a href="#tools">Tools</a>
    </nav>
  );
}
