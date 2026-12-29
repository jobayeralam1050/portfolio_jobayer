import { useEffect, useState } from 'react';
import { Check, Copy, FileText, Mail, X } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';

interface CvModalProps {
  open: boolean;
  onClose: () => void;
}

export function CvModal({ open, onClose }: CvModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = originalOverflow;
      document.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const { personal, cv } = PORTFOLIO;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      const input = document.createElement('input');
      input.value = personal.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      className="fixed inset-0 z-50 bg-[#172554]/75 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="animate-modal-enter w-full max-w-md bg-white rounded-lg border border-[#E2E8F0] shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-[#E2E8F0] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-[#172554]">
            <FileText className="w-4 h-4 text-[#2563EB]" aria-hidden="true" />
            <h3 id="cv-modal-title" className="font-serif text-lg font-semibold">
              Curriculum Vitae (PDF)
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="w-8 h-8 inline-flex items-center justify-center rounded-md text-[#4E5B6B] hover:text-[#172B46] hover:bg-[#F8F9FA] cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <p className="text-sm text-[#4E5B6B] leading-relaxed">
            The downloadable PDF version of {personal.fullName}’s CV is currently
            being finalized and has not yet been uploaded to this site. You may
            request the latest copy directly via email.
          </p>

          <div className="p-3.5 bg-[#EFF6FF] border border-[#DBEAFE] rounded-md text-xs text-[#475569] space-y-1">
            <p className="font-semibold text-[#172554]">Configured PDF Path</p>
            <p className="font-mono break-all">public{cv.url}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            <a
              href={`mailto:${personal.email}?subject=${encodeURIComponent(
                `Request for CV — ${personal.fullName}`
              )}`}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-md transition-colors"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              Request CV via Email
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-[#172554] bg-white border border-[#CBD5E1] hover:border-[#2563EB] hover:text-[#2563EB] rounded-md transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#2563EB]" aria-hidden="true" />
                  Email Copied
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  Copy Email
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
