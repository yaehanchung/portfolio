"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { worksPath } from "@/lib/site";
export default function ProjectNav({
  routes,
  back,
  id,
}: {
  routes: Record<string, string[]>;
  back?: boolean;
  id: string;
}) {
  const from = useSearchParams().get("from") || "";
  const slug = Object.hasOwn(routes, from) ? from : "";
  const [prev, next] = routes[slug];
  if (back)
    return (
      <Link className="back" href={worksPath(slug) + "#work-" + id}>
        ← Back to Works
      </Link>
    );
  return next ? (
    <nav className="paging">
      <Link href={prev}>← Previous project</Link>
      <Link href={next}>Next project →</Link>
    </nav>
  ) : null;
}
