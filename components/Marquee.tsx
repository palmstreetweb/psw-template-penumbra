import { marquee } from "@/lib/content";

export default function Marquee() {
  const items = Array(12).fill(null);

  return (
    <section className="bg-paper border-t border-b border-ink overflow-hidden py-6 select-none relative">
      <div className="w-full flex overflow-x-hidden">
        {/* Double-row container for infinite seamless loop */}
        <div className="flex whitespace-nowrap">
          {/* First container */}
          <div className="flex items-center gap-8 px-4 animate-marquee font-display text-[6rem] sm:text-[8rem] lg:text-[10rem] leading-none text-ink">
            {items.map((_, idx) => (
              <span key={`a-${idx}`} className="flex items-center gap-8">
                <span>{marquee.text}</span>
                <span className="font-mono text-4xl sm:text-6xl text-ink/40 select-none">
                  {idx % 2 === 0 ? "☾" : "☽"}
                </span>
              </span>
            ))}
          </div>

          {/* Duplicated container (labeled aria-hidden for screen readers) */}
          <div
            className="flex items-center gap-8 px-4 animate-marquee font-display text-[6rem] sm:text-[8rem] lg:text-[10rem] leading-none text-ink"
            aria-hidden="true"
          >
            {items.map((_, idx) => (
              <span key={`b-${idx}`} className="flex items-center gap-8">
                <span>{marquee.text}</span>
                <span className="font-mono text-4xl sm:text-6xl text-ink/40 select-none">
                  {idx % 2 === 0 ? "☾" : "☽"}
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
