"use client";

import { blogPosts } from '@/data/blogs';
import { handleCardMouseMove, handleCardMouseLeave } from '@/lib/animations';

export default function Blog() {
  return (
    <section id="blog" className="py-24 px-5 sm:px-8 md:px-12 lg:px-16 max-w-[1600px] mx-auto reveal-element">
      {/* Section Header */}
      <div className="mb-16">
        <div className="inline-block px-4 py-1.5 bg-primary/10 border border-primary/20 rounded-full mb-6">
          <span className="font-label-mono text-xs text-primary uppercase tracking-wider">05. Writing</span>
        </div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="font-display-lg text-4xl sm:text-5xl text-on-surface mb-4 tracking-tighter font-bold">
              Latest from the Blog
            </h2>
            <p className="font-body-lg text-base sm:text-lg text-on-surface-variant max-w-2xl leading-relaxed">
              Thoughts on AI research, product strategy, and the engineering craft — published on Medium.
            </p>
          </div>
          <a
            href="https://medium.com/@hrishityelchuri2017"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 font-label-mono text-sm text-primary hover:text-white transition-colors shrink-0"
          >
            View all on Medium
            <span className="material-symbols-outlined text-base transition-transform group-hover:translate-x-1">
              arrow_forward
            </span>
          </a>
        </div>
      </div>

      {/* Blog Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {blogPosts.map((post) => (
          <a
            key={post.id}
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            onMouseMove={(e) => handleCardMouseMove(e, 4)}
            onMouseLeave={handleCardMouseLeave}
            className="spotlight-card group relative flex flex-col p-8 rounded-2xl bg-surface-container border border-white/5 transition-all duration-300 hover:shadow-[0_20px_45px_rgba(0,0,0,0.5)] hover:border-primary/20 cursor-pointer"
          >
            {/* Top meta row */}
            <div className="flex items-center justify-between mb-6">
              <span className="font-label-mono text-xs text-on-surface-variant/60">{post.date}</span>
              <span className="font-label-mono text-xs text-on-surface-variant/40">{post.readTime}</span>
            </div>

            {/* Title */}
            <h3 className="font-headline-md text-xl text-on-surface mb-4 font-semibold group-hover:text-primary transition-colors leading-tight">
              {post.title}
            </h3>

            {/* Excerpt */}
            <p className="font-body-md text-sm text-on-surface-variant/80 leading-relaxed mb-8 flex-grow">
              {post.excerpt}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-6 relative z-10">
              {post.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 bg-surface-container-high rounded text-[10px] font-label-mono uppercase tracking-widest text-primary/80"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Read more CTA */}
            <div className="flex items-center gap-2 font-label-mono text-xs text-primary/70 group-hover:text-primary transition-colors relative z-10">
              Read on Medium
              <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-1">
                arrow_forward
              </span>
            </div>

            {/* Background icon watermark */}
            <span className="material-symbols-outlined absolute -right-4 -bottom-4 text-8xl opacity-[0.03] text-primary group-hover:opacity-[0.06] transition-opacity duration-700">
              article
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
