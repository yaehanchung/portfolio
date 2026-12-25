import Link from "next/link";
import wall from "@/content/wall.json";
import { asset } from "@/lib/site";
import { projects, detail, type WorkRow } from "@/lib/projects";

const COLUMNS = 4;
const CARDS_PER_COLUMN = 8;

// The list beside the wall holds the same links, so the wall is hidden from
// assistive technology and skipped by the keyboard.
export default function WorkWall({
  rows,
  slug,
  active,
  onActive,
}: {
  rows: WorkRow[];
  slug: string;
  active: string | null;
  onActive: (id: string | null) => void;
}) {
  const cards = wall.filter((card) => rows.some((row) => row.id === card.id));
  if (!cards.length) return null;
  // Each column continues where the previous one stopped, repeating the set
  // when a filter leaves only a few cards.
  const columns = Array.from({ length: COLUMNS }, (_, column) =>
    Array.from(
      { length: CARDS_PER_COLUMN },
      (_, n) => cards[(column * CARDS_PER_COLUMN + n) % cards.length],
    ),
  );
  const renderCard = (card: (typeof cards)[number], key: string) => {
    const row = rows.find((r) => r.id === card.id)!;
    const props = {
      className: "wall-card",
      "data-active": card.id === active || undefined,
      style: { aspectRatio: card.width + " / " + card.height },
      onMouseEnter: () => onActive(card.id),
      onMouseLeave: () => onActive(null),
    };
    const content = card.src ? (
      <img src={asset(card.src)} alt="" draggable={false} />
    ) : (
      <>
        <strong>{row.title}</strong>
        <span>이미지 준비 중</span>
      </>
    );
    return projects.some((p) => p.id === card.id) ? (
      <Link key={key} href={detail(card.id, slug)} tabIndex={-1} {...props}>
        {content}
      </Link>
    ) : (
      <div key={key} {...props}>
        {content}
      </div>
    );
  };
  return (
    <div
      className="work-wall"
      aria-hidden="true"
      data-focus={cards.some((card) => card.id === active) || undefined}
    >
      <div className="wall-plane">
        {columns.map((column, c) => (
          <div key={c} className="wall-column">
            {/* Two identical halves make the loop seamless. */}
            {[0, 1].map((half) =>
              column.map((card, n) => renderCard(card, half + "-" + n)),
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
