import { useState } from 'react';
import { BookOpen, Calendar, ChevronDown, ExternalLink, FileSearch } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function ResearchExperience() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <section id="research" className="py-12 md:py-16 bg-white border-b border-[#E2E8F0]">
      <div className="mx-auto max-w-[1080px] px-5 sm:px-6">
        <SectionHeader
          eyebrow="Scholarly Work"
          title="Research"
          subtitle="Research focus areas, conference paper presentation, and field enumeration."
        />

        {/* Research Interests Panel */}
        <div className="mb-8 p-5 bg-[#EFF6FF] border border-[#DBEAFE] rounded-lg">
          <h3 className="text-[13.5px] font-semibold text-[#172554] mb-3">
            Research Interests
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
            {PORTFOLIO.researchInterests.map((interest) => (
              <div
                key={interest}
                className="bg-white border border-[#DBEAFE] rounded-md px-3 py-2 text-[13px] font-medium text-[#1E293B] shadow-[0_1px_2px_rgba(23,37,84,0.03)]"
              >
                {interest}
              </div>
            ))}
          </div>
        </div>

        {/* Research Cards: Date/Period FIRST → Title → Role & Venue → Details */}
        <div className="space-y-5">
          {PORTFOLIO.researchExperience.map((item) => {
            const isExpanded = expandedId === item.id;
            const hasSlots = Boolean(item.slots && item.slots.length > 0);
            const Icon =
              item.projectType === 'Conference Paper' ? BookOpen : FileSearch;

            return (
              <article
                key={item.id}
                className="bg-white border border-[#E2E8F0] hover:border-[#93C5FD] rounded-lg p-5 sm:p-6 shadow-[0_1px_3px_rgba(23,37,84,0.04)] hover:shadow-[0_6px_18px_rgba(37,99,235,0.07)] transition-all duration-200"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 mb-2.5">
                  <p className="inline-flex items-center gap-1.5 font-mono text-[12.5px] font-medium text-[#2563EB] tabular-nums">
                    <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{item.dates}</span>
                    <span className="font-sans text-[12px] font-normal text-[#64748B] ml-1">
                      · {item.projectType}
                    </span>
                  </p>

                  {item.externalUrl && (
                    <a
                      href={item.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[12.5px] font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-md transition-colors whitespace-nowrap"
                    >
                      {item.externalLabel || 'Project Website'}
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="hidden sm:flex w-10 h-10 rounded-md bg-[#EFF6FF] border border-[#DBEAFE] items-center justify-center text-[#2563EB] shrink-0 mt-0.5">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-serif text-[1.18rem] sm:text-[1.24rem] font-semibold text-[#172554] leading-snug">
                      “{item.title}”
                    </h3>

                    <p className="text-[14.5px] text-[#475569] mt-1.5">
                      <span className="font-semibold text-[#1E293B]">{item.role}</span>{' '}
                      | {item.venueOrOrg}
                      {item.subVenue ? `, ${item.subVenue}` : ''}
                    </p>

                    {hasSlots && (
                      <div className="mt-4 pt-3.5 border-t border-[#E2E8F0]">
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedId((prev) => (prev === item.id ? null : item.id))
                          }
                          aria-expanded={isExpanded}
                          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#2563EB] hover:text-[#172554] transition-colors cursor-pointer"
                        >
                          <span>
                            {isExpanded
                              ? 'Hide paper details'
                              : 'View abstract & paper details'}
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-150 ${
                              isExpanded ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>

                        {isExpanded && item.slots && (
                          <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#E2E8F0]">
                            {item.slots.map((slot) => (
                              <div
                                key={slot.label}
                                className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-md p-3.5"
                              >
                                <dt className="font-semibold text-[#172554] text-[12.5px]">
                                  {slot.label}
                                </dt>
                                <dd className="text-[13px] text-[#64748B] mt-1 leading-relaxed">
                                  {slot.content ? slot.content : 'Pending addition.'}
                                </dd>
                                {slot.href && (
                                  <a
                                    href={slot.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 text-[12.5px] font-medium text-[#2563EB] hover:text-[#172554] underline mt-1.5"
                                  >
                                    {slot.linkLabel || 'Open link'}
                                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                                  </a>
                                )}
                              </div>
                            ))}
                          </dl>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
