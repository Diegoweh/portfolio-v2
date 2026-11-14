import { marqueeItems } from "@/lib/site";

/** Endless ticker of core technologies. Decorative: the Stack section lists them properly. */
export function Marquee() {
  // The track holds the list twice and slides left by half its width, so the loop is seamless.
  const track = [...marqueeItems, ...marqueeItems];

  return (
    <div
      aria-hidden="true"
      className="group flex overflow-hidden border-y border-line py-6 mask-[linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
    >
      <ul className="flex w-max shrink-0 animate-marquee items-center group-hover:[animation-play-state:paused]">
        {track.map((item, index) => (
          <li
            key={`${item}-${index}`}
            className="flex items-center gap-10 pr-10 text-2xl font-medium tracking-tight text-muted sm:text-3xl"
          >
            {item}
            <span className="text-base text-accent">✦</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
