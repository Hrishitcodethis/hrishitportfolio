import { socials } from '@/data/socials';
import { CONSTANTS } from '@/lib/constants';

const socialSVGs: Record<string, JSX.Element> = {
  GitHub: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
    </svg>
  ),
  LinkedIn: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  ),
  ResearchGate: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
      <path d="M19.586 0c-1.326 0-2.4 1.074-2.4 2.4s1.074 2.4 2.4 2.4 2.4-1.074 2.4-2.4S20.912 0 19.586 0zM6.186 5.786c-3.18 0-5.76 2.16-5.76 5.64 0 3.18 2.34 5.52 5.46 5.52 1.62 0 3.06-.66 4.02-1.74l-1.56-1.74c-.66.72-1.44 1.14-2.46 1.14-1.74 0-2.94-1.26-2.94-3.18 0-1.98 1.2-3.3 2.94-3.3.9 0 1.68.36 2.28.96l1.62-1.68c-.96-.96-2.34-1.62-3.6-1.62zm13.4 2.4v2.4h-2.4v1.8h2.4v2.4h1.8v-2.4h2.4v-1.8h-2.4v-2.4z"/>
    </svg>
  ),
  Email: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
    </svg>
  ),
};

export default function Contact() {
  return (
    <section id="contact" className="pt-24 pb-8 px-5 sm:px-8 md:px-12 lg:px-16 max-w-[1600px] mx-auto text-center">
      {/* CTA Heading */}
      <h2 className="font-display-lg text-5xl sm:text-6xl md:text-7xl tracking-tighter leading-[1.05] font-bold mb-8">
        Let&apos;s build something{" "}
        <span className="gradient-text">legendary</span>.
      </h2>

      <p className="font-body-lg text-base sm:text-lg text-on-surface-variant max-w-xl mx-auto mb-12 leading-relaxed">
        I&apos;m currently looking for new opportunities. Whether you have a
        question or just want to say hi, feel free to reach out on social media!
      </p>

      {/* Social Icons Row */}
      <div className="flex justify-center items-center gap-8 mb-20">
        {socials.map((soc) => (
          <a
            key={soc.label}
            href={soc.url}
            target={soc.url.startsWith("mailto") ? undefined : "_blank"}
            rel={soc.url.startsWith("mailto") ? undefined : "noopener noreferrer"}
            aria-label={soc.label}
            className="text-on-surface-variant/50 hover:text-primary transition-colors duration-300 hover:scale-110 transform"
          >
            {socialSVGs[soc.label]}
          </a>
        ))}
      </div>

      {/* Copyright */}
      <div className="border-t border-outline-variant/10 pt-8">
        <p className="font-label-mono text-xs text-on-surface-variant/40">
          &copy; 2026 {CONSTANTS.FULL_NAME}. All rights reserved.
        </p>
      </div>
    </section>
  );
}
