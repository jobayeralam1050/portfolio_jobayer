import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { PORTFOLIO, type NavItem } from '../data/portfolio';

interface NavbarProps {
  activeSection: string;
}

export function Navbar({ activeSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  const isNavItemActive = (item: NavItem) => {
    if (activeSection === item.id) return true;
    return Boolean(item.children?.some((child) => child.id === activeSection));
  };

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-[#E2E8F0] shadow-[0_1px_8px_rgba(23,37,84,0.05)]'
          : 'bg-white border-b border-[#E2E8F0]'
      }`}
    >
      <div className="mx-auto max-w-[1080px] px-5 sm:px-6 h-16 flex items-center justify-between gap-6">
        {/* Brand Wordmark */}
        <a
          href="#home"
          className="font-serif text-[1.22rem] font-semibold tracking-tight text-[#172554] hover:text-[#2563EB] transition-colors whitespace-nowrap shrink-0"
        >
          {PORTFOLIO.personal.fullName}
        </a>

        {/* Clean Single-Row Academic Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-5 text-[13px] font-medium"
        >
          {PORTFOLIO.navItems.map((item) => {
            const active = isNavItemActive(item);

            if (item.children && item.children.length > 0) {
              const isOpen = openDropdown === item.id;
              return (
                <div
                  key={item.id}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.id)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenDropdown(isOpen ? null : item.id)}
                    className={`relative inline-flex items-center gap-1 py-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      active
                        ? 'text-[#2563EB] font-semibold'
                        : 'text-[#475569] hover:text-[#172554]'
                    }`}
                  >
                    {item.label}
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-[#2563EB]' : 'text-[#94A3B8]'
                      }`}
                      aria-hidden="true"
                    />
                    {active && (
                      <span
                        aria-hidden="true"
                        className="absolute left-0 right-0 -bottom-[1px] h-[2px] rounded-full bg-[#2563EB]"
                      />
                    )}
                  </button>

                  {isOpen && (
                    <div className="absolute left-0 top-full pt-2 w-60 z-50">
                      <div className="bg-white border border-[#E2E8F0] rounded-lg shadow-[0_10px_28px_rgba(23,37,84,0.08)] py-1.5">
                        {item.children.map((child) => (
                          <a
                            key={child.id}
                            href={`#${child.id}`}
                            onClick={() => setOpenDropdown(null)}
                            className={`block px-4 py-2 text-[13px] transition-colors ${
                              activeSection === child.id
                                ? 'text-[#2563EB] font-semibold bg-[#EFF6FF]'
                                : 'text-[#475569] hover:text-[#172554] hover:bg-[#F8FAFC]'
                            }`}
                          >
                            {child.label}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative py-1.5 whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'text-[#2563EB] font-semibold'
                    : 'text-[#475569] hover:text-[#172554]'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-[1px] h-[2px] rounded-full bg-[#2563EB]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-menu"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-md text-[#172554] border border-[#E2E8F0] bg-[#F8FAFC] hover:bg-[#EFF6FF] hover:border-[#BFDBFE] transition-colors cursor-pointer"
        >
          {mobileOpen ? (
            <X className="w-4.5 h-4.5" aria-hidden="true" />
          ) : (
            <Menu className="w-4.5 h-4.5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Full Section Menu */}
      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="lg:hidden border-t border-[#E2E8F0] bg-white shadow-sm"
        >
          <nav
            aria-label="Mobile navigation"
            className="mx-auto max-w-[1080px] px-5 sm:px-6 py-3 grid grid-cols-2 gap-x-6"
          >
            {PORTFOLIO.allSections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                onClick={() => setMobileOpen(false)}
                className={`py-2.5 text-sm border-b border-[#E2E8F0]/70 transition-colors ${
                  activeSection === section.id
                    ? 'text-[#2563EB] font-semibold'
                    : 'text-[#475569] hover:text-[#172554]'
                }`}
              >
                {section.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
