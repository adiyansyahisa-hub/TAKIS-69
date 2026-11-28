import React, { useMemo, useState } from 'react';
import { X } from 'lucide-react';
import { MATERI78_MODULES, type CategoryKey, type MateriTopic } from './data/materi78Catalog.ts';
import {
  filterCatalog,
  findTopicById,
  getAdjacentTopics,
  getCatalogTotals,
  getSubjectSummaries,
} from './utils/catalogHelpers.ts';
import { Navbar } from './components/Navbar.tsx';
import { HeroSection } from './components/HeroSection.tsx';
import { CatalogSection } from './components/CatalogSection.tsx';
import { StudyWorkspace } from './components/StudyWorkspace.tsx';
import { GeminiTutorPanel } from './components/GeminiTutorPanel.tsx';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryKey | 'ALL'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyWithPdf, setOnlyWithPdf] = useState(false);
  const [activeTopicId, setActiveTopicId] = useState<string | null>(null);
  const [tutorModalOpen, setTutorModalOpen] = useState(false);

  const totals = useMemo(() => getCatalogTotals(MATERI78_MODULES), []);
  const subjectSummaries = useMemo(() => getSubjectSummaries(MATERI78_MODULES), []);

  const filteredModules = useMemo(
    () =>
      filterCatalog(MATERI78_MODULES, {
        category: selectedCategory,
        query: searchQuery,
        onlyWithPdf,
      }),
    [selectedCategory, searchQuery, onlyWithPdf]
  );

  const activeTopic = useMemo(
    () => (activeTopicId ? findTopicById(MATERI78_MODULES, activeTopicId) ?? null : null),
    [activeTopicId]
  );

  const adjacentTopics = useMemo(
    () =>
      activeTopicId
        ? getAdjacentTopics(MATERI78_MODULES, activeTopicId)
        : { prev: null, next: null },
    [activeTopicId]
  );

  function handleSelectTopic(topic: MateriTopic) {
    setActiveTopicId(topic.id);
    setTutorModalOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleNavigateHome() {
    setActiveTopicId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleNavigateCatalog() {
    setActiveTopicId(null);
    setTimeout(() => {
      const el = document.getElementById('katalog-materi');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 50);
  }

  function handleOpenTutor() {
    if (activeTopic) {
      const input = document.getElementById('gemini-tutor-input');
      if (input) input.focus();
      return;
    }
    setTutorModalOpen(true);
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Navbar
        activeView={activeTopic ? 'workspace' : 'catalog'}
        onNavigateHome={handleNavigateHome}
        onNavigateCatalog={handleNavigateCatalog}
        onOpenTutorModal={handleOpenTutor}
      />

      <main className="flex-1">
        {activeTopic ? (
          <StudyWorkspace
            topic={activeTopic}
            adjacent={adjacentTopics}
            onBackToCatalog={handleNavigateHome}
            onSelectTopic={handleSelectTopic}
          />
        ) : (
          <>
            <HeroSection
              totals={totals}
              onExploreCatalog={handleNavigateCatalog}
              onOpenTutor={handleOpenTutor}
            />
            <CatalogSection
              modules={filteredModules}
              subjectSummaries={subjectSummaries}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onlyWithPdf={onlyWithPdf}
              onToggleOnlyWithPdf={() => setOnlyWithPdf((prev) => !prev)}
              onSelectTopic={handleSelectTopic}
              activeTopicId={activeTopicId}
            />
          </>
        )}
      </main>

      <footer id="tentang-takis" className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>
            TAKIS · Platform belajar pelajaran SMA terstruktur dan terintegrasi langsung dengan Tutor Gemini AI.
          </p>
          <p className="tabular-nums">
            23 Modul · 200 Topik · 158 PDF
          </p>
        </div>
      </footer>

      {/* General Gemini AI Tutor Modal when browsing catalog */}
      {tutorModalOpen && !activeTopic && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Tutor Gemini AI"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
        >
          <div className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3">
              <span className="text-sm font-semibold text-slate-900">
                Ruang Tanya Jawab Gemini AI
              </span>
              <button
                type="button"
                onClick={() => setTutorModalOpen(false)}
                aria-label="Tutup jendela Tutor Gemini AI"
                className="cursor-pointer rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              <GeminiTutorPanel topic={null} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
