import Image from "next/image";
import { location } from "@/lib/content";

export default function Location() {
  return (
    <section id="location" className="relative bg-bg text-on-dark pt-24 pb-36 px-6 md:px-12 border-t border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <h2 className="font-display text-[clamp(3rem,10vw,8rem)] leading-none tracking-tight uppercase mb-16 border-b border-white/10 pb-6 scroll-reveal">
          {location.heading.toUpperCase()}
        </h2>

        {/* Asymmetric Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Text description, coordinate circle & space nebula */}
          <div className="lg:col-span-5 flex flex-col gap-12 lg:gap-16">
            <div className="space-y-6 max-w-lg scroll-reveal">
              {location.body.map((para, i) => (
                <p key={i} className="font-mono text-sm sm:text-base leading-relaxed tracking-wider text-white/80">
                  {para}
                </p>
              ))}
            </div>

            {/* Coordinates outline circle */}
            <div className="relative w-72 sm:w-80 aspect-square rounded-full border border-white/20 flex items-center justify-center p-6 mx-auto lg:mx-0 transition-transform duration-500 hover:rotate-3 scroll-reveal">
              <div className="text-center font-mono text-xs sm:text-sm tracking-[0.2em] leading-loose text-white/90">
                {location.coords}
              </div>
            </div>

            {/* Nebula deep space photo (tall portrait) */}
            <div className="relative aspect-[3/4] w-full max-w-md mx-auto lg:mx-0 overflow-hidden border border-white/10 group transition-transform duration-500 hover:scale-[1.02] scroll-reveal-scale parallax-up-el">
              <Image
                src={location.images.space.src}
                alt={location.images.space.alt}
                fill
                loading="lazy"
                sizes="(max-w-768px) 100vw, 400px"
                className="object-cover"
                style={{ filter: "grayscale(100%) contrast(1.08)" }}
              />
              <div className="absolute bottom-2 left-2 font-mono text-[9px] tracking-widest text-white/40 uppercase bg-black/60 px-2 py-1">
                LOC // NEBULA SPACE
              </div>
            </div>
          </div>

          {/* Right Column: Desert rock (tall portrait) and desert horizon (small landscape overlay) */}
          <div className="lg:col-span-7 relative flex flex-col gap-12 lg:gap-16">
            
            {/* Desert rock formation (portrait) */}
            <div className="relative aspect-[3/4] w-full max-w-xl ml-auto overflow-hidden border border-white/10 group transition-transform duration-500 hover:scale-[1.02] scroll-reveal-scale parallax-down-el">
              <Image
                src={location.images.rock.src}
                alt={location.images.rock.alt}
                fill
                loading="lazy"
                sizes="(max-w-768px) 100vw, 600px"
                className="object-cover"
                style={{ filter: "grayscale(100%) contrast(1.08)" }}
              />
              <div className="absolute bottom-2 left-2 font-mono text-[9px] tracking-widest text-white/40 uppercase bg-black/60 px-2 py-1">
                LOC // DESERT ROCK
              </div>
            </div>

            {/* Minimal desert horizon (small landscape) overlaying right side */}
            <div className="relative lg:absolute lg:top-[60%] lg:-left-16 aspect-[16/10] w-full max-w-md mx-auto lg:mx-0 overflow-hidden border border-white/10 shadow-2xl z-30 transition-transform duration-500 hover:scale-[1.03] scroll-reveal-scale parallax-up-el">
              <Image
                src={location.images.horizon.src}
                alt={location.images.horizon.alt}
                fill
                loading="lazy"
                sizes="(max-w-768px) 100vw, 400px"
                className="object-cover"
                style={{ filter: "grayscale(100%) contrast(1.08)" }}
              />
              <div className="absolute bottom-2 left-2 font-mono text-[9px] tracking-widest text-white/40 uppercase bg-black/60 px-2 py-1">
                LOC // DESERT HORIZON
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
