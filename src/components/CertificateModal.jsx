import { ExternalLink, Award } from 'lucide-react';
import Modal from './Modal.jsx';

export default function CertificateModal({ certificate, open, onClose }) {
  if (!certificate) return null;

  return (
    <Modal open={open} onClose={onClose} labelledBy="certificate-modal-title">
      <div className="p-6 sm:p-8">
        {certificate.image ? (
          <img
            src={certificate.image}
            alt={`${certificate.title} certificate`}
            className="w-full rounded-xl border border-white/10 object-contain"
          />
        ) : (
          <div className="grid aspect-[4/3] w-full place-items-center rounded-xl border border-dashed border-white/15 bg-white/[0.03]">
            <div className="text-center">
              <Award size={36} className="mx-auto text-slate-500" />
              <p className="mt-3 text-sm text-slate-500">Certificate preview coming soon</p>
            </div>
          </div>
        )}

        <h3
          id="certificate-modal-title"
          className="mt-6 font-display text-xl font-semibold text-white"
        >
          {certificate.title}
        </h3>
        <p className="mt-1 text-sm font-medium text-violet-300">{certificate.issuer}</p>

        <div className="mt-6">
          {certificate.driveUrl ? (
            <a
              href={certificate.driveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <ExternalLink size={16} /> Open in Google Drive
            </a>
          ) : (
            <span
              className="btn-ghost cursor-not-allowed opacity-50"
              title="Certificate link coming soon"
            >
              <ExternalLink size={16} /> Link coming soon
            </span>
          )}
        </div>
      </div>
    </Modal>
  );
}