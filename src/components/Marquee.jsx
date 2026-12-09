import { marquee } from "../data/portfolio.js";

/* Endless scrolling strip of tech names (pure CSS, no JS cost). */
export default function Marquee() {
  if (!marquee.length) return null;
  const row = [...marquee, ...marquee]; // doubled so the loop is seamless

  return (
    <div className="border-y border-line bg-surface/60 py-5" aria-hidden="true">
      <div className="marquee-mask overflow-hidden">
        <ul className="flex w-max animate-marquee gap-12 pr-12 hover:[animation-play-state:paused]">
          {row.map((name, i) => (
            <li
              key={`${name}-${i}`}
              className="flex items-center gap-12 whitespace-nowrap font-display text-sm font-medium uppercase tracking-[0.2em] text-muted"
            >
              {name}
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
