import { LayoutGrid } from "lucide-react";
import { PLATFORMS, type PlatformId } from "@/data/movies";

export type PlatformFilter = PlatformId | "all";

interface PlatformChipsProps {
  active: PlatformFilter;
  onChange: (value: PlatformFilter) => void;
}

export default function PlatformChips({ active, onChange }: PlatformChipsProps) {
  return (
    <div className="chips">
      <button
        type="button"
        className={`chip ${active === "all" ? "active" : ""}`}
        onClick={() => onChange("all")}
      >
        <LayoutGrid size={15} /> All Platforms
      </button>
      {PLATFORMS.map((p) => {
        return (
          <button
            key={p.id}
            type="button"
            className={`chip ${active === p.id ? "active" : ""}`}
            onClick={() => onChange(p.id)}
          >
            <span className="chip-dot" style={{ background: p.color }} />
            {p.name}
          </button>
        );
      })}
    </div>
  );
}
