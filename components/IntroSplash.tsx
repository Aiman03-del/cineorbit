"use client";

import { useEffect, useRef, useState } from "react";

const STORAGE_KEY = "cineorbit-intro-seen";
/** Full animation runs ~2.2s, then the overlay fades out over 0.3s. */
const PLAY_MS = 2200;
const FADE_MS = 300;
/** Hard fail-safe: never keep the splash up longer than this. */
const FAILSAFE_MS = 3000;

const WORD = [
  { ch: "C", cls: "intro-letter-white" },
  { ch: "i", cls: "intro-letter-white" },
  { ch: "n", cls: "intro-letter-white" },
  { ch: "e", cls: "intro-letter-white" },
  { ch: "O", cls: "intro-letter-gold" },
  { ch: "r", cls: "intro-letter-gold" },
  { ch: "b", cls: "intro-letter-gold" },
  { ch: "i", cls: "intro-letter-gold" },
  { ch: "t", cls: "intro-letter-gold" },
];

/**
 * Netflix-style entry splash for CineOrbit.
 *
 * On a black screen the orbit ring draws itself in like a ribbon, the
 * "C" folds into place, and the wordmark letters appear one by one —
 * then the whole splash fades away to reveal the homepage.
 *
 * Behaviour:
 * - Plays only once per browser session (sessionStorage flag).
 * - Click / tap anywhere to skip.
 * - Skipped entirely when the user prefers reduced motion.
 * - Fail-safe timer guarantees it unmounts within 3s even if anything
 *   goes wrong with the animation.
 * - Renders nothing on the server or on first paint, so the homepage
 *   stays server-rendered underneath and SEO is unaffected.
 * - The drawn SVG mark crossfades into the real CineOrbit icon image
 *   (public/icon.png) at ~1s, so the animation resolves into the
 *   actual logo.
 */
export default function IntroSplash() {
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(STORAGE_KEY)) return;
      if (
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        sessionStorage.setItem(STORAGE_KEY, "1");
        return;
      }
    } catch {
      // sessionStorage unavailable (private mode etc.) — still play once.
    }

    setVisible(true);
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* ignore */
    }

    const later = (fn: () => void, ms: number) =>
      timers.current.push(window.setTimeout(fn, ms));
    later(() => setLeaving(true), PLAY_MS);
    later(() => setVisible(false), PLAY_MS + FADE_MS);
    later(() => setVisible(false), FAILSAFE_MS);

    const copy = timers.current;
    return () => copy.forEach((t) => window.clearTimeout(t));
  }, []);

  const skip = () => {
    setLeaving(true);
    window.setTimeout(() => setVisible(false), 180);
  };

  if (!visible) return null;

  return (
    <div
      className={`intro-splash${leaving ? " leaving" : ""}`}
      role="presentation"
      aria-hidden="true"
      onClick={skip}
    >
      <div className="intro-mark">
        <svg
          viewBox="0 0 240 240"
          width="168"
          height="168"
          aria-hidden="true"
        >
          {/* Orbit ring — draws itself in, gold */}
          <ellipse
            className="intro-ring"
            cx="120"
            cy="120"
            rx="104"
            ry="42"
            transform="rotate(-24 120 120)"
            fill="none"
            stroke="#f0a830"
            strokeWidth="5"
            strokeLinecap="round"
            pathLength={100}
          />
          {/* Second ribbon — a gold arc segment sweeping in behind it */}
          <ellipse
            className="intro-ring-arc"
            cx="120"
            cy="120"
            rx="104"
            ry="42"
            transform="rotate(-24 120 120)"
            fill="none"
            stroke="#c07f1d"
            strokeWidth="5"
            strokeLinecap="round"
            pathLength={100}
          />
          {/* "C" letterform — drawn stroke, then the solid letter pops in */}
          <path
            className="intro-c-stroke"
            d="M 156 77 A 56 56 0 1 0 156 163"
            fill="none"
            stroke="#f8f0e8"
            strokeWidth="11"
            strokeLinecap="round"
            pathLength={100}
          />
          <text
            className="intro-c-solid"
            x="120"
            y="120"
            textAnchor="middle"
            dominantBaseline="central"
            fontSize="92"
            fontWeight="800"
            fill="#ffffff"
          >
            C
          </text>
          {/* Satellite dot riding the ring */}
          <circle
            className="intro-dot"
            cx="215"
            cy="78"
            r="6"
            fill="#f0a830"
          />
        </svg>
        {/* Real CineOrbit icon — the drawn mark crossfades into it */}
        <img
          src="/icon.png"
          alt=""
          aria-hidden="true"
          className="intro-mark-img"
          width={871}
          height={585}
        />
      </div>

      <div className="intro-wordmark" aria-hidden="true">
        {WORD.map((l, i) => (
          <span
            key={i}
            className={`intro-letter ${l.cls}`}
            style={{ "--i": i } as React.CSSProperties}
          >
            {l.ch}
          </span>
        ))}
      </div>

      <div className="intro-tagline">Find what to watch next</div>
      <button type="button" className="intro-skip" onClick={skip} tabIndex={-1}>
        Tap to skip
      </button>
    </div>
  );
}
