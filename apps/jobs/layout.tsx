import React, { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { GoldButton } from '@/packages/ui';

export type StudioView =
  | 'landing'
  | 'jobs'
  | 'cockpit'
  | 'briefing'
  | 'media'
  | 'profile'
  | 'studio';

export interface JobsLayoutProps {
  children: React.ReactNode;
  activeView?: StudioView;
  onSelectView?: (view: StudioView, sectionId?: string) => void;
  onApplyClick?: () => void;
}

const NAV_LINKS: Array<{
  id: string;
  label: string;
  view: StudioView;
  sectionId?: string;
}> = [
  { id: 'landing', label: 'Acasă', view: 'landing' },
  { id: 'jobs', label: 'Cariere', view: 'jobs' },
  { id: 'cockpit', label: 'Ecosistem Cockpit', view: 'cockpit' },
  { id: 'briefing', label: 'Post-Shift Briefing', view: 'briefing' },
  { id: 'media', label: 'Media AI', view: 'media' },
  { id: 'profile', label: 'Siguranță', view: 'profile' },
  { id: 'studio', label: 'Dashboard B2B', view: 'studio' },
];

export default function JobsLayout({
  children,
  activeView = 'landing',
  onSelectView,
  onApplyClick,
}: JobsLayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (view: StudioView, sectionId?: string) => {
    setMobileMenuOpen(false);
    if (onSelectView) {
      onSelectView(view, sectionId);
    } else if (sectionId) {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleApplyAction = () => {
    setMobileMenuOpen(false);
    if (onApplyClick) {
      onApplyClick();
    } else if (onSelectView) {
      onSelectView('jobs', 'aplica');
    } else {
      const target = document.getElementById('aplica');
      target?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0A0A0A] text-[#F5F5F5]">
      {/* Single Unified Top Bar: 1 row, 3 clean zones */}
      <header className="sticky top-0 z-40 h-16 border-b border-[#2A2A2A] bg-[#0A0A0A]/90 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-[1360px] items-center justify-between gap-6 px-6 lg:px-10">
          {/* Zone 1: Brand wordmark -> opens studio20.online (Acasă) */}
          <button
            type="button"
            onClick={() => handleNavClick('landing', 'top')}
            className="font-display text-xl xl:text-2xl font-semibold tracking-tight text-[#F5F5F5] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded"
          >
            Studio20 Ecosistem
          </button>

          {/* Zone 2: Ordered single-line navigation links */}
          <nav
            aria-label="Navigație principală"
            className="hidden lg:flex items-center gap-4 xl:gap-6 text-xs xl:text-sm font-medium text-[#A3A3A3]"
          >
            {NAV_LINKS.map((link) => {
              const isCurrent = link.view === activeView;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNavClick(link.view, link.sectionId)}
                  className={[
                    'whitespace-nowrap shrink-0 py-1 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:text-[#D4AF37]',
                    isCurrent
                      ? 'text-[#D4AF37] font-semibold'
                      : 'text-[#A3A3A3] hover:text-[#F5F5F5]',
                  ].join(' ')}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary CTA button + mobile/tablet menu trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <GoldButton
              size="sm"
              onClick={handleApplyAction}
              icon={<ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />}
              className="hidden sm:inline-flex"
            >
              Aplică Aici!
            </GoldButton>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Închide meniul' : 'Deschide meniul'}
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#2A2A2A] bg-[#141414] text-[#F5F5F5] transition-colors hover:border-[#D4AF37]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile/Tablet navigation drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-b border-[#2A2A2A] bg-[#0A0A0A] px-6 py-5">
            <nav aria-label="Meniu mobil" className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => {
                const isCurrent = link.view === activeView;
                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => handleNavClick(link.view, link.sectionId)}
                    className={[
                      'py-2 text-left text-sm font-medium transition-colors',
                      isCurrent
                        ? 'text-[#D4AF37] font-semibold'
                        : 'text-[#A3A3A3] hover:text-[#F5F5F5]',
                    ].join(' ')}
                  >
                    {link.label}
                  </button>
                );
              })}
              <div className="pt-2">
                <GoldButton size="md" fullWidth onClick={handleApplyAction}>
                  Aplică Aici!
                </GoldButton>
              </div>
            </nav>
          </div>
        )}
      </header>

      <main id="top" className="flex-1">
        {children}
      </main>

      {/* Quiet editorial footer */}
      <footer className="border-t border-[#2A2A2A] bg-[#0A0A0A]">
        <div className="mx-auto max-w-[1360px] px-6 py-12 lg:px-10">
          <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
            <div className="max-w-md space-y-2">
              <p className="font-display text-2xl font-semibold text-[#F5F5F5]">
                Studio20 Ecosistem
              </p>
              <p className="text-sm leading-relaxed text-[#A3A3A3]">
                Din anul 2000 · 5 sedii de lux · 100% legal · Confidențialitate protejată (ANSPDCP nr. 0017147).
              </p>
            </div>

            <div className="grid grid-cols-2 gap-x-12 gap-y-3 text-sm sm:grid-cols-3">
              <div className="space-y-2">
                <p className="text-xs font-medium text-[#F5F5F5]">Sedii România</p>
                <ul className="space-y-1.5 text-xs text-[#A3A3A3]">
                  <li>București Unirii</li>
                  <li>Cluj Andrei Mureșanu</li>
                  <li>Pitești Complex Fortuna</li>
                </ul>
              </div>
              <div className="space-y-2">
                <p className="text-xs font-medium text-[#F5F5F5]">Internațional</p>
                <ul className="space-y-1.5 text-xs text-[#A3A3A3]">
                  <li>LA</li>
                  <li>Bogotá</li>
                </ul>
              </div>
              <div className="space-y-2">
                <p className="text-xs font-medium text-[#F5F5F5]">Acces Rapid</p>
                <ul className="space-y-1.5 text-xs text-[#A3A3A3]">
                  <li>
                    <button
                      type="button"
                      onClick={() => handleNavClick('landing', 'top')}
                      className="hover:text-[#D4AF37] transition-colors cursor-pointer"
                    >
                      studio20.online (Acasă)
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => handleNavClick('cockpit')}
                      className="hover:text-[#D4AF37] transition-colors cursor-pointer"
                    >
                      Ecosistem Cockpit
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => handleNavClick('jobs', 'aplica')}
                      className="hover:text-[#D4AF37] transition-colors cursor-pointer"
                    >
                      Aplică Aici!
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-2 border-t border-[#2A2A2A] pt-6 text-xs text-[#A3A3A3] sm:flex-row sm:items-center sm:justify-between">
            <p>© 2000–2026 Studio20 Ecosistem. Toate drepturile rezervate.</p>
            <p>Contracte legale transparente · Conducere: Manager Robert Vanderty</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
