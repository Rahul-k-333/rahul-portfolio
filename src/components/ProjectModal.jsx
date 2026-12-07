import { ExternalLink, Github, CheckCircle2 } from 'lucide-react';
import Modal from './Modal.jsx';

export default function ProjectModal({ project, open, onClose }) {
  if (!project) return null;

  return (
    <Modal open={open} onClose={onClose} labelledBy="project-modal-title">
      <div className="p-6 sm:p-8">
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.title} preview`}
            className="mb-6 aspect-video w-full rounded-xl border border-white/10 object-cover"
          />
        ) : (
          <div
            className={`mb-6 grid aspect-video w-full place-items-center rounded-xl border border-white/10 bg-gradient-to-br ${project.gradient}`}
          >
            <span className="font-display text-3xl font-bold tracking-wider text-white/80">
              {project.short}
            </span>
          </div>
        )}

        <h3
          id="project-modal-title"
          className="font-display text-2xl font-semibold text-white"
        >
          {project.title}
        </h3>
        <p className="mt-1 text-sm font-medium text-violet-300">{project.subtitle}</p>

        <p className="mt-4 leading-relaxed text-slate-400">{project.description}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-slate-300"
            >
              {t}
            </span>
          ))}
        </div>

        <h4 className="mt-7 text-sm font-semibold uppercase tracking-wider text-slate-300">
          Key Features
        </h4>
        <ul className="mt-3 space-y-2.5">
          {project.features.map((f) => (
            <li key={f} className="flex gap-2.5 text-sm text-slate-400">
              <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-400/80" />
              <span className="leading-relaxed">{f}</span>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap gap-3">
          {project.repo ? (
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              <Github size={16} /> View Repository
            </a>
          ) : (
            <span
              className="btn-ghost cursor-not-allowed opacity-50"
              title="Repository link coming soon"
            >
              <Github size={16} /> Repository coming soon
            </span>
          )}

          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <ExternalLink size={16} /> Live Demo
            </a>
          )}
        </div>
      </div>
    </Modal>
  );
}