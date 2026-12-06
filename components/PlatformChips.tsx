import {
  Clapperboard,
  Film,
  Flame,
  MonitorPlay,
  Play,
  Sparkles,
  Tv,
  Video,
  Zap,
  LayoutGrid,
  type LucideIcon,
} from "lucide-react";
import { PLATFORMS, type PlatformId } from "@/data/movies";

const PLATFORM_ICONS: Record<PlatformId, LucideIcon> = {
  netflix: Tv,
  prime: Play,
  jiohotstar: Zap,
  hoichoi: Clapperboard,
  chorki: Film,
  bongobd: Video,
  sonyliv: MonitorPlay,
  zee5: Sparkles,
  appletv: Tv,
  aha: Flame,
  addatimes: Clapperboard,
  deepto: MonitorPlay,
  mxplayer: Play,
};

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
        const Icon = PLATFORM_ICONS[p.id];
        return (
          <button
            key={p.id}
            type="button"
            className={`chip ${active === p.id ? "active" : ""}`}
            onClick={() => onChange(p.id)}
          >
            <span className="chip-dot" style={{ background: p.color }} />
            <Icon size={15} />
            {p.name}
          </button>
        );
      })}
    </div>
  );
}
