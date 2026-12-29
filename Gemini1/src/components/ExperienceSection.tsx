import { Briefcase, Calendar, Users } from 'lucide-react';
import { PORTFOLIO, resolveRoleStatus } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

function statusText(status: ReturnType<typeof resolveRoleStatus>): string | null {
  switch (status) {
    case 'upcoming':
      return 'Upcoming · Starts Jan 2027';
    case 'current':
      return 'Current';
    default:
      return null;
  }
}

export function ExperienceSection() {
  return (
    <>
      {/* Professional Experience: Blue Timeline + Structured Cards */}
      <section
        id="experience"
        className="py-12 md:py-16 bg-[#F8FAFC] border-b border-[#E2E8F0]"
      >
        <div className="mx-auto max-w-[1080px] px-5 sm:px-6">
          <SectionHeader
            eyebrow="Career"
            title="Professional Experience"
            subtitle="Editorial, journalism, and remote content positions."
          />

          <ol className="relative space-y-4 before:absolute before:left-[9px] before:top-4 before:bottom-4 before:w-[2px] before:bg-[#DBEAFE]">
            {PORTFOLIO.professionalExperience.map((role) => {
              const resolved = resolveRoleStatus(role);
              const badge = statusText(resolved);
              const isCurrent = resolved === 'current';

              return (
                <li key={role.id} className="relative pl-9 sm:pl-10">
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-6 h-5 w-5 rounded-full border-2 flex items-center justify-center bg-white ${
                      isCurrent ? 'border-[#2563EB]' : 'border-[#93C5FD]'
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isCurrent ? 'bg-[#2563EB]' : 'bg-[#60A5FA]'
                      }`}
                    />
                  </span>

                  <article className="bg-white border border-[#E2E8F0] hover:border-[#93C5FD] rounded-lg p-5 shadow-[0_1px_3px_rgba(23,37,84,0.04)] hover:shadow-[0_6px_18px_rgba(37,99,235,0.07)] transition-all duration-200">
                    <p className="inline-flex items-center gap-1.5 font-mono text-[12.5px] font-medium text-[#2563EB] tabular-nums">
                      <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{role.period}</span>
                      {badge && (
                        <span className="font-sans text-[12px] font-normal text-[#64748B] ml-1">
                          · {badge}
                        </span>
                      )}
                    </p>

                    <div className="mt-2 flex items-start gap-3">
                      <div className="hidden sm:flex w-9 h-9 rounded-md bg-[#EFF6FF] border border-[#DBEAFE] items-center justify-center text-[#2563EB] shrink-0 mt-0.5">
                        <Briefcase className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-serif text-[1.12rem] font-semibold text-[#172554] leading-snug">
                          {role.title}
                        </h3>
                        <p className="text-[14px] font-medium text-[#475569] mt-0.5">
                          {role.organization}
                          {role.organizationNote && (
                            <span className="font-normal text-[#64748B]">
                              {' '}
                              ({role.organizationNote})
                            </span>
                          )}
                        </p>
                        {role.description && (
                          <p className="mt-2 text-[14px] text-[#64748B] leading-relaxed max-w-[68ch]">
                            {role.description}
                          </p>
                        )}
                      </div>
                    </div>
                  </article>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Leadership & Organizational Experience: Polished 2-column Card Grid */}
      <section
        id="leadership"
        className="py-12 md:py-16 bg-white border-b border-[#E2E8F0]"
      >
        <div className="mx-auto max-w-[1080px] px-5 sm:px-6">
          <SectionHeader
            eyebrow="Student Governance"
            title="Leadership & Organizational Experience"
            subtitle="Executive positions, campus networks, and student organizations."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {PORTFOLIO.leadershipExperience.map((role) => {
              const resolved = resolveRoleStatus(role);
              const isUpcoming = resolved === 'upcoming';
              const badge = statusText(resolved);

              return (
                <article
                  key={role.id}
                  className={`rounded-lg p-5 border transition-all duration-200 shadow-[0_1px_3px_rgba(23,37,84,0.03)] hover:shadow-[0_6px_18px_rgba(37,99,235,0.07)] ${
                    isUpcoming
                      ? 'bg-[#EFF6FF]/55 border-[#BFDBFE] hover:border-[#2563EB]'
                      : 'bg-white border-[#E2E8F0] hover:border-[#93C5FD]'
                  }`}
                >
                  <p className="inline-flex flex-wrap items-center gap-1.5 font-mono text-[12px] font-medium text-[#2563EB] tabular-nums">
                    <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{role.period}</span>
                    {badge && (
                      <span
                        className={`font-sans text-[12px] ml-1 ${
                          isUpcoming
                            ? 'font-semibold text-[#1D4ED8]'
                            : 'font-normal text-[#64748B]'
                        }`}
                      >
                        · {badge}
                      </span>
                    )}
                  </p>

                  <div className="mt-2.5 flex items-start gap-3">
                    <div className="w-8 h-8 rounded-md bg-[#EFF6FF] border border-[#DBEAFE] flex items-center justify-center text-[#2563EB] shrink-0 mt-0.5">
                      <Users className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-serif text-[1.06rem] font-semibold text-[#172554] leading-snug">
                        {role.title}
                      </h3>
                      <p className="text-[13.5px] text-[#475569] mt-0.5 leading-snug">
                        {role.organization}
                      </p>
                      {role.description && (
                        <p className="mt-1.5 text-[13.5px] text-[#64748B] leading-relaxed">
                          {role.description}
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
    </>
  );
}
