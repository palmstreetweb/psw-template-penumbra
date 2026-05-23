import Image from "next/image";
import { hero } from "@/lib/content";

export default function Hero() {
  return (
    <section className="relative min-h-[90dvh] flex flex-col justify-end pt-32 pb-12 bg-bg overflow-hidden">
      {/* Subline content - placed top/middle of hero */}
      <div className="max-w-4xl mx-auto px-6 text-center z-10 mb-auto md:mt-16">
        <p className="font-mono text-sm sm:text-base leading-relaxed tracking-wider text-white/80 max-w-2xl mx-auto animate-hero-fade">
          {hero.sub}
        </p>
      </div>

      {/* Overlapping Text and Image container */}
      <div className="relative w-full flex flex-col justify-end mt-12 select-none">
        
        {/* Massive Display Text */}
        <h1 className="relative w-full text-center leading-[0.85] tracking-tighter text-white font-display uppercase select-none pointer-events-none z-20 overflow-hidden text-[clamp(5rem,22vw,20rem)] animate-hero-text">
          {hero.word}
        </h1>

        {/* Mountain Image Peak overlapping the type - Full Bleed */}
        <div className="relative w-full aspect-[16/9] md:aspect-[21/9] lg:aspect-[24/10] -mt-[6vw] md:-mt-[8vw] z-10 transition-transform duration-700 hover:scale-[1.01] overflow-hidden animate-hero-slide parallax-hero-img">
          <Image
            src={hero.image.src}
            alt={hero.image.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-bottom"
            style={{ filter: "grayscale(100%) contrast(1.08)" }}
          />
        </div>

      </div>
    </section>
  );
}
