import { asset } from "@/lib/site";
import type { Media } from "@/lib/projects";
export default function Gallery({ media }: { media: Media[] }) {
  return (
    <div className="gallery">
      {media.map((m) => {
        const src = asset(m.src);
        if (m.type === "video")
          return (
            <video
              key={src}
              controls
              preload="metadata"
              poster={m.poster ? asset(m.poster) : undefined}
              src={src}
            />
          );
        if (m.type === "pdf")
          return (
            <a
              key={src}
              className="pdf inline-link"
              href={src}
              target="_blank"
              rel="noopener"
            >
              {m.title || "Open PDF ↗"}
            </a>
          );
        return (
          <a className="image" key={src} href={src}>
            <img
              className="gallery-image"
              src={src}
              alt={m.alt || ""}
              loading="lazy"
            />
          </a>
        );
      })}
    </div>
  );
}
