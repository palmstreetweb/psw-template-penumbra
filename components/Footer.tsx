import { footer } from "@/lib/content";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-bg text-on-dark/60 font-mono text-xs tracking-widest pt-24 pb-12 px-6 md:px-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 scroll-reveal">
        
        {/* Left Side: Brand Line */}
        <div className="text-center md:text-left">
          <p className="text-white font-bold tracking-[0.25em] mb-2">{footer.brand}</p>
          <p>© {currentYear} {footer.line}. ALL RIGHTS RESERVED.</p>
        </div>

        {/* Center/Right Side: Socials */}
        <div className="flex gap-8 items-center">
          {footer.socials.map((social) => (
            <a
              key={social}
              href={`https://${social.toLowerCase()}.com/penumbra`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/60 hover:text-white transition-custom hover:underline focus-visible:outline focus-visible:outline-2"
            >
              {social.toUpperCase()}
            </a>
          ))}
          <a
            href="#"
            className="text-white/60 hover:text-white transition-custom focus-visible:outline focus-visible:outline-2"
            aria-label="Scroll back to top of the page"
          >
            TOP ↑
          </a>
        </div>

      </div>
    </footer>
  );
}
