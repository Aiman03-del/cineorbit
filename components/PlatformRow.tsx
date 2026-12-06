import Link from "next/link";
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

/**
 * "Browse by platform" — 13 tiles, one per platform. Clicking a tile
 * opens /platform/[id], which filters the catalog by that provider
 * (TMDB discover where the platform is listed, local catalog otherwise).
 */
export default function PlatformRow({ active }: { active?: PlatformId }) {
  return (
    <section className="section platform-section" aria-label="Browse by platform">
      <div className="container">
        <div className="section-head">
          <h2 className="section-title">Browse by Platform</h2>
          <span className="section-sub">
            Pick a service to see what streams there
          </span>
        </div>
        <div className="platform-row">
          {PLATFORMS.map((p) => {
            const Icon = PLATFORM_ICONS[p.id];
            return (
              <Link
                key={p.id}
                href={`/platform/${p.id}`}
                className={`platform-tile ${active === p.id ? "active" : ""}`}
              >
                <span
                  className="platform-tile-icon"
                  style={{ background: p.color }}
                >
                  <Icon size={19} />
                </span>
                <span className="platform-tile-name">{p.name}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function PlatformIcon({ id }: { id: PlatformId }) {
  const Icon = PLATFORM_ICONS[id] ?? LayoutGrid;
  return <Icon size={15} />;
}
