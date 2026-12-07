import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import { skillGroups } from '../data/portfolio.js';
import * as Si from 'react-icons/si';

/**
 * Safe icon renderer.
 * Looks up `react-icons/si` by name at runtime.
 * If the icon doesn't exist, falls back to the Lucide icon from the data file,
 * or to the first two letters of the name — NEVER crashes.
 */
function SkillIcon({ skill }) {
  const { iconName, color, lucide: LucideFallback, name } = skill;

  const BrandIcon = iconName ? Si[iconName] : null;

  if (BrandIcon) {
    return <BrandIcon style={{ color }} />;
  }
  if (LucideFallback) {
    return <LucideFallback style={{ color }} size={24} />;
  }
  // Last-resort text fallback
  return (
    <span className="text-xs font-bold" style={{ color }}>
      {name.slice(0, 2).toUpperCase()}
    </span>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Tools and technologies I work with"
          description="A practical toolkit built through coursework, projects, and consistent problem-solving."
        />

        <div className="space-y-5">
          {skillGroups.map((group, gi) => {
            const GroupIcon = group.icon;
            return (
              <Reveal key={group.title} delay={gi * 0.05}>
                <div className="glass group/group relative overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:border-white/20 sm:p-7">
                  <div
                    className={`pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-gradient-to-br ${group.accent} opacity-0 blur-3xl transition-opacity duration-500 group-hover/group:opacity-100`}
                  />

                  <div className="relative">
                    <div className="mb-6 flex items-center gap-3">
                      <span
                        className={`grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br ${group.accent} text-white ring-1 ring-white/10`}
                      >
                        <GroupIcon size={18} />
                      </span>
                      <h3 className="font-display text-lg font-semibold text-white">
                        {group.title}
                      </h3>
                      <span className="ml-auto rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] font-medium text-slate-400">
                        {group.skills.length}
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6">
                      {group.skills.map((skill) => (
                        <div
                          key={skill.name}
                          className="group/skill flex flex-col items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] p-3 text-center transition-all duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.06]"
                          title={skill.name}
                        >
                          <span className="grid h-10 w-10 place-items-center text-2xl transition-transform duration-300 group-hover/skill:scale-110 sm:text-[1.65rem]">
                            <SkillIcon skill={skill} />
                          </span>
                          <span className="text-[11px] font-medium leading-tight text-slate-300 transition-colors group-hover/skill:text-white">
                            {skill.name}
                          </span>
                        </div>
                      ))}
                    </div>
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