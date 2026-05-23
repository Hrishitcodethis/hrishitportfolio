"use client";

import { Project } from '@/data/projects';
import { handleCardMouseMove, handleCardMouseLeave } from '@/lib/animations';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <a
      href={project.githubUrl}
      target="_blank"
      rel="noopener noreferrer"
      data-category={project.category}
      onMouseMove={(e) => handleCardMouseMove(e, 8)}
      onMouseLeave={handleCardMouseLeave}
      className="spotlight-card group relative bg-surface-container rounded-2xl overflow-hidden flex flex-col justify-between border border-white/5 transition-all duration-500 hover:border-primary/30 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(0,0,0,0.6)] cursor-pointer h-full"
    >
      {/* Background radial spotlight visual flare container */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-primary/5 rounded-full blur-[80px]"></div>
      </div>

      <div className="relative z-10 flex flex-col h-full justify-between">
        {/* Top: Image Panel with GitHub floating action overlay */}
        <div className="h-[220px] overflow-hidden relative w-full shrink-0 border-b border-white/5">
          <img
            className="w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105 group-hover:brightness-95"
            src={project.image}
            alt={project.title}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface-container/90 via-transparent to-transparent opacity-60"></div>
          
          {/* Floating dynamic GitHub action banner */}
          <div className="absolute inset-0 flex items-center justify-center bg-background/60 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-95 group-hover:scale-100">
            <div className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-on-primary font-label-mono text-xs font-bold shadow-lg shadow-primary/25">
              <span>View on GitHub</span>
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
              </svg>
            </div>
          </div>
        </div>

        {/* Bottom: Text Info */}
        <div className="p-6 sm:p-8 flex flex-col flex-grow justify-between">
          <div className="space-y-4">
            {/* Tech tags */}
            <div className="flex flex-wrap gap-1.5">
              {project.tags.slice(0, 3).map((tag, idx) => (
                <span
                  key={idx}
                  className="bg-primary/5 border border-primary/10 px-2 py-0.5 rounded-md font-label-mono text-[10px] sm:text-xs text-primary font-semibold"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Title */}
            <h3 className="font-display-lg text-lg sm:text-xl md:text-2xl text-on-surface font-bold tracking-tight leading-snug group-hover:text-primary transition-colors">
              {project.title}
            </h3>

            {/* Simplified Short Description */}
            <p className="font-body-md text-xs sm:text-sm text-on-surface-variant/80 leading-relaxed pr-2 line-clamp-3">
              {project.description}
            </p>
          </div>

          {/* Action indicator at bottom */}
          <div className="pt-6 mt-6 border-t border-white/5 flex items-center justify-between text-on-surface-variant/40 group-hover:text-primary transition-colors">
            <span className="font-label-mono text-[10px] tracking-wider uppercase">
              {project.category === 'ai' ? 'AI & Machine Learning' : 'Systems & MLOps'}
            </span>
            <span className="material-symbols-outlined text-base group-hover:translate-x-1.5 transition-transform duration-300">
              arrow_right_alt
            </span>
          </div>
        </div>
      </div>
    </a>
  );
}
