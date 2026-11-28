import React, { useState } from 'react';
import { ArrowRight, BookOpen, MessageSquare } from 'lucide-react';

interface HeroSectionProps {
  totals: {
    moduleCount: number;
    topicCount: number;
    pdfCount: number;
    categoryCount: number;
  };
  onExploreCatalog: () => void;
  onOpenTutor: () => void;
}

export function HeroSection({ totals, onExploreCatalog, onOpenTutor }: HeroSectionProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Editorial headline & actions */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-xs font-medium tracking-wide text-slate-500">
              <span>Kurikulum Pelajaran SMA Lengkap</span>
              <span aria-hidden="true" className="mx-2">·</span>
              <span>Terintegrasi Gemini AI</span>
            </p>

            <h1 className="mt-4 max-w-2xl text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
              Belajar Lebih Cepat di TAKIS, Bersama Tutor Gemini AI.
            </h1>

            <p className="mt-5 max-w-xl font-serif text-base leading-relaxed text-slate-600 sm:text-lg">
              Akses lengkap 23 modul dan 200 topik ringkasan pelajaran SMA—lengkap dengan dokumen modul PDF, perangkum otomatis, latihan soal UTBK, dan tanya jawab kontekstual bersama Gemini AI.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreCatalog}
                className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>Jelajahi Katalog Materi</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onOpenTutor}
                className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                <MessageSquare className="h-4 w-4 text-blue-700" aria-hidden="true" />
                <span>Tanya Tutor Gemini AI</span>
              </button>
            </div>
          </div>

          {/* Right column: Editorial visual */}
          <div className="lg:col-span-5">
            <div className="relative h-64 overflow-hidden rounded-xl border border-slate-200 bg-slate-100 sm:h-80 lg:h-full lg:min-h-[320px]">
              {!imageFailed ? (
                <img
                  src="/src/assets/images/hero_materi78_studio_1795830385747.jpg"
                  alt="Meja belajar dengan buku catatan sains dan humaniora, tabel periodik, jangka kuningan, dan sketsa botani"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-blue-50 to-amber-50 p-8 text-center">
                  <BookOpen className="h-10 w-10 text-blue-700" aria-hidden="true" />
                  <p className="mt-3 text-sm font-semibold text-slate-800">
                    Perpustakaan Digital TAKIS
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Biologi · Fisika · Kimia · Matematika · IPS · Bahasa
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 4-column summary bar below hero split */}
        <div className="mt-10 grid grid-cols-2 gap-4 border-t border-slate-200 pt-8 sm:grid-cols-4 sm:gap-8">
          <div>
            <p className="font-mono text-2xl font-semibold text-slate-900 tabular-nums sm:text-3xl">
              {totals.topicCount}
            </p>
            <p className="mt-1 text-xs font-medium text-slate-500 sm:text-sm">
              Topik Kurikulum TAKIS
            </p>
          </div>
          <div>
            <p className="font-mono text-2xl font-semibold text-blue-700 tabular-nums sm:text-3xl">
              {totals.pdfCount}
            </p>
            <p className="mt-1 text-xs font-medium text-slate-500 sm:text-sm">
              Dokumen PDF Asli Tersedia
            </p>
          </div>
          <div>
            <p className="font-mono text-2xl font-semibold text-slate-900 tabular-nums sm:text-3xl">
              {totals.moduleCount}
            </p>
            <p className="mt-1 text-xs font-medium text-slate-500 sm:text-sm">
              Modul Tingkat Kelas
            </p>
          </div>
          <div>
            <p className="font-mono text-2xl font-semibold text-slate-900 tabular-nums sm:text-3xl">
              {totals.categoryCount}
            </p>
            <p className="mt-1 text-xs font-medium text-slate-500 sm:text-sm">
              Rumpun Mata Pelajaran
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
