"use client";

import { useState } from 'react';
import { projects } from '@/data/projects';
import ProjectCard from './ProjectCard';

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'ai' | 'systems'>('all');

  const categories = [
    { label: 'All', value: 'all' },
    { label: 'AI & Machine Learning', value: 'ai' },
    { label: 'Systems & MLOps', value: 'systems' },
  ] as const;

  const filteredProjects = projects.filter(
    (project) => activeCategory === 'all' || project.category === activeCategory
  );

  return (
    <section id="projects" className="py-24 px-5 sm:px-8 md:px-12 lg:px-16 max-w-[1600px] mx-auto reveal-element">
      {/* Section Header */}
      <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-white/5 pb-8">
        <div>
          <div className="inline-block px-4 py-1.5 bg-primary/10 border border-primary/20 rounded-full mb-6">
            <span className="font-label-mono text-xs text-primary uppercase tracking-wider">03. Showcase</span>
          </div>
          <h2 className="font-display-lg text-4xl sm:text-5xl lg:text-6xl text-on-surface mb-4 tracking-tighter font-bold">
            Featured Projects
          </h2>
          <p className="font-body-lg text-base sm:text-lg text-on-surface-variant max-w-2xl leading-relaxed">
            A comprehensive catalog of systems, machine learning engineering, and product solutions.
          </p>
        </div>

        {/* Interactive Filter Pills */}
        <div className="flex flex-wrap gap-2 font-label-mono text-xs bg-surface-container-low p-1.5 rounded-xl border border-white/5 backdrop-blur-md self-start md:self-end">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value)}
              className={`px-5 py-2.5 rounded-lg transition-all duration-300 font-medium ${
                activeCategory === cat.value
                  ? 'bg-primary text-on-primary font-bold shadow-lg shadow-primary/15'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Responsive 3-Column Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project) => (
          <div key={project.id} className="transition-all duration-500 transform">
            <ProjectCard project={project} />
          </div>
        ))}
      </div>
    </section>
  );
}
