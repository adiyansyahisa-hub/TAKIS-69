import React from 'react';
import {
  BookOpen,
  Clock,
  FileCheck2,
  FileText,
  FileWarning,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import {
  CATEGORY_INFO,
  CATEGORY_ORDER,
  type CategoryKey,
  type MateriModule,
  type MateriTopic,
  type TopicStatus,
} from '../data/materi78Catalog.ts';
import type { SubjectSummary } from '../utils/catalogHelpers.ts';

interface CatalogSectionProps {
  modules: MateriModule[];
  subjectSummaries: SubjectSummary[];
  selectedCategory: CategoryKey | 'ALL';
  onSelectCategory: (cat: CategoryKey | 'ALL') => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onlyWithPdf: boolean;
  onToggleOnlyWithPdf: () => void;
  onSelectTopic: (topic: MateriTopic) => void;
  activeTopicId: string | null;
}

function StatusLabel({ status, hasPdf }: { status: TopicStatus; hasPdf: boolean }) {
  if (hasPdf && status === 'Completed') {
    return (
      <span className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 text-xs font-medium text-emerald-700">
        <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
        <span>PDF Lengkap</span>
      </span>
    );
  }
  if (hasPdf && status === 'Incomplete') {
    return (
      <span className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 text-xs font-medium text-amber-700">
        <FileWarning className="h-3.5 w-3.5" aria-hidden="true" />
        <span>PDF Sebagian</span>
      </span>
    );
  }
  if (status === 'On Progress') {
    return (
      <span className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 text-xs font-medium text-blue-700">
        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Dalam Proses · Siap AI</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 text-xs font-medium text-slate-600">
      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
      <span>Materi Gemini AI</span>
    </span>
  );
}

export function CatalogSection({
  modules,
  subjectSummaries,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  onlyWithPdf,
  onToggleOnlyWithPdf,
  onSelectTopic,
  activeTopicId,
}: CatalogSectionProps) {
  const totalFilteredTopics = modules.reduce(
    (acc, mod) => acc + mod.sections.reduce((sAcc, sec) => sAcc + sec.topics.length, 0),
    0
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Subject overview grid */}
      <section id="struktur-rumpun" aria-labelledby="rumpun-heading" className="mb-12">
        <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 id="rumpun-heading" className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
              Rumpun Mata Pelajaran TAKIS
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Pilih rumpun pelajaran untuk menyaring daftar modul dan sub-bab secara langsung.
            </p>
          </div>
          {selectedCategory !== 'ALL' && (
            <button
              type="button"
              onClick={() => onSelectCategory('ALL')}
              className="cursor-pointer self-start whitespace-nowrap shrink-0 text-xs font-semibold text-blue-700 hover:underline sm:self-auto"
            >
              Tampilkan Semua Rumpun
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {subjectSummaries.map((summary) => {
            const info = CATEGORY_INFO[summary.category];
            const isSelected = selectedCategory === summary.category;
            return (
              <button
                key={summary.category}
                type="button"
                onClick={() => {
                  onSelectCategory(isSelected ? 'ALL' : summary.category);
                  const el = document.getElementById('katalog-materi');
                  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                aria-pressed={isSelected}
                className={`group flex cursor-pointer flex-col justify-between rounded-xl border p-5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                  isSelected
                    ? 'border-blue-600 bg-blue-50/50'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/70'
                }`}
              >
                <div>
                  <p className="text-xs font-medium text-slate-500 tabular-nums">
                    <span>{summary.moduleCount} Modul</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                    <span>{summary.topicCount} Topik</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                    <span>{summary.pdfCount} PDF</span>
                  </p>
                  <h3 className="mt-2 text-base font-bold text-slate-900 group-hover:text-blue-700">
                    {info.label}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {info.desc}
                  </p>
                </div>
                <div className="mt-4 text-xs font-semibold text-blue-700">
                  {isSelected ? 'Sedang dipilih' : 'Lihat modul →'}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Catalog Controls & Module Lists */}
      <section id="katalog-materi" aria-labelledby="katalog-heading">
        <div className="mb-6 flex flex-col gap-4 border-b border-slate-200 pb-6">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div>
              <h2 id="katalog-heading" className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                Daftar Lengkap Modul & Topik
              </h2>
              <p className="mt-1 text-sm text-slate-600 tabular-nums">
                Menampilkan {totalFilteredTopics} topik dalam {modules.length} modul kurikulum SMA TAKIS.
              </p>
            </div>

            {/* Search and PDF filter */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative w-full sm:w-72">
                <label htmlFor="catalog-search" className="sr-only">
                  Cari topik atau materi
                </label>
                <Search
                  className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  id="catalog-search"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Cari topik, mis. Genetika, Termokimia..."
                  className="w-full rounded-lg border border-slate-300 bg-white py-2 pr-9 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    aria-label="Hapus pencarian"
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer rounded p-0.5 text-slate-400 hover:text-slate-700"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={onToggleOnlyWithPdf}
                aria-pressed={onlyWithPdf}
                className={`inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                  onlyWithPdf
                    ? 'border-blue-700 bg-blue-700 text-white'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Hanya yang Ada PDF</span>
              </button>
            </div>
          </div>

          {/* Interactive category filter tabs */}
          <div
            role="tablist"
            aria-label="Filter mata pelajaran"
            className="flex flex-wrap items-center gap-1.5 rounded-lg bg-slate-100 p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'ALL'}
              onClick={() => onSelectCategory('ALL')}
              className={`cursor-pointer whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                selectedCategory === 'ALL'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Semua Mapel
            </button>
            {CATEGORY_ORDER.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat}
                onClick={() => onSelectCategory(cat)}
                className={`cursor-pointer whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                  selectedCategory === cat
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {CATEGORY_INFO[cat].label}
              </button>
            ))}
          </div>
        </div>

        {/* Empty State */}
        {modules.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white px-6 py-14 text-center">
            <BookOpen className="mx-auto h-9 w-9 text-slate-400" aria-hidden="true" />
            <h3 className="mt-3 text-base font-semibold text-slate-900">
              Materi tidak ditemukan
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Tidak ada topik yang cocok dengan kata kunci atau filter yang dipilih.
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectCategory('ALL');
                onSearchChange('');
                if (onlyWithPdf) onToggleOnlyWithPdf();
              }}
              className="mt-4 cursor-pointer rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
            >
              Reset Semua Filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {modules.map((mod) => {
              const topicCount = mod.sections.reduce((acc, s) => acc + s.topics.length, 0);
              const pdfCount = mod.sections.reduce(
                (acc, s) => acc + s.topics.filter((t) => Boolean(t.pdfUrl)).length,
                0
              );

              return (
                <article
                  key={mod.id}
                  data-testid={`module-card-${mod.id}`}
                  className="flex flex-col rounded-xl border border-slate-200 bg-white"
                >
                  {/* Module header */}
                  <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-5 py-4">
                    <div>
                      <p className="text-xs font-medium text-slate-500 tabular-nums">
                        <span>{CATEGORY_INFO[mod.category].label}</span>
                        <span aria-hidden="true" className="mx-1.5">·</span>
                        <span>{topicCount} Topik</span>
                        <span aria-hidden="true" className="mx-1.5">·</span>
                        <span>{pdfCount} PDF</span>
                      </p>
                      <h3 className="mt-0.5 text-lg font-bold tracking-tight text-slate-900">
                        {mod.title}
                      </h3>
                    </div>
                  </div>

                  {/* Sections and topics */}
                  <div className="divide-y divide-slate-100 px-5 py-2">
                    {mod.sections.map((sec) => (
                      <div key={sec.id} className="py-3.5">
                        <h4 className="mb-2 text-xs font-bold tracking-wide text-blue-700">
                          {sec.title}
                        </h4>
                        <ul className="space-y-1">
                          {sec.topics.map((topic) => {
                            const isActive = activeTopicId === topic.id;
                            return (
                              <li key={topic.id}>
                                <button
                                  type="button"
                                  onClick={() => onSelectTopic(topic)}
                                  className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600 ${
                                    isActive
                                      ? 'bg-blue-50 text-blue-900'
                                      : 'text-slate-800 hover:bg-slate-50'
                                  }`}
                                >
                                  <span className="text-sm font-medium leading-snug">
                                    {topic.title}
                                  </span>
                                  <StatusLabel
                                    status={topic.status}
                                    hasPdf={Boolean(topic.pdfUrl)}
                                  />
                                </button>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
