import {
  BarChart3,
  FileSpreadsheet,
  Languages,
  Palette,
  PenLine,
} from 'lucide-react';
import { PORTFOLIO, type SkillGroup } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

function groupIcon(category: SkillGroup['category']) {
  switch (category) {
    case 'Data Analysis':
      return BarChart3;
    case 'Productivity & Research':
      return FileSpreadsheet;
    case 'Design & Media':
      return Palette;
    default:
      return PenLine;
  }
}

function levelSquares(level: SkillGroup['items'][number]['level']): number {
  if (level === 'Advanced') return 3;
  if (level === 'Intermediate') return 2;
  return 1;
}

export function SkillsAndLanguages() {
  return (
    <section id="skills" className="py-12 md:py-16 bg-white border-b border-[#E2E8F0]">
      <div className="mx-auto max-w-[1080px] px-5 sm:px-6">
        <SectionHeader
          eyebrow="Capabilities"
          title="Skills & Languages"
          subtitle="Analytical software, productivity tools, media design, and working languages."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {PORTFOLIO.skills.map((group) => {
            const Icon = groupIcon(group.category);

            return (
              <div
                key={group.category}
                className="bg-white border border-[#E2E8F0] hover:border-[#93C5FD] rounded-lg p-5 shadow-[0_1px_3px_rgba(23,37,84,0.03)] transition-colors"
              >
                <div className="flex items-center gap-2.5 pb-3 border-b border-[#E2E8F0] mb-1">
                  <div className="w-8 h-8 rounded-md bg-[#EFF6FF] border border-[#DBEAFE] flex items-center justify-center text-[#2563EB] shrink-0">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <h3 className="font-serif text-[1.08rem] font-semibold text-[#172554]">
                    {group.category}
                  </h3>
                </div>

                <ul className="divide-y divide-[#E2E8F0]/70">
                  {group.items.map((skill) => {
                    const filled = levelSquares(skill.level);
                    return (
                      <li
                        key={skill.name}
                        className="py-2.5 flex items-center justify-between gap-4 text-[14px]"
                      >
                        <span className="font-medium text-[#1E293B]">{skill.name}</span>
                        <span className="inline-flex items-center gap-2.5 text-[12.5px] text-[#64748B] shrink-0">
                          <span className="inline-flex items-center gap-1" aria-hidden="true">
                            {[1, 2, 3].map((step) => (
                              <span
                                key={step}
                                className={`h-1.5 w-3 rounded-[2px] ${
                                  step <= filled ? 'bg-[#2563EB]' : 'bg-[#DBEAFE]'
                                }`}
                              />
                            ))}
                          </span>
                          <span className="w-[78px] text-right font-medium text-[#475569]">
                            {skill.level}
                          </span>
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Languages Panel */}
        <div
          id="languages"
          className="mt-6 bg-[#EFF6FF]/65 border border-[#DBEAFE] rounded-lg p-5 sm:p-6"
        >
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-8 h-8 rounded-md bg-white border border-[#DBEAFE] flex items-center justify-center text-[#2563EB] shrink-0">
              <Languages className="w-4 h-4" aria-hidden="true" />
            </div>
            <h3 className="font-serif text-[1.12rem] font-semibold text-[#172554]">
              Languages
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {PORTFOLIO.languages.map((lang) => (
              <div
                key={lang.language}
                className="bg-white border border-[#DBEAFE] rounded-md px-4 py-3 shadow-[0_1px_2px_rgba(23,37,84,0.03)]"
              >
                <p className="font-serif font-semibold text-[1rem] text-[#172554]">
                  {lang.language}
                </p>
                <p className="text-[12.5px] text-[#64748B] mt-0.5 leading-snug">
                  {lang.proficiency}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
