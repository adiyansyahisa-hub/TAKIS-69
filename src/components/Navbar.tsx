import React from 'react';

interface NavbarProps {
  onNavigateHome: () => void;
  onNavigateCatalog: () => void;
  onOpenTutorModal: () => void;
  activeView: 'catalog' | 'workspace';
}

export function Navbar({
  onNavigateHome,
  onNavigateCatalog,
  onOpenTutorModal,
  activeView,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={onNavigateHome}
          className="cursor-pointer whitespace-nowrap shrink-0 text-left text-lg font-bold tracking-tight text-slate-900 transition-colors hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          TAKIS
        </button>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav aria-label="Navigasi utama" className="hidden items-center gap-6 md:flex">
          <button
            type="button"
            onClick={onNavigateHome}
            className={`cursor-pointer whitespace-nowrap shrink-0 text-sm font-medium transition-colors hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
              activeView === 'catalog' ? 'text-slate-900 underline decoration-blue-600 decoration-2 underline-offset-4' : 'text-slate-600'
            }`}
          >
            Beranda
          </button>
          <button
            type="button"
            onClick={onNavigateCatalog}
            className="cursor-pointer whitespace-nowrap shrink-0 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 hover:underline hover:decoration-slate-300 hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Katalog Materi
          </button>
          <a
            href="#struktur-rumpun"
            onClick={(e) => {
              if (activeView === 'workspace') {
                e.preventDefault();
                onNavigateCatalog();
              }
            }}
            className="whitespace-nowrap shrink-0 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 hover:underline hover:decoration-slate-300 hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Rumpun Ilmu
          </a>
          <a
            href="#tentang-takis"
            className="whitespace-nowrap shrink-0 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 hover:underline hover:decoration-slate-300 hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Tentang TAKIS
          </a>
        </nav>

        {/* Zone 3: Single primary CTA */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onOpenTutorModal}
            className="cursor-pointer whitespace-nowrap shrink-0 rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 sm:text-sm"
          >
            Tanya Gemini AI
          </button>
        </div>
      </div>
    </header>
  );
}
