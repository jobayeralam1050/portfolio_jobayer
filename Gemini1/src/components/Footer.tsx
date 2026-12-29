import { ArrowUp, Facebook, Linkedin, Mail, Youtube } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';
import { OrcidIcon } from './OrcidIcon';

export function Footer() {
  const { personal, socialLinks } = PORTFOLIO;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#172554] text-white py-10">
      <div className="mx-auto max-w-[1080px] px-5 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 pb-7 border-b border-white/15">
          <div>
            <p className="font-serif text-[1.35rem] font-semibold tracking-tight text-white">
              {personal.fullName}
            </p>
            <p className="text-[13px] text-[#DBEAFE]/90 mt-1">
              Economics Undergraduate · {personal.universityShort}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 text-[13px]">
            <a
              href={socialLinks.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/10 hover:bg-[#2563EB] text-white transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
              LinkedIn
            </a>

            {socialLinks.orcid.url ? (
              <a
                href={socialLinks.orcid.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/10 hover:bg-[#2563EB] text-white transition-colors"
              >
                <OrcidIcon className="w-3.5 h-3.5" />
                ORCID
              </a>
            ) : (
              <span
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/5 text-white/60"
                title="ORCID iD not yet added"
              >
                <OrcidIcon className="w-3.5 h-3.5" />
                ORCID
              </span>
            )}

            {socialLinks.facebook.url && (
              <a
                href={socialLinks.facebook.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/10 hover:bg-[#2563EB] text-white transition-colors"
              >
                <Facebook className="w-3.5 h-3.5" aria-hidden="true" />
                Facebook
              </a>
            )}

            {socialLinks.youtube.url && (
              <a
                href={socialLinks.youtube.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/10 hover:bg-[#2563EB] text-white transition-colors"
              >
                <Youtube className="w-3.5 h-3.5" aria-hidden="true" />
                YouTube
              </a>
            )}

            <a
              href={`mailto:${personal.email}`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/10 hover:bg-[#2563EB] text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              Email
            </a>

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-white/20 hover:bg-white/10 text-white transition-colors cursor-pointer"
            >
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
              Top
            </button>
          </div>
        </div>

        <div className="pt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-[12px] text-[#BFDBFE]/80">
          <p>
            © {currentYear} {personal.fullName}. All rights reserved.
          </p>
          <p>{personal.email}</p>
        </div>
      </div>
    </footer>
  );
}
