"use client";

import { handleCardMouseMove, handleCardMouseLeave } from '@/lib/animations';

export default function Leadership() {
  const principles = [
    {
      title: 'Vision Realization',
      role: 'Strategy Alignment',
      description: 'Defining and executing clear technical roadmaps that translate abstract business strategy into high-fidelity technical execution.',
      icon: 'insights'
    },
    {
      title: 'Cross-Functional Synergy',
      role: 'Collaborative Pipelines',
      description: 'Bridging communications across Engineering, Data Science, and Executive leadership to minimize friction and latency.',
      icon: 'groups'
    }
  ];

  return (
    <section id="leadership" className="py-24 px-5 sm:px-8 md:px-12 lg:px-16 max-w-[1600px] mx-auto reveal-element">
      <div className="inline-block px-4 py-1.5 bg-primary/10 border border-primary/20 rounded-full mb-8">
        <span className="font-label-mono text-xs text-primary uppercase tracking-wider">04. Leadership</span>
      </div>
      <h2 className="font-display-lg text-4xl sm:text-5xl text-on-surface mb-4 tracking-tighter font-bold">
        Strategic Management
      </h2>
      <p className="font-body-lg text-base sm:text-lg text-on-surface-variant max-w-3xl mb-16 leading-relaxed">
        Guiding multidisciplinary teams towards high-performance products by maintaining absolute clarity and focus.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {principles.map((pr, idx) => (
          <div
            key={idx}
            onMouseMove={(e) => handleCardMouseMove(e, 5)}
            onMouseLeave={handleCardMouseLeave}
            className="spotlight-card group relative p-8 rounded-2xl bg-surface-container border border-white/5 transition-all duration-300 hover:shadow-[0_20px_45px_rgba(0,0,0,0.5)] cursor-pointer"
          >
            <div className="flex justify-between items-start mb-8">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors">
                <span className="material-symbols-outlined text-3xl">{pr.icon}</span>
              </div>
              <span className="font-label-mono text-xs text-on-surface-variant/40">0{idx + 1}</span>
            </div>
            
            <h3 className="font-headline-md text-2xl text-on-surface mb-2 font-semibold group-hover:text-primary transition-colors">
              {pr.title}
            </h3>
            <span className="font-label-caps text-[10px] text-primary tracking-widest block mb-4 uppercase font-bold">
              {pr.role}
            </span>
            <p className="font-body-md text-sm sm:text-base text-on-surface-variant opacity-80 leading-relaxed">
              {pr.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
