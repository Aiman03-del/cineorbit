import Image from "next/image";
import Link from "next/link";
import { PLATFORMS, type PlatformId } from "@/data/movies";

/** Real official brand logos, served from public/platforms/. */
const PLATFORM_LOGOS: Record<PlatformId, string> = {
  netflix: "/platforms/netflix.svg",
  prime: "/platforms/prime.svg",
  jiohotstar: "/platforms/jiohotstar.png",
  hoichoi: "/platforms/hoichoi.png",
  chorki: "/platforms/chorki.png",
  bongobd: "/platforms/bongobd.png",
  sonyliv: "/platforms/sonyliv.png",
  zee5: "/platforms/zee5.svg",
  appletv: "/platforms/appletv.svg",
  aha: "/platforms/aha.svg",
  addatimes: "/platforms/addatimes.svg",
  deepto: "/platforms/deepto.png",
  mxplayer: "/platforms/mxplayer.svg",
};

/**
 * "Browse by platform" — 13 tiles, one per platform, each showing the
 * platform's real official logo. Clicking a tile opens /platform/[id],
 * which filters the catalog by that provider (TMDB discover where the
 * platform is listed, local catalog otherwise).
 */
export default function PlatformRow({ active }: { active?: PlatformId }) {
  return (
    <section className="section platform-section" aria-label="Browse by platform">
      <div className="container">
        <div className="section-head">
          <span className="section-no">02</span>
          <h2 className="section-title">Browse by Platform</h2>
          <span className="section-rule" aria-hidden="true" />
          <span className="section-sub">
            Pick a service to see what streams there
          </span>
        </div>
        <div className="platform-row">
          {PLATFORMS.map((p) => {
            return (
              <Link
                key={p.id}
                href={`/platform/${p.id}`}
                className={`platform-tile ${active === p.id ? "active" : ""}`}
              >
                <span className="platform-tile-icon">
                  <Image
                    src={PLATFORM_LOGOS[p.id]}
                    alt={`${p.name} logo`}
                    width={72}
                    height={44}
                  />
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
  const p = PLATFORMS.find((x) => x.id === id);
  if (!p) return null;
  return (
    <Image
      src={PLATFORM_LOGOS[id]}
      alt={`${p.name} logo`}
      width={20}
      height={15}
      style={{ objectFit: "contain" }}
    />
  );
}
