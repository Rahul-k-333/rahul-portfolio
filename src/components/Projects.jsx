import { useState } from 'react';
import { Github, ExternalLink, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import ProjectModal from './ProjectModal.jsx';
import { projects } from '../data/portfolio.js';

function Thumb({ project }) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={`${project.title} preview`}
        loading="lazy"
        className="h-full w-full object-cover"
      />
    );
  }
  return (
    <div
      className={`grid h-full w-full place-items-center bg-gradient-to-br ${project.gradient}`}
    >
      <span className="font-display text-5xl font-bold tracking-wider text-white/70">
        {project.short}
      </span>
    </div>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="projects" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Things I've designed and built"
          description="A selection of projects spanning full-stack development, deep learning, and interactive web experiences."
        />

        <div className="space-y-8">
          {projects.map((project, i) => {
            const reversed = i % 2 === 1;
            return (
              <Reveal key={project.id} delay={0.05}>
                <article className="glass group overflow-hidden rounded-3xl transition-all duration-300 hover:border-white/20">
                  <div
                    className={`grid gap-0 lg:grid-cols-2 ${
                      reversed ? 'lg:[&>*:first-child]:order-2' : ''
                    }`}
                  >
                    {/* Thumbnail */}
                    <div className="relative aspect-video w-full overflow-hidden border-b border-white/10 lg:aspect-auto lg:min-h-[22rem] lg:border-b-0 lg:border-r">
                      <Thumb project={project} />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/60 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-ink-900/40" />
                    </div>

                    {/* Content */}
                    <div className="flex flex-col justify-center p-6 sm:p-8">
                      <div className="mb-3 flex flex-wrap gap-2">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[11px] font-medium text-slate-400"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <h3 className="font-display text-2xl font-semibold text-white">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-violet-300">
                        {project.subtitle}
                      </p>
                      <p className="mt-4 text-sm leading-relaxed text-slate-400">
                        {project.description}
                      </p>

                      <ul className="mt-5 space-y-2">
                        {project.features.slice(0, 3).map((f) => (
                          <li key={f} className="flex gap-2 text-sm text-slate-400">
                            <CheckCircle2
                              size={15}
                              className="mt-0.5 shrink-0 text-emerald-400/80"
                            />
                            <span className="leading-relaxed">{f}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-7 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setSelected(project)}
                          className="btn-primary"
                        >
                          View Details <ArrowUpRight size={16} />
                        </button>

                        {project.repo ? (
                          <a
                            href={project.repo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-ghost"
                          >
                            <Github size={16} /> GitHub
                          </a>
                        ) : (
                          <span
                            className="btn-ghost cursor-not-allowed opacity-50"
                            title="Repository link coming soon"
                          >
                            <Github size={16} /> GitHub
                          </span>
                        )}

                        {project.live && (
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-ghost"
                          >
                            <ExternalLink size={16} /> Live Demo
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      <ProjectModal
        project={selected}
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
      />
    </section>
  );
}