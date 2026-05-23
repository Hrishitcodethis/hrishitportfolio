"use client";

import { skillCategories } from '@/data/skills';
import { handleCardMouseMove, handleCardMouseLeave } from '@/lib/animations';
import Experience from './Experience';

export default function Skills() {
  return (
    <section id="expertise" className="py-24 px-5 sm:px-8 md:px-12 lg:px-16 max-w-[1600px] mx-auto reveal-element">
      {/* Section Header */}
      <header className="mb-20">
        <div className="inline-block px-4 py-1.5 bg-primary/10 border border-primary/20 rounded-full mb-6">
          <span className="font-label-mono text-xs text-primary uppercase tracking-wider">02. Expertise</span>
        </div>
        <h2 className="font-display-lg text-4xl sm:text-5xl text-on-surface mb-4 tracking-tighter font-bold">
          Technical Expertise
        </h2>
        <p className="font-body-lg text-base sm:text-lg text-on-surface-variant max-w-3xl leading-relaxed">
          Building intelligent systems, advanced AI models, and impactful product solutions that bridge technical depth with real-world application.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        
        {/* Left Timeline Section */}
        <section className="lg:col-span-7">
          <div className="flex items-center gap-4 mb-12">
            <span className="material-symbols-outlined text-primary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>
              work
            </span>
            <h3 className="font-headline-md text-2xl text-on-surface font-semibold">Professional Path</h3>
          </div>
          <Experience />
        </section>

        {/* Right Bento Grid Section */}
        <section className="lg:col-span-5">
          <div className="flex items-center gap-4 mb-12">
            <span className="material-symbols-outlined text-primary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>
              terminal
            </span>
            <h3 className="font-headline-md text-2xl text-on-surface font-semibold">Technical Arsenal</h3>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {skillCategories.map((cat, idx) => (
              <div
                key={idx}
                onMouseMove={(e) => handleCardMouseMove(e, 5)}
                onMouseLeave={handleCardMouseLeave}
                className={`spotlight-card p-6 rounded-xl bg-surface-container border border-white/5 space-y-4 transition-all duration-300 cursor-pointer ${
                  cat.layout === 'full' ? 'col-span-2 bg-surface-container-high' : ''
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-xl">{cat.icon}</span>
                  <span className="font-label-caps text-xs text-on-surface-variant font-bold">{cat.title}</span>
                </div>
                <div className={`${cat.layout === 'full' ? 'flex flex-wrap gap-2' : 'flex flex-col gap-2'} font-label-mono text-xs text-on-surface/90 relative z-10`}>
                  {cat.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className={
                        cat.layout === 'full'
                          ? 'bg-surface-container-highest px-3 py-1.5 rounded text-primary font-medium'
                          : 'flex items-center gap-1.5'
                      }
                    >
                      {cat.layout !== 'full' && <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>}
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}

            {/* Business Block (Featured card) */}
            <div
              onMouseMove={(e) => handleCardMouseMove(e, 5)}
              onMouseLeave={handleCardMouseLeave}
              className="col-span-2 p-6 rounded-xl bg-primary-container/10 border border-primary/20 space-y-4 group overflow-hidden relative transition-all duration-300 hover:shadow-[0_8px_20px_rgba(0,0,0,0.5)] cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-xl">monitoring</span>
                <span className="font-label-caps text-xs text-on-surface font-bold">BUSINESS &amp; LEADERSHIP</span>
              </div>
              <p className="font-body-md text-sm text-on-surface-variant pr-12 leading-relaxed">
                Joint Secretary at The Business Club | IIT BHU. Leading a 100+ team business ecosystem, orchestrating BASH 7.0 with 4,000+ international participants, and leveraging data for strategic growth.
              </p>
              <span className="material-symbols-outlined absolute -right-4 -bottom-4 text-8xl opacity-[0.04] text-primary group-hover:rotate-12 group-hover:scale-110 transition-all duration-700">
                trending_up
              </span>
            </div>
          </div>


        </section>
        
      </div>
    </section>
  );
}
