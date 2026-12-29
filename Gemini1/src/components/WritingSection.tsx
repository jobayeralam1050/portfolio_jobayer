import { Calendar, ExternalLink, Feather, FileText } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function WritingSection() {
  const { writing } = PORTFOLIO;

  return (
    <section id="writing" className="py-12 md:py-16 bg-white border-b border-[#E2E8F0]">
      <div className="mx-auto max-w-[1080px] px-5 sm:px-6">
        <SectionHeader
          eyebrow="Publications & Media"
          title="Writing & Editorial"
          subtitle={writing.intro}
        />

        {/* Editorial & Writing Role Cards — Period FIRST */}
        <div className="mb-8">
          <h3 className="text-[13.5px] font-semibold text-[#172554] mb-3.5">
            Editorial &amp; Writing Roles
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {writing.editorialRoles.map((entry) => (
              <article
                key={`${entry.role}-${entry.organization}`}
                className="bg-white border border-[#E2E8F0] hover:border-[#93C5FD] rounded-lg p-5 shadow-[0_1px_3px_rgba(23,37,84,0.03)] hover:shadow-[0_6px_18px_rgba(37,99,235,0.07)] transition-all duration-200 flex flex-col"
              >
                <p className="inline-flex items-center gap-1.5 font-mono text-[12px] font-medium text-[#2563EB] tabular-nums">
                  <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{entry.period}</span>
                </p>

                <div className="mt-2.5 flex items-start gap-2.5">
                  <div className="w-7 h-7 rounded-md bg-[#EFF6FF] border border-[#DBEAFE] flex items-center justify-center text-[#2563EB] shrink-0 mt-0.5">
                    <Feather className="w-3.5 h-3.5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-serif text-[1.03rem] font-semibold text-[#172554] leading-snug">
                      {entry.role}
                    </h4>
                    <p className="text-[13px] text-[#64748B] mt-0.5 leading-snug">
                      {entry.organization}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Selected Articles & Essays Portfolio Area */}
        <div>
          <h3 className="text-[13.5px] font-semibold text-[#172554] mb-3.5">
            Selected Articles &amp; Essays
          </h3>

          {writing.articles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {writing.articles.map((article) => (
                <article
                  key={article.id}
                  className="bg-white border border-[#E2E8F0] hover:border-[#93C5FD] rounded-lg p-5 shadow-[0_1px_3px_rgba(23,37,84,0.03)] hover:shadow-[0_6px_18px_rgba(37,99,235,0.07)] transition-all duration-200 flex flex-col"
                >
                  <p className="font-mono text-[12px] font-medium text-[#2563EB] tabular-nums">
                    {article.date}
                    <span className="font-sans font-normal text-[#64748B] ml-2">
                      · {article.publication}
                    </span>
                  </p>
                  <h4 className="mt-1.5 font-serif text-[1.08rem] font-semibold text-[#172554] leading-snug">
                    {article.url ? (
                      <a
                        href={article.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-start gap-1.5 hover:text-[#2563EB] transition-colors"
                      >
                        <span>{article.title}</span>
                        <ExternalLink
                          className="w-3.5 h-3.5 mt-1 shrink-0"
                          aria-hidden="true"
                        />
                      </a>
                    ) : (
                      article.title
                    )}
                  </h4>
                  {article.summary && (
                    <p className="text-[13.5px] text-[#64748B] mt-1.5 leading-relaxed">
                      {article.summary}
                    </p>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <div className="bg-[#EFF6FF]/55 border border-[#DBEAFE] rounded-lg p-6 flex items-start gap-3.5">
              <div className="w-9 h-9 rounded-md bg-white border border-[#DBEAFE] flex items-center justify-center text-[#2563EB] shrink-0 mt-0.5">
                <FileText className="w-4.5 h-4.5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-serif text-[1.03rem] font-semibold text-[#172554]">
                  Publication Archive Coming Soon
                </p>
                <p className="text-[13.5px] text-[#64748B] mt-0.5 leading-relaxed">
                  Selected articles, essays, and commentary links will be displayed here
                  as publication cards once archived.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
