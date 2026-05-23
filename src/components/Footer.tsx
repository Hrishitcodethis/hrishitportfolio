import { CONSTANTS } from '@/lib/constants';
import { socials } from '@/data/socials';

export default function Footer() {
  return (
    <footer className="bg-[#0f131d] border-t border-outline-variant/10 w-full mt-24">
      <div className="max-w-[1600px] mx-auto px-5 sm:px-8 md:px-12 lg:px-16 py-16 flex flex-col md:flex-row justify-between items-center gap-8">
        
        {/* Left Branding */}
        <div className="flex flex-col gap-2 items-center md:items-start text-center md:text-left">
          <a href="#hero" className="font-headline-md text-2xl text-primary font-bold tracking-tighter hover:opacity-85 transition-opacity">
            {CONSTANTS.BRAND}
          </a>
          <p className="font-label-mono text-xs text-on-surface-variant">
            © 2026 {CONSTANTS.FULL_NAME}. Built for the AI Era.
          </p>
        </div>

        {/* Right Social Links */}
        <div className="flex flex-wrap justify-center gap-8">
          {socials.map((soc, idx) => (
            <a
              key={idx}
              className="font-label-mono text-sm text-on-surface-variant hover:text-primary transition-colors opacity-80 hover:opacity-100"
              href={soc.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {soc.label}
            </a>
          ))}
        </div>

      </div>
    </footer>
  );
}
