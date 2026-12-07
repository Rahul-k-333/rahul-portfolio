import { Briefcase, CheckCircle2, ExternalLink } from 'lucide-react';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import { experiences } from '../data/portfolio.js';

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="Experience"
          title="Where I've applied my skills"
        />

        <div className="relative mx-auto max-w-3xl">
          {/* vertical line */}
          <div className="absolute left-4 top-2 bottom-2 w-px bg-gradient-to-b from-violet-500/50 via-white/10 to-transparent sm:left-5" />

          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <Reveal key={exp.company} delay={i * 0.08}>
                <div className="relative pl-14 sm:pl-16">
                  <span className="absolute left-0 top-1 grid h-9 w-9 place-items-center rounded-xl border border-violet-400/30 bg-violet-500/15 text-violet-300 backdrop-blur sm:h-10 sm:w-10">
                    <Briefcase size={18} />
                  </span>

                  <div className="glass rounded-2xl p-6 transition-all duration-300 hover:border-violet-400/25">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-lg font-semibold text-white">
                          {exp.role}
                        </h3>
                        <p className="mt-0.5 text-sm font-medium text-violet-300">
                          {exp.company}
                        </p>
                      </div>
                      <div className="flex flex-col items-start gap-1 sm:items-end">
                        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300">
                          {exp.duration}
                        </span>
                        <span className="text-xs text-slate-500">{exp.type}</span>
                      </div>
                    </div>

                    <ul className="mt-5 space-y-2.5">
                      {exp.points.map((point) => (
                        <li key={point} className="flex gap-2.5 text-sm text-slate-400">
                          <CheckCircle2
                            size={16}
                            className="mt-0.5 shrink-0 text-emerald-400/80"
                          />
                          <span className="leading-relaxed">{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                      {/* Tech tags */}
                      <div className="flex flex-wrap gap-2">
                        {exp.tech.map((t) => (
                          <span
                            key={t}
                            className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 text-[11px] font-medium text-slate-400"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      {/* Certificate Link */}
                      {exp.driveUrl ? (
                        <a
                          href={exp.driveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-200 transition hover:text-violet-300"
                        >
                          <ExternalLink size={14} /> View Certificate
                        </a>
                      ) : (
                        <span
                          className="inline-flex cursor-not-allowed items-center gap-1.5 text-xs font-semibold text-slate-500"
                          title="Certificate link coming soon"
                        >
                          <ExternalLink size={14} /> Link coming soon
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}