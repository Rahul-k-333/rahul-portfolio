import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import { education } from '../data/portfolio.js';

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container-x">
        <SectionHeading eyebrow="Education" title="Academic background" />

        <div className="relative mx-auto max-w-3xl">
          <div className="absolute left-4 top-2 bottom-2 w-px bg-gradient-to-b from-blue-500/50 via-white/10 to-transparent sm:left-5" />

          <div className="space-y-6">
            {education.map((edu, i) => {
              const Icon = edu.icon;
              return (
                <Reveal key={edu.degree} delay={i * 0.07}>
                  <div className="relative pl-14 sm:pl-16">
                    <span className="absolute left-0 top-1 grid h-9 w-9 place-items-center rounded-xl border border-blue-400/30 bg-blue-500/15 text-blue-300 backdrop-blur sm:h-10 sm:w-10">
                      <Icon size={18} />
                    </span>

                    <div className="glass rounded-2xl p-6 transition-all duration-300 hover:border-blue-400/25">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <h3 className="font-display text-base font-semibold text-white">
                            {edu.degree}
                          </h3>
                          <p className="mt-0.5 text-sm text-slate-400">{edu.institution}</p>
                        </div>
                        <div className="flex flex-col items-start gap-1 sm:items-end">
                          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300">
                            {edu.period}
                          </span>
                          <span className="text-xs font-medium text-emerald-300/90">
                            {edu.score}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}