import { type FormEvent, useState } from 'react';
import {
  Check,
  Copy,
  Facebook,
  FileText,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  Youtube,
} from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';
import { OrcidIcon } from './OrcidIcon';
import { SectionHeader } from './SectionHeader';

interface ContactSectionProps {
  onDownloadCv: () => void;
}

export function ContactSection({ onDownloadCv }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [draftOpened, setDraftOpened] = useState(false);

  const { personal, socialLinks } = PORTFOLIO;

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

  const handleComposeSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanSubject = subject.trim() || 'Academic / Professional Inquiry';
    const body = [
      message.trim(),
      senderName.trim() ? `\n\nBest regards,\n${senderName.trim()}` : '',
    ]
      .filter(Boolean)
      .join('');

    window.location.href = `mailto:${personal.email}?subject=${encodeURIComponent(
      cleanSubject
    )}&body=${encodeURIComponent(body)}`;
    setDraftOpened(true);
    window.setTimeout(() => setDraftOpened(false), 4000);
  };

  return (
    <section
      id="contact"
      className="py-12 md:py-16 bg-gradient-to-b from-[#F8FAFC] to-[#EFF6FF]/65"
    >
      <div className="mx-auto max-w-[1080px] px-5 sm:px-6">
        <SectionHeader
          eyebrow="Get in Touch"
          title="Contact"
          subtitle="For graduate school inquiries, scholarships, research collaborations, or internship opportunities."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Contact Information Panel */}
          <div className="lg:col-span-5 bg-white border border-[#E2E8F0] rounded-lg p-6 shadow-[0_1px_3px_rgba(23,37,84,0.04)] space-y-4">
            <h3 className="font-serif text-[1.2rem] font-semibold text-[#172554] pb-3 border-b border-[#E2E8F0]">
              Direct Contact
            </h3>

            <div className="space-y-3.5 text-[14px]">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-md bg-[#EFF6FF] border border-[#DBEAFE] flex items-center justify-center text-[#2563EB] shrink-0">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="text-[#1E293B]">
                  <p className="font-medium leading-snug">{personal.university}</p>
                  <p className="text-[13px] text-[#64748B] mt-0.5">{personal.location}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-md bg-[#EFF6FF] border border-[#DBEAFE] flex items-center justify-center text-[#2563EB] shrink-0">
                  <Phone className="w-4 h-4" aria-hidden="true" />
                </div>
                <a
                  href={personal.phoneHref}
                  className="tabular-nums font-medium text-[#1E293B] hover:text-[#2563EB] transition-colors"
                >
                  {personal.phoneDisplay}
                </a>
              </div>

              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-md bg-[#EFF6FF] border border-[#DBEAFE] flex items-center justify-center text-[#2563EB] shrink-0">
                    <Mail className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <a
                    href={`mailto:${personal.email}`}
                    className="break-all font-medium text-[#1E293B] hover:text-[#2563EB] transition-colors text-[13.5px]"
                  >
                    {personal.email}
                  </a>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-[11.5px] font-medium text-[#172554] bg-[#F8FAFC] hover:bg-[#EFF6FF] border border-[#E2E8F0] hover:border-[#93C5FD] rounded-md shrink-0 cursor-pointer transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3 h-3 text-[#2563EB]" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-md bg-[#EFF6FF] border border-[#DBEAFE] flex items-center justify-center text-[#2563EB] shrink-0">
                  <Linkedin className="w-4 h-4" aria-hidden="true" />
                </div>
                <a
                  href={socialLinks.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#1E293B] hover:text-[#2563EB] hover:underline break-all text-[13.5px]"
                >
                  {socialLinks.linkedin.label}
                </a>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-md bg-[#EFF6FF] border border-[#DBEAFE] flex items-center justify-center text-[#2563EB] shrink-0">
                  <OrcidIcon className="w-4 h-4" />
                </div>
                {socialLinks.orcid.url ? (
                  <a
                    href={socialLinks.orcid.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-[13px] tabular-nums text-[#1E293B] hover:text-[#2563EB] hover:underline break-all"
                  >
                    {socialLinks.orcid.id || socialLinks.orcid.url}
                  </a>
                ) : (
                  <span className="text-[#64748B] text-[13.5px]">
                    {socialLinks.orcid.placeholderLabel}
                  </span>
                )}
              </div>

              {socialLinks.facebook.url && (
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-md bg-[#EFF6FF] border border-[#DBEAFE] flex items-center justify-center text-[#2563EB] shrink-0">
                    <Facebook className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <a
                    href={socialLinks.facebook.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#1E293B] hover:text-[#2563EB] hover:underline break-all text-[13.5px]"
                  >
                    {socialLinks.facebook.label}
                  </a>
                </div>
              )}

              {socialLinks.youtube.url && (
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-md bg-[#EFF6FF] border border-[#DBEAFE] flex items-center justify-center text-[#2563EB] shrink-0">
                    <Youtube className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <a
                    href={socialLinks.youtube.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#1E293B] hover:text-[#2563EB] hover:underline break-all text-[13.5px]"
                  >
                    {socialLinks.youtube.label}
                  </a>
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-[#E2E8F0] flex flex-wrap items-center gap-2.5">
              <a
                href={`mailto:${personal.email}`}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-[13px] font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-md transition-colors"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                Email Me
              </a>
              <button
                type="button"
                onClick={onDownloadCv}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-[13px] font-medium text-[#172554] bg-white border border-[#CBD5E1] hover:border-[#2563EB] hover:text-[#2563EB] rounded-md transition-colors cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                Download CV
              </button>
            </div>
          </div>

          {/* Message Composer Card */}
          <div className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-lg p-6 shadow-[0_1px_3px_rgba(23,37,84,0.04)]">
            <h3 className="font-serif text-[1.2rem] font-semibold text-[#172554] mb-1">
              Send a Message
            </h3>
            <p className="text-[13.5px] text-[#64748B] mb-5">
              Compose your note below to open it directly in your email application.
            </p>

            <form onSubmit={handleComposeSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[12.5px] font-medium text-[#172554] mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Your name or affiliation"
                    className="w-full px-3.5 py-2.5 text-[13.5px] bg-[#F8FAFC] border border-[#CBD5E1] rounded-md text-[#1E293B] placeholder:text-[#94A3B8] focus:bg-white focus:border-[#2563EB] focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-[12.5px] font-medium text-[#172554] mb-1.5"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g., Research Collaboration"
                    className="w-full px-3.5 py-2.5 text-[13.5px] bg-[#F8FAFC] border border-[#CBD5E1] rounded-md text-[#1E293B] placeholder:text-[#94A3B8] focus:bg-white focus:border-[#2563EB] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[12.5px] font-medium text-[#172554] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message here..."
                  className="w-full px-3.5 py-2.5 text-[13.5px] bg-[#F8FAFC] border border-[#CBD5E1] rounded-md text-[#1E293B] placeholder:text-[#94A3B8] focus:bg-white focus:border-[#2563EB] focus:outline-none resize-y transition-colors"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-[13.5px] font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-md shadow-[0_2px_8px_rgba(37,99,235,0.2)] transition-colors cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                  Open in Email App
                </button>
                {draftOpened && (
                  <span className="text-[12.5px] font-medium text-[#2563EB]">
                    Draft prepared for your email client.
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
