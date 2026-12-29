import {
  Award,
  Calendar,
  HeartHandshake,
  Mic,
  Presentation,
  Trophy,
} from 'lucide-react';
import { PORTFOLIO, resolveRoleStatus, type AchievementItem } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

function achievementIcon(category: AchievementItem['category']) {
  switch (category) {
    case 'Economics & Academic':
      return Award;
    case 'Debate':
      return Mic;
    default:
      return Trophy;
  }
}

export function ActivitiesAndHonors() {
  return (
    <>
      {/* Conferences, Workshops & Training */}
      <section
        id="activities"
        className="py-12 md:py-16 bg-[#F8FAFC] border-b border-[#E2E8F0]"
      >
        <div className="mx-auto max-w-[1080px] px-5 sm:px-6">
          <SectionHeader
            eyebrow="Participation & Speaking"
            title="Conferences, Workshops & Training"
            subtitle="Training sessions, speaking engagements, anchoring, and conference participation."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {PORTFOLIO.conferencesAndWorkshops.map((item) => {
              const resolved = resolveRoleStatus(item);
              const isUpcoming = resolved === 'upcoming';

              return (
                <article
                  key={item.id}
                  className={`rounded-lg p-5 border transition-all duration-200 shadow-[0_1px_3px_rgba(23,37,84,0.03)] hover:shadow-[0_6px_18px_rgba(37,99,235,0.07)] ${
                    isUpcoming
                      ? 'bg-[#EFF6FF]/60 border-[#BFDBFE] hover:border-[#2563EB]'
                      : 'bg-white border-[#E2E8F0] hover:border-[#93C5FD]'
                  }`}
                >
                  <p className="inline-flex flex-wrap items-center gap-1.5 font-mono text-[12px] font-medium text-[#2563EB] tabular-nums">
                    <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{item.yearLabel ? item.yearLabel : 'Date not specified'}</span>
                    {isUpcoming && (
                      <span className="font-sans font-semibold text-[#1D4ED8] ml-1">
                        · Upcoming
                      </span>
                    )}
                    <span className="font-sans font-medium text-[#64748B] ml-1">
                      · {item.role}
                    </span>
                  </p>

                  <div className="mt-2.5 flex items-start gap-3">
                    <div className="w-8 h-8 rounded-md bg-[#EFF6FF] border border-[#DBEAFE] flex items-center justify-center text-[#2563EB] shrink-0 mt-0.5">
                      <Presentation className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-serif text-[1.04rem] font-semibold text-[#172554] leading-snug">
                        {item.title}
                      </h3>
                      {item.organizerOrContext && (
                        <p className="text-[13px] text-[#64748B] mt-1 leading-relaxed">
                          {item.organizerOrContext}
                        </p>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Awards & Achievements */}
      <section
        id="achievements"
        className="py-12 md:py-16 bg-white border-b border-[#E2E8F0]"
      >
        <div className="mx-auto max-w-[1080px] px-5 sm:px-6">
          <SectionHeader
            eyebrow="Honors"
            title="Awards & Achievements"
            subtitle="Recognition across economics olympiads, debate, and university athletics."
          />

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {PORTFOLIO.achievements.map((award) => {
              const Icon = achievementIcon(award.category);
              return (
                <li
                  key={award.id}
                  className="bg-white border border-[#E2E8F0] hover:border-[#93C5FD] rounded-lg p-5 shadow-[0_1px_3px_rgba(23,37,84,0.03)] hover:shadow-[0_6px_18px_rgba(37,99,235,0.07)] transition-all duration-200 flex items-start gap-3.5"
                >
                  <div className="w-9 h-9 rounded-md bg-[#EFF6FF] border border-[#DBEAFE] flex items-center justify-center text-[#2563EB] shrink-0 mt-0.5">
                    <Icon className="w-4.5 h-4.5" aria-hidden="true" />
                  </div>

                  <div className="min-w-0">
                    <p className="font-mono text-[12px] font-medium text-[#2563EB] tabular-nums">
                      {award.year ? award.year : 'Year not specified'}
                      <span className="font-sans font-normal text-[#64748B] ml-1.5">
                        · {award.category}
                      </span>
                    </p>
                    <h3 className="mt-1 font-serif text-[1.06rem] font-semibold text-[#172554] leading-snug">
                      {award.distinction}
                    </h3>
                    <p className="text-[13.5px] text-[#475569] mt-0.5 leading-snug">
                      {award.title}
                      {award.organizationOrEvent ? `, ${award.organizationOrEvent}` : ''}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Volunteering & Event Organization */}
      <section
        id="volunteering"
        className="py-12 md:py-16 bg-[#F8FAFC] border-b border-[#E2E8F0]"
      >
        <div className="mx-auto max-w-[1080px] px-5 sm:px-6">
          <SectionHeader
            eyebrow="Community Service"
            title="Volunteering & Event Organization"
            subtitle="Running events, national olympiads, and campus ambassadorship."
          />

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {PORTFOLIO.volunteering.map((item) => (
              <li
                key={item.id}
                className="bg-white border border-[#E2E8F0] hover:border-[#93C5FD] rounded-lg p-5 shadow-[0_1px_3px_rgba(23,37,84,0.03)] hover:shadow-[0_6px_18px_rgba(37,99,235,0.07)] transition-all duration-200 flex items-start gap-3.5"
              >
                <div className="w-9 h-9 rounded-md bg-[#EFF6FF] border border-[#DBEAFE] flex items-center justify-center text-[#2563EB] shrink-0 mt-0.5">
                  <HeartHandshake className="w-4.5 h-4.5" aria-hidden="true" />
                </div>

                <div className="min-w-0">
                  <p className="font-mono text-[12px] font-medium text-[#2563EB] tabular-nums">
                    {item.periodDisplay}
                    <span className="font-sans font-medium text-[#64748B] ml-1.5">
                      · {item.role}
                    </span>
                  </p>
                  <h3 className="mt-1 font-serif text-[1.06rem] font-semibold text-[#172554] leading-snug">
                    {item.event}
                  </h3>

                  {item.timelineNotes && (
                    <p className="mt-1 text-[12.5px] text-[#64748B]">
                      {item.timelineNotes.map((note, idx) => (
                        <span
                          key={note.label}
                          className={
                            note.status === 'upcoming'
                              ? 'font-semibold text-[#2563EB]'
                              : ''
                          }
                        >
                          {idx > 0 && <span className="mx-2 text-[#CBD5E1]">/</span>}
                          {note.label}
                        </span>
                      ))}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
