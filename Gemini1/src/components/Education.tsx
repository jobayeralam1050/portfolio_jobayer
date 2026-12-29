import { Calendar, GraduationCap, MapPin } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function Education() {
  return (
    <section
      id="education"
      className="py-12 md:py-16 bg-[#F8FAFC] border-b border-[#E2E8F0]"
    >
      <div className="mx-auto max-w-[1080px] px-5 sm:px-6">
        <SectionHeader
          eyebrow="Academic Background"
          title="Education"
          subtitle="Chronological academic credentials and current standing."
        />

        {/* Vertical blue timeline paired with refined academic cards */}
        <ol className="relative space-y-5 before:absolute before:left-[9px] before:top-4 before:bottom-4 before:w-[2px] before:bg-[#DBEAFE]">
          {PORTFOLIO.education.map((edu) => (
            <li key={edu.id} className="relative pl-9 sm:pl-10">
              {/* Timeline node */}
              <span
                aria-hidden="true"
                className={`absolute left-0 top-6 h-5 w-5 rounded-full border-2 flex items-center justify-center bg-white ${
                  edu.inProgress ? 'border-[#2563EB]' : 'border-[#93C5FD]'
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    edu.inProgress ? 'bg-[#2563EB]' : 'bg-[#60A5FA]'
                  }`}
                />
              </span>

              <div className="bg-white border border-[#E2E8F0] hover:border-[#93C5FD] rounded-lg p-5 sm:p-6 shadow-[0_1px_3px_rgba(23,37,84,0.04)] hover:shadow-[0_6px_18px_rgba(37,99,235,0.07)] transition-all duration-200">
                {/* 1. Time Period / Status FIRST */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                  <p className="inline-flex items-center gap-1.5 font-mono text-[12.5px] font-medium text-[#2563EB] tabular-nums">
                    <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{edu.period}</span>
                    {edu.inProgress && (
                      <span className="font-sans text-[12px] font-normal text-[#64748B] ml-1">
                        · In Progress
                      </span>
                    )}
                  </p>

                  <span className="font-mono text-[12.5px] font-semibold text-[#172554] bg-[#EFF6FF] border border-[#DBEAFE] rounded-md px-2.5 py-1 tabular-nums">
                    {edu.gradeLabel}: {edu.gradeValue}
                  </span>
                </div>

                {/* 2. Degree / Qualification */}
                <div className="flex items-start gap-3">
                  <div className="hidden sm:flex w-9 h-9 rounded-md bg-[#EFF6FF] border border-[#DBEAFE] items-center justify-center text-[#2563EB] shrink-0 mt-0.5">
                    <GraduationCap className="w-4.5 h-4.5" aria-hidden="true" />
                  </div>

                  <div className="min-w-0">
                    <h3 className="font-serif text-[1.18rem] font-semibold text-[#172554] leading-snug">
                      {edu.degree}
                    </h3>

                    {/* 3. Institution & Location */}
                    <p className="mt-1 text-[14.5px] font-medium text-[#1E293B]">
                      {edu.institution}
                    </p>

                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-[#64748B]">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#94A3B8]" aria-hidden="true" />
                        {edu.location}
                      </span>
                      {edu.academicStatus && (
                        <>
                          <span aria-hidden="true" className="text-[#CBD5E1]">
                            ·
                          </span>
                          <span>{edu.academicStatus}</span>
                        </>
                      )}
                    </div>

                    {edu.notes && (
                      <p className="mt-2 text-[13.5px] text-[#64748B] leading-relaxed">
                        {edu.notes}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
