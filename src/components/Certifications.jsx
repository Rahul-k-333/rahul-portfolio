import { useState } from 'react';
import { Award, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react';
import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading.jsx';
import CertificateModal from './CertificateModal.jsx';
import { certifications } from '../data/portfolio.js';

const INITIAL_COUNT = 4;

function CertCard({ cert, onOpen }) {
  return (
    <div className="glass group flex h-full flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-white/20">
      <button
        type="button"
        onClick={() => onOpen(cert)}
        className="relative aspect-[4/3] w-full overflow-hidden border-b border-white/10"
        aria-label={`Preview ${cert.title} certificate`}
      >
        {cert.image ? (
          <img
            src={cert.image}
            alt={`${cert.title} certificate`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div
            className={`grid h-full w-full place-items-center bg-gradient-to-br ${cert.accent}`}
          >
            <Award size={32} className="text-white/60" />
          </div>
        )}
        <span className="absolute inset-0 grid place-items-center bg-ink-950/60 text-xs font-medium text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          Preview
        </span>
      </button>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-sm font-semibold leading-snug text-white">
          {cert.title}
        </h3>
        <p className="mt-1 text-xs font-medium text-violet-300/90">{cert.issuer}</p>
        {cert.date && (
          <p className="mt-1 text-[11px] text-slate-500">{cert.date}</p>
        )}

        <div className="mt-auto pt-5">
          {cert.driveUrl ? (
            <a
              href={cert.driveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-200 transition hover:text-violet-300"
            >
              <ExternalLink size={13} /> View Certificate
            </a>
          ) : (
            <span
              className="inline-flex cursor-not-allowed items-center gap-1.5 text-xs font-semibold text-slate-500"
              title="Certificate link coming soon"
            >
              <ExternalLink size={13} /> Link coming soon
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Certifications() {
  const [selected, setSelected] = useState(null);
  const [showAll, setShowAll] = useState(false);

  const hasMore = certifications.length > INITIAL_COUNT;
  const visible = showAll ? certifications : certifications.slice(0, INITIAL_COUNT);
  const hiddenCount = certifications.length - INITIAL_COUNT;

  return (
    <section id="certifications" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="Certifications"
          title="Continuous learning, verified"
          description="Certifications from industry programs covering databases, AI, web development, and data science."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((cert, i) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.32,
                // Only stagger the first row; extras fade in together → no burst of work
                delay: Math.min(i, INITIAL_COUNT - 1) * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{ willChange: 'transform, opacity' }}
            >
              <CertCard cert={cert} onOpen={setSelected} />
            </motion.div>
          ))}
        </div>

        {hasMore && (
          <div className="mt-10 flex justify-center">
            <motion.button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              whileTap={{ scale: 0.97 }}
              aria-expanded={showAll}
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-slate-200 backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-400/40 hover:bg-white/[0.08] hover:text-white hover:shadow-lg hover:shadow-violet-900/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70"
            >
              <span className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-violet-600/20 via-blue-600/15 to-cyan-500/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

              {showAll ? (
                <>
                  Show Less <ChevronUp size={16} />
                </>
              ) : (
                <>
                  View All <ChevronDown size={16} />
                  <span className="ml-1 rounded-full bg-violet-500/20 px-2 py-0.5 text-[11px] font-semibold text-violet-300">
                    +{hiddenCount}
                  </span>
                </>
              )}
            </motion.button>
          </div>
        )}
      </div>

      <CertificateModal
        certificate={selected}
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
      />
    </section>
  );
}