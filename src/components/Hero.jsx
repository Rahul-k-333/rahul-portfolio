import { motion } from 'framer-motion';
import { ArrowRight, Download, Github, Linkedin, Code2, Brain, Database } from 'lucide-react';
import { profile } from '../data/portfolio.js';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
};
const item = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pb-20 pt-28 sm:pt-32"
    >
      <div className="container-x grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        {/* Text column */}
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {profile.availability}
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-6 font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl"
          >
            Hi, I&apos;m <span className="text-gradient">{profile.name}</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-4 font-display text-xl font-medium text-slate-200 sm:text-2xl md:text-[1.7rem]"
          >
            {profile.tagline}
          </motion.p>

          <motion.p
            variants={item}
            className="mt-3 text-sm font-medium text-violet-300/90"
          >
            {profile.role} · {profile.title}
          </motion.p>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl leading-relaxed text-slate-400"
          >
            {profile.heroDescription}
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn-primary">
              Explore My Work <ArrowRight size={16} />
            </a>
            <a
              href={profile.resumeUrl}
              download="Rahul-K-Resume.pdf"
              className="btn-ghost"
            >
              <Download size={16} /> Download Resume
            </a>
          </motion.div>

          <motion.div variants={item} className="mt-9 flex items-center gap-3">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:-translate-y-0.5 hover:border-white/20 hover:text-white"
            >
              <Github size={18} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:-translate-y-0.5 hover:border-white/20 hover:text-white"
            >
              <Linkedin size={18} />
            </a>
            <span className="ml-2 hidden text-xs text-slate-500 sm:block">
              Chennai, India
            </span>
          </motion.div>
        </motion.div>

        {/* Visual column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto flex w-full max-w-sm items-center justify-center lg:max-w-none"
        >
          <div className="absolute -inset-8 rounded-[3rem] bg-gradient-to-tr from-violet-600/25 via-blue-500/15 to-cyan-400/15 blur-3xl" />

          <div className="relative">
            {/* Avatar card */}
            <div className="relative h-64 w-64 overflow-hidden rounded-[2rem] border border-white/10 bg-ink-800 shadow-2xl shadow-black/60 sm:h-72 sm:w-72 md:h-80 md:w-80">
              {profile.profileImage ? (
                <img
                  src={profile.profileImage}
                  alt={profile.name}
                  loading="eager"
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="grid h-full w-full place-items-center bg-gradient-to-br from-violet-600/25 via-ink-800 to-blue-600/25">
                  <span className="font-display text-6xl font-bold text-white/70">
                    {profile.initials}
                  </span>
                </div>
              )}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent" />
            </div>

            {/* Floating chips */}
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              className="glass absolute -left-6 top-10 flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-slate-200 shadow-xl shadow-black/40"
            >
              <Code2 size={15} className="text-violet-400" /> Full-Stack
            </motion.div>

            <motion.div
              animate={{ y: [0, 14, 0] }}
              transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut' }}
              className="glass absolute -right-6 top-1/2 flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-slate-200 shadow-xl shadow-black/40"
            >
              <Brain size={15} className="text-cyan-400" /> AI / ML
            </motion.div>

            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 9.5, repeat: Infinity, ease: 'easeInOut' }}
              className="glass absolute -bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-slate-200 shadow-xl shadow-black/40"
            >
              <Database size={15} className="text-emerald-400" /> MERN Stack
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-slate-500 transition hover:text-slate-300 md:flex"
      >
        <span>Scroll</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          className="h-6 w-[1px] bg-gradient-to-b from-violet-400/70 to-transparent"
        />
      </a>
    </section>
  );
}