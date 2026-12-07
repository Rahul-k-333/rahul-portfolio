import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import { about } from '../data/portfolio.js';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="About Me"
          title="A developer who enjoys solving real problems"
        />

        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
          <Reveal className="space-y-5">
            {about.paragraphs.map((text, i) => (
              <p key={i} className="leading-relaxed text-slate-400">
                {text}
              </p>
            ))}
            <div className="flex flex-wrap gap-2 pt-2">
              {['Problem Solver', 'Full-Stack', 'AI/ML', 'Fast Learner'].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="grid grid-cols-2 gap-4">
              {about.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="glass group rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/30"
                >
                  <p className="font-display text-3xl font-bold text-gradient">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-400">{stat.label}</p>
                  <span className="mt-4 block h-[2px] w-8 rounded-full bg-gradient-to-r from-violet-500 to-blue-500 opacity-60 transition-all duration-300 group-hover:w-full" />
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}