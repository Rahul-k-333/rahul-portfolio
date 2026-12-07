import { ExternalLink } from 'lucide-react';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import { achievements } from '../data/portfolio.js';

export default function Achievements() {
  return (
    <section id="achievements" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="Achievements"
          title="Milestones along the way"
        />

        <div className="grid gap-5 md:grid-cols-3">
          {achievements.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={i * 0.08}>
                <div className="glass group relative flex h-full flex-col overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/20">
                  <div
                    className={`pointer-events-none absolute -right-14 -top-14 h-36 w-36 rounded-full bg-gradient-to-br ${item.accent} opacity-60 blur-2xl transition-opacity duration-500 group-hover:opacity-100`}
                  />
                  <div className="relative flex flex-1 flex-col">
                    <div
                      className={`mb-4 grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br ${item.accent} text-white ring-1 ring-white/10`}
                    >
                      <Icon size={20} />
                    </div>
                    <h3 className="font-display text-base font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-violet-300/90">
                      {item.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-400">
                      {item.description}
                    </p>

                    {/* Link (certificate or profile) */}
                    {item.linkUrl && (
                      <div className="mt-auto pt-5">
                        <a
                          href={item.linkUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-200 transition hover:text-violet-300"
                        >
                          <ExternalLink size={13} />{' '}
                          {item.linkLabel || 'View More'}
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}