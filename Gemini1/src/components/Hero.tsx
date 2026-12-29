import { useState } from 'react';
import {
  ArrowRight,
  FileText,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';
import { OrcidIcon } from './OrcidIcon';

interface HeroProps {
  onDownloadCv: () => void;
}

export function Hero({ onDownloadCv }: HeroProps) {
  const [imageError, setImageError] = useState(false);
  const { personal, researchInterests, socialLinks, education } = PORTFOLIO;
  const currentDegree = education[0];

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-[#EFF6FF]/90 via-[#F8FAFC] to-white pt-10 pb-10 md:pt-14 md:pb-14 border-b border-[#E2E8F0]"
    >
      {/* Subtle geometric background accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#DBEAFE]/55 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#BFDBFE] to-transparent"
      />

      <div className="relative mx-auto max-w-[1080px] px-5 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-8 md:gap-12 items-center">
          {/* Left Column: Framed Portrait with subtle blue offset layer */}
          <div className="flex flex-col items-start">
            <div className="relative w-[200px] sm:w-[225px] md:w-full">
              <div
                aria-hidden="true"
                className="absolute -bottom-2.5 -right-2.5 inset-0 rounded-lg bg-[#DBEAFE] border border-[#BFDBFE]"
              />
              <div className="relative aspect-[4/5] bg-white border border-[#E2E8F0] rounded-lg p-1.5 shadow-[0_10px_30px_rgba(23,37,84,0.08)] overflow-hidden">
                <div className="w-full h-full rounded-md overflow-hidden bg-[#EFF6FF]">
                  {!imageError ? (
                    <img
                      src={personal.portraitSrc}
                      alt={personal.portraitAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setImageError(true)}
                      className="w-full h-full object-cover object-[50%_18%] scale-[1.08]"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-[#172554] text-white font-serif text-4xl">
                      {personal.monogram}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Minimal social & academic links beneath portrait */}
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <a
                href={`mailto:${personal.email}`}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[12.5px] font-medium text-[#172554] bg-white border border-[#E2E8F0] hover:border-[#2563EB] hover:text-[#2563EB] rounded-md shadow-[0_1px_2px_rgba(23,37,84,0.03)] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#2563EB]" aria-hidden="true" />
                <span>Email</span>
              </a>

              <a
                href={socialLinks.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[12.5px] font-medium text-[#172554] bg-white border border-[#E2E8F0] hover:border-[#2563EB] hover:text-[#2563EB] rounded-md shadow-[0_1px_2px_rgba(23,37,84,0.03)] transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5 text-[#2563EB]" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>

              {socialLinks.orcid.url ? (
                <a
                  href={socialLinks.orcid.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[12.5px] font-medium text-[#172554] bg-white border border-[#E2E8F0] hover:border-[#2563EB] hover:text-[#2563EB] rounded-md shadow-[0_1px_2px_rgba(23,37,84,0.03)] transition-colors"
                >
                  <OrcidIcon className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span>ORCID</span>
                </a>
              ) : (
                <span
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[12.5px] text-[#64748B] bg-white/80 border border-[#E2E8F0] rounded-md"
                  title="ORCID iD not yet added"
                >
                  <OrcidIcon className="w-3.5 h-3.5 text-[#94A3B8]" />
                  <span>ORCID (pending)</span>
                </span>
              )}
            </div>
          </div>

          {/* Right Column: Name, Identity, Intro, Research Interests, CTAs */}
          <div className="min-w-0">
            <div className="flex items-center gap-2 mb-3">
              <span
                aria-hidden="true"
                className="inline-block h-[3px] w-8 rounded-full bg-[#2563EB]"
              />
              <span className="text-[12.5px] font-semibold tracking-wide text-[#2563EB]">
                Academic &amp; Professional Portfolio
              </span>
            </div>

            <h1 className="font-serif text-[2.35rem] sm:text-[2.85rem] font-semibold tracking-tight text-[#172554] leading-[1.1]">
              {personal.fullName}
            </h1>

            <p className="mt-2 text-[15.5px] sm:text-[16.5px] font-medium text-[#2563EB]">
              {personal.identityLine}
            </p>

            <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13.5px] text-[#64748B]">
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-[#2563EB]" aria-hidden="true" />
                {personal.university}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#2563EB]" aria-hidden="true" />
                {personal.location}
              </span>
            </div>

            <p className="mt-5 text-[15px] text-[#1E293B] leading-[1.75] max-w-[66ch]">
              {personal.heroIntro}
            </p>

            {/* Research Interests structured highlight */}
            <div className="mt-5 p-3.5 bg-white/90 border border-[#DBEAFE] rounded-lg shadow-[0_1px_2px_rgba(23,37,84,0.03)]">
              <p className="text-[13px] leading-relaxed text-[#475569]">
                <span className="font-semibold text-[#172554] mr-1.5">
                  Research Interests:
                </span>
                {researchInterests.join(' · ')}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onDownloadCv}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-[13.5px] font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-md shadow-[0_2px_8px_rgba(37,99,235,0.22)] transition-all cursor-pointer whitespace-nowrap"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                Download CV
              </button>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-[13.5px] font-medium text-[#172554] bg-white border border-[#CBD5E1] hover:border-[#2563EB] hover:text-[#2563EB] rounded-md transition-colors whitespace-nowrap"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                Contact Me
              </a>

              <a
                href="#research"
                className="inline-flex items-center gap-1 px-2 py-2.5 text-[13.5px] font-medium text-[#2563EB] hover:text-[#172554] transition-colors whitespace-nowrap"
              >
                View Research
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Clean Academic Snapshot Strip */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          <div className="bg-white border border-[#E2E8F0] rounded-lg px-4 py-3 shadow-[0_1px_2px_rgba(23,37,84,0.03)]">
            <p className="text-[11.5px] font-medium text-[#64748B]">Institution</p>
            <p className="text-[13.5px] font-semibold text-[#172554] mt-0.5">
              SUST, Sylhet
            </p>
          </div>
          <div className="bg-white border border-[#E2E8F0] rounded-lg px-4 py-3 shadow-[0_1px_2px_rgba(23,37,84,0.03)]">
            <p className="text-[11.5px] font-medium text-[#64748B]">Academic Status</p>
            <p className="text-[13.5px] font-semibold text-[#172554] mt-0.5">
              {currentDegree?.academicStatus || 'Undergraduate'}
            </p>
          </div>
          <div className="bg-white border border-[#E2E8F0] rounded-lg px-4 py-3 shadow-[0_1px_2px_rgba(23,37,84,0.03)]">
            <p className="text-[11.5px] font-medium text-[#64748B]">Current Standing</p>
            <p className="text-[13.5px] font-semibold text-[#172554] font-mono tabular-nums mt-0.5">
              {currentDegree?.gradeLabel}: {currentDegree?.gradeValue}
            </p>
          </div>
          <div className="bg-white border border-[#E2E8F0] rounded-lg px-4 py-3 shadow-[0_1px_2px_rgba(23,37,84,0.03)]">
            <p className="text-[11.5px] font-medium text-[#64748B]">Focus Areas</p>
            <p className="text-[13.5px] font-semibold text-[#172554] mt-0.5">
              Economics, Research &amp; Policy
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
