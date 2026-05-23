import { passes } from "@/lib/content";

interface PassesProps {
  onRegister: (name: string, price: string) => void;
}

export default function Passes({ onRegister }: PassesProps) {
  return (
    <section id="passes" className="bg-paper text-ink pt-24 pb-36 px-6 md:px-12 border-t border-ink/20">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <h2 className="font-display text-[clamp(3rem,10vw,8rem)] leading-none tracking-tight uppercase mb-16 border-b border-ink/20 pb-6 text-ink scroll-reveal">
          {passes.heading.toUpperCase()}
        </h2>

        {/* 4-Tier Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 border-t border-l border-ink">
          {passes.tiers.map((tier, idx) => (
            <div
              key={idx}
              className="flex flex-col justify-between p-8 border-r border-b border-ink bg-paper hover:bg-black/5 transition-all duration-300 group passes-stagger"
            >
              {/* Top part: Name & Price */}
              <div className="space-y-6">
                <span className="font-mono text-xs tracking-widest text-ink/50">
                  TIER // 0{idx + 1}
                </span>
                <h3 className="font-display text-4xl lg:text-5xl tracking-tight text-ink uppercase">
                  {tier.name}
                </h3>
                <div className="font-mono text-2xl font-bold tracking-wider text-ink border-b border-ink/10 pb-4">
                  {tier.price}
                </div>

                {/* Perk List */}
                <ul className="space-y-3 pt-4">
                  {tier.perks.map((perk, pIdx) => (
                    <li
                      key={pIdx}
                      className="font-mono text-xs tracking-wider text-ink/80 flex items-start gap-2"
                    >
                      <span className="text-ink/40 select-none">•</span>
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom part: CTA Button */}
              <div className="pt-12">
                <button
                  onClick={() => onRegister(tier.name, tier.price)}
                  className="w-full border border-ink py-3 text-xs tracking-widest font-mono font-bold uppercase transition-all duration-300 hover:bg-ink hover:text-paper focus-visible:outline focus-visible:outline-2"
                  aria-label={`Register for ${tier.name} tier`}
                >
                  {tier.cta.toUpperCase()}
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
