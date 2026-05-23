"use client";

import { useState } from 'react';
import { CONSTANTS } from '@/lib/constants';
import { useScroll } from '@/hooks/useScroll';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrolled, activeSection } = useScroll(20);

  const navLinks = [
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Expertise', href: '#expertise', id: 'expertise' },
    { label: 'Work', href: '#projects', id: 'projects' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <>
      {/* Top Header Navigation */}
      <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b border-white/5 bg-surface/75 backdrop-blur-2xl ${scrolled ? 'shadow-xl py-1' : 'py-3'}`}>
        <div className="max-w-[1600px] mx-auto px-5 sm:px-8 md:px-12 lg:px-16 h-20 flex justify-between items-center">
          {/* Logo Brand */}
          <a href="#hero" className="font-display-lg text-2xl font-bold tracking-tighter text-on-surface hover:opacity-85 transition-opacity">
            {CONSTANTS.BRAND}
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className={`font-body-md text-sm transition-all duration-300 ${
                  activeSection === link.id
                    ? 'text-primary font-bold'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Contact & Hamburger Toggle */}
          <div className="flex items-center gap-4">
            <a
              href="#contact"
              className="hidden sm:inline-block font-label-mono text-xs px-6 py-2.5 rounded-full border border-primary text-primary hover:bg-primary/10 transition-all active:scale-95 duration-300"
            >
              Connect
            </a>
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden p-2 text-on-surface hover:text-primary transition-colors focus:outline-none"
              aria-label="Toggle Mobile Menu"
            >
              <span className="material-symbols-outlined text-3xl">menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation Panel */}
      <div
        className={`fixed inset-0 z-50 bg-[#0f131d]/95 backdrop-blur-2xl transition-transform duration-500 flex flex-col justify-center px-6 ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <button
          onClick={() => setMobileMenuOpen(false)}
          className="absolute top-6 right-6 p-2 text-on-surface hover:text-primary transition-colors focus:outline-none"
          aria-label="Close Mobile Menu"
        >
          <span className="material-symbols-outlined text-4xl">close</span>
        </button>

        <nav className="flex flex-col gap-8 text-center">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="font-display-lg text-4xl text-on-surface hover:text-primary transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="mt-16 flex justify-center">
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="font-label-mono text-sm px-10 py-4 rounded-full border border-primary text-primary hover:bg-primary/10 transition-all text-center w-full max-w-xs"
          >
            Connect
          </a>
        </div>
      </div>
    </>
  );
}
