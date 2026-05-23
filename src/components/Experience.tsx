"use client";

import { experience } from '@/data/experience';
import { handleCardMouseMove, handleCardMouseLeave } from '@/lib/animations';

export default function Experience() {
  return (
    <div className="relative pl-8 border-l border-outline-variant/30 space-y-16">
      {experience.map((milestone, idx) => (
        <div key={idx} className={`relative group ${!milestone.isPresent ? 'opacity-65 hover:opacity-100 transition-opacity duration-300' : ''}`}>
          {/* Timeline Dot Indicator */}
          <div
            className={`absolute -left-[41px] top-2 w-5 h-5 rounded-full border-4 border-background transition-transform group-hover:scale-125 duration-300 ${
              milestone.isPresent
                ? 'bg-primary shadow-[0_0_15px_rgba(173,198,255,0.6)] animate-pulse'
                : 'bg-outline-variant group-hover:bg-primary'
            }`}
          ></div>

          <div className="space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h4 className="font-headline-md text-2xl text-on-surface group-hover:text-primary transition-colors font-semibold">
                {milestone.company}
              </h4>
              <span
                className={`font-label-mono text-xs px-3.5 py-1 rounded-full border ${
                  milestone.isPresent
                    ? 'text-primary bg-primary/10 border-primary/20'
                    : 'text-on-surface-variant bg-surface-container-high border-white/5'
                }`}
              >
                {milestone.period}
              </span>
            </div>
            <h5 className="font-body-lg text-primary font-bold">{milestone.role}</h5>

            <div
              onMouseMove={(e) => handleCardMouseMove(e, 5)}
              onMouseLeave={handleCardMouseLeave}
              className="spotlight-card p-6 rounded-xl bg-surface-container-low border border-white/5 transition-all duration-300 group-hover:bg-surface-container shadow-md cursor-pointer"
            >
              <p className="font-body-md text-sm sm:text-base text-on-surface-variant mb-6 leading-relaxed">
                {milestone.description}
              </p>
              
              <ul className="space-y-4 relative z-10">
                {milestone.highlights.map((highlight, hIdx) => (
                  <li key={hIdx} className="flex gap-4 items-start">
                    <span className="material-symbols-outlined text-primary mt-1" style={{ fontSize: '20px' }}>
                      check_circle
                    </span>
                    <p className="font-body-md text-sm sm:text-base text-on-surface/90">{highlight}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
