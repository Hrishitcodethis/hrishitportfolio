"use client";

const techStack = [
  { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" },
  { name: "C++", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg" },
  { name: "TensorFlow", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tensorflow/tensorflow-original.svg" },
  { name: "PyTorch", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pytorch/pytorch-original.svg" },
  { name: "Scikit-Learn", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/scikitlearn/scikitlearn-original.svg" },
  { name: "Hugging Face", icon: "https://huggingface.co/front/assets/huggingface_logo-noborder.svg" },
  { name: "LangChain", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" },
  { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" },
  { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
  { name: "AWS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg" },
  { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg" },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-5 sm:px-8 md:px-12 lg:px-16 max-w-[1600px] mx-auto">
      {/* Section tag */}
      <div className="inline-block px-4 py-1.5 bg-primary/10 border border-primary/20 rounded-full mb-12">
        <span className="font-label-mono text-xs text-primary uppercase tracking-wider">01. About Me</span>
      </div>

      {/* Two-column: Photo + Bio */}
      <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center lg:items-start mb-28">
        {/* Left — Profile photo with pulse glow */}
        <div className="shrink-0">
          <div className="w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-primary/20 shadow-[0_0_60px_rgba(173,198,255,0.15)] relative group">
            <div className="absolute inset-0 bg-primary/5 group-hover:opacity-0 transition-opacity duration-300"></div>
            <img
              src="/images/profile.png"
              alt="Hrishit Yelchuri"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
                target.parentElement!.innerHTML = '<div class="w-full h-full bg-surface-container-high flex items-center justify-center"><span class="material-symbols-outlined text-8xl text-primary/30">person</span></div>';
              }}
            />
          </div>
        </div>

        {/* Right — Bio text with full-width utilization */}
        <div className="flex-1 w-full max-w-5xl">
          <h2 className="font-display-lg text-4xl sm:text-5xl lg:text-6xl text-on-surface font-bold tracking-tight mb-8">
            About Me
          </h2>

          {/* Subtitle / Focus statement */}
          <p className="font-body-lg text-primary font-semibold mb-8 text-lg sm:text-xl lg:text-2xl leading-relaxed">
            Hi, I’m Hrishit Yelchuri, an IIT (BHU) Varanasi undergraduate passionate about Artificial Intelligence, Data Science, and Product Management.
          </p>

          {/* Core paragraphs */}
          <div className="space-y-6 font-body-lg text-base sm:text-lg lg:text-xl text-on-surface-variant/90 leading-relaxed">
            <p>
              I enjoy building intelligent systems and product experiences that combine technical depth with real-world impact. My work spans AI/ML, analytics, computer vision, NLP, and product-driven solutions across domains like healthcare, fintech, and automation.
            </p>
            <p>
              With experience in machine learning projects, network analytics platforms, and AI-powered applications, I focus on creating scalable and user-centric solutions that bridge technology, business, and user experience.
            </p>
            <p>
              I’m particularly interested in leveraging AI and product thinking to solve complex problems and build meaningful systems that people actually use.
            </p>
          </div>

          {/* Download Resume Link Button */}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 mt-12 px-8 py-4.5 bg-surface-container-high hover:bg-surface-container-highest border border-white/10 hover:border-primary/30 text-on-surface font-label-mono text-sm sm:text-base rounded-xl transition-all duration-300 active:scale-95 shadow-md"
          >
            <span className="material-symbols-outlined text-primary text-xl">download</span>
            Download Resume
          </a>
        </div>
      </div>

      {/* Tech Stack */}
      <div className="text-center pt-8">
        <h3 className="font-display-lg text-3xl sm:text-4xl text-on-surface font-bold mb-14">
          Tech Stack
        </h3>

        <div className="flex flex-wrap justify-center gap-4 sm:gap-6 md:gap-8 lg:gap-10">
          {techStack.map((tech) => (
            <div key={tech.name} className="flex flex-col items-center gap-3 group">
              <div className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 flex items-center justify-center rounded-2xl bg-surface-container-high/50 border border-white/5 group-hover:border-primary/20 group-hover:bg-primary/5 transition-all duration-300 group-hover:scale-110">
                <img
                  src={tech.icon}
                  alt={tech.name}
                  className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 object-contain opacity-70 group-hover:opacity-100 transition-opacity"
                />
              </div>
              <span className="font-label-mono text-[11px] sm:text-xs text-on-surface-variant/60 group-hover:text-on-surface-variant transition-colors">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
