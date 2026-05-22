import Image from "next/image";
import { hero } from "@/lib/content";

export default function Hero() {
  return (
    <section className="relative min-h-[90dvh] flex flex-col justify-end pt-32 pb-12 bg-bg overflow-hidden">
      {/* Subline content - placed top/middle of hero */}
      <div className="max-w-4xl mx-auto px-6 text-center z-10 mb-auto md:mt-16">
        <p className="font-mono text-sm sm:text-base leading-relaxed tracking-wider text-white/80 max-w-2xl mx-auto">
          {hero.sub}
        </p>
      </div>

      {/* Overlapping Text and Image container */}
      <div className="relative w-full flex flex-col justify-end mt-12 select-none">
        
        {/* Massive Display Text */}
        <h1 className="w-full text-center leading-[0.85] tracking-tighter text-white font-display uppercase select-none pointer-events-none z-10 select-none overflow-hidden text-[clamp(4.5rem,21vw,18.5rem)]">
          {hero.word}
        </h1>

        {/* Mountain Image Peak overlapping the type */}
        <div className="relative w-full aspect-[16/9] max-w-6xl mx-auto px-4 -mt-[8vw] md:-mt-[10vw] z-20 transition-transform duration-700 hover:scale-[1.01]">
          <div className="relative w-full h-full overflow-hidden border border-white/10 shadow-2xl">
            <Image
              src={hero.image.src}
              alt={hero.image.alt}
              fill
              priority
              sizes="(max-w-1200px) 100vw, 1200px"
              className="object-cover object-bottom"
              style={{ filter: "grayscale(100%) contrast(1.08)" }}
            />
          </div>
        </div>

      </div>
    </section>
  );
}
