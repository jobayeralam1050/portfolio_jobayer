import { PORTFOLIO } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function AboutAndInterests() {
  const { personal, education } = PORTFOLIO;
  const currentDegree = education[0];

  return (
    <section id="about" className="py-12 md:py-16 bg-white border-b border-[#E2E8F0]">
      <div className="mx-auto max-w-[1080px] px-5 sm:px-6">
        <SectionHeader
          eyebrow="Profile"
          title="About"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-8 space-y-4 text-[15px] text-[#1E293B] leading-[1.78]">
            {PORTFOLIO.about.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <aside className="lg:col-span-4 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-5 space-y-3.5">
            <h3 className="font-serif text-[1.05rem] font-semibold text-[#172554] pb-2.5 border-b border-[#E2E8F0]">
              Academic Summary
            </h3>
            <dl className="space-y-3 text-[13.5px]">
              <div>
                <dt className="text-[12px] text-[#64748B]">Program</dt>
                <dd className="font-medium text-[#172554] mt-0.5">
                  {currentDegree?.degree}
                </dd>
              </div>
              <div>
                <dt className="text-[12px] text-[#64748B]">University</dt>
                <dd className="font-medium text-[#172554] mt-0.5">
                  {personal.university}
                </dd>
              </div>
              <div>
                <dt className="text-[12px] text-[#64748B]">Location</dt>
                <dd className="font-medium text-[#172554] mt-0.5">
                  {personal.location}
                </dd>
              </div>
              <div>
                <dt className="text-[12px] text-[#64748B]">Seeking</dt>
                <dd className="font-medium text-[#2563EB] mt-0.5">
                  Scholarships, Graduate Study, Research &amp; Internships
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}
