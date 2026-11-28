import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Download,
  FileText,
  HelpCircle,
  Loader2,
  RefreshCw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { CATEGORY_INFO, type MateriTopic } from '../data/materi78Catalog.ts';
import { GeminiTutorPanel } from './GeminiTutorPanel.tsx';
import { PdfCanvasViewer } from './PdfCanvasViewer.tsx';
import { SafeMarkdown } from './SafeMarkdown.tsx';

interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

interface StudyWorkspaceProps {
  topic: MateriTopic;
  adjacent: { prev: MateriTopic | null; next: MateriTopic | null };
  onBackToCatalog: () => void;
  onSelectTopic: (topic: MateriTopic) => void;
}

type WorkspaceTab = 'pdf' | 'summary' | 'quiz';

export function StudyWorkspace({
  topic,
  adjacent,
  onBackToCatalog,
  onSelectTopic,
}: StudyWorkspaceProps) {
  const [activeTab, setActiveTab] = useState<WorkspaceTab>(topic.pdfUrl ? 'pdf' : 'summary');

  // AI Summary state
  const [summaryText, setSummaryText] = useState<string | null>(null);
  const [summaryPdfGrounded, setSummaryPdfGrounded] = useState(false);
  const [summaryLoading, setSummaryLoading] = useState(false);
  const [summaryError, setSummaryError] = useState<string | null>(null);

  // AI Quiz state
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>([]);
  const [quizLoading, setQuizLoading] = useState(false);
  const [quizError, setQuizError] = useState<string | null>(null);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  // Reset per-topic states on topic switch
  useEffect(() => {
    setActiveTab(topic.pdfUrl ? 'pdf' : 'summary');
    setSummaryText(null);
    setSummaryError(null);
    setSummaryPdfGrounded(false);
    setQuizQuestions([]);
    setQuizError(null);
    setSelectedAnswers({});
    setQuizSubmitted(false);
  }, [topic.id, topic.pdfUrl]);

  async function generateSummary() {
    setSummaryLoading(true);
    setSummaryError(null);
    try {
      const res = await fetch('/api/ai/summary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topicId: topic.id }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || `Gagal membuat ringkasan (${res.status})`);
      }
      setSummaryText(data.summary || '');
      setSummaryPdfGrounded(Boolean(data.pdfGrounded));
    } catch (err) {
      setSummaryError(err instanceof Error ? err.message : 'Gagal memuat ringkasan Gemini AI.');
    } finally {
      setSummaryLoading(false);
    }
  }

  async function generateQuiz() {
    setQuizLoading(true);
    setQuizError(null);
    setSelectedAnswers({});
    setQuizSubmitted(false);
    try {
      const res = await fetch('/api/ai/quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topicId: topic.id, count: 5 }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || `Gagal membuat latihan soal (${res.status})`);
      }
      setQuizQuestions(Array.isArray(data.questions) ? data.questions : []);
    } catch (err) {
      setQuizError(err instanceof Error ? err.message : 'Gagal membuat latihan soal Gemini AI.');
    } finally {
      setQuizLoading(false);
    }
  }

  const score = quizQuestions.reduce((acc, q, idx) => {
    return acc + (selectedAnswers[idx] === q.correctIndex ? 1 : 0);
  }, 0);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      {/* Breadcrumb & Topic Navigation */}
      <div className="mb-6 flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center">
        <div>
          <button
            type="button"
            onClick={onBackToCatalog}
            className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-blue-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Kembali ke Katalog TAKIS</span>
          </button>

          <p className="mt-2 text-xs font-medium text-slate-500">
            <span>{CATEGORY_INFO[topic.category].label}</span>
            <span aria-hidden="true" className="mx-1.5">·</span>
            <span>{topic.moduleTitle}</span>
            <span aria-hidden="true" className="mx-1.5">·</span>
            <span>{topic.sectionTitle}</span>
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            {topic.title}
          </h1>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            disabled={!adjacent.prev}
            onClick={() => adjacent.prev && onSelectTopic(adjacent.prev)}
            className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Sebelumnya</span>
          </button>
          <button
            type="button"
            disabled={!adjacent.next}
            onClick={() => adjacent.next && onSelectTopic(adjacent.next)}
            className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <span>Berikutnya</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* 2-Zone Split Workspace */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Zone (60% -> 7 cols): Document / AI Summary / AI Quiz */}
        <div className="lg:col-span-7">
          <div className="rounded-xl border border-slate-200 bg-white">
            {/* Workspace tabs */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-4 py-3">
              <div
                role="tablist"
                aria-label="Mode materi belajar"
                className="flex items-center gap-1 overflow-x-auto rounded-lg bg-slate-100 p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'pdf'}
                  onClick={() => setActiveTab('pdf')}
                  className={`inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                    activeTab === 'pdf'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>PDF Asli</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'summary'}
                  onClick={() => setActiveTab('summary')}
                  className={`inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                    activeTab === 'summary'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Ringkasan AI</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'quiz'}
                  onClick={() => setActiveTab('quiz')}
                  className={`inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                    activeTab === 'quiz'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Latihan Soal</span>
                </button>
              </div>

              {topic.pdfUrl && (
                <div className="flex items-center gap-3 text-xs">
                  <a
                    href={`/api/pdf/${topic.id}?download=1`}
                    className="inline-flex items-center gap-1 whitespace-nowrap font-semibold text-blue-700 hover:underline"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Unduh PDF</span>
                  </a>
                </div>
              )}
            </div>

            {/* Tab 1: Original PDF Viewer */}
            {activeTab === 'pdf' && (
              <div className="p-4">
                {topic.pdfUrl ? (
                  <PdfCanvasViewer topicId={topic.id} topicTitle={topic.title} />
                ) : (
                  <div className="rounded-lg border border-slate-200 bg-slate-50 px-6 py-12 text-center">
                    <FileText className="mx-auto h-9 w-9 text-slate-400" aria-hidden="true" />
                    <h3 className="mt-3 text-base font-semibold text-slate-900">
                      PDF Belum Tersedia untuk Topik Ini
                    </h3>
                    <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-600">
                      Topik "{topic.title}" berstatus <strong>{topic.status}</strong> dan belum
                      memiliki dokumen PDF. Kamu tetap bisa mempelajarinya melalui Ringkasan AI atau
                      langsung bertanya ke Tutor Gemini AI.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab('summary');
                        if (!summaryText && !summaryLoading) {
                          void generateSummary();
                        }
                      }}
                      className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-800"
                    >
                      <Sparkles className="h-4 w-4" aria-hidden="true" />
                      <span>Susun Materi dengan Gemini AI</span>
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Tab 2: Gemini AI Summary */}
            {activeTab === 'summary' && (
              <div className="p-5 sm:p-6">
                {!summaryText && !summaryLoading && !summaryError && (
                  <div className="rounded-lg border border-slate-200 bg-slate-50 px-6 py-12 text-center">
                    <Sparkles className="mx-auto h-9 w-9 text-blue-700" aria-hidden="true" />
                    <h3 className="mt-3 text-base font-semibold text-slate-900">
                      Buat Ringkasan Belajar Terstruktur
                    </h3>
                    <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-600">
                      Gemini AI akan membaca{' '}
                      {topic.pdfUrl
                        ? 'dokumen PDF modul untuk topik ini'
                        : 'silabus topik ini'}{' '}
                      dan menyusun konsep inti, rumus kunci, serta contoh penerapannya.
                    </p>
                    <button
                      type="button"
                      onClick={() => void generateSummary()}
                      className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-xs font-semibold text-white hover:bg-blue-800"
                    >
                      <Sparkles className="h-4 w-4" aria-hidden="true" />
                      <span>Buat Ringkasan Inti</span>
                    </button>
                  </div>
                )}

                {summaryLoading && (
                  <div className="flex flex-col items-center justify-center py-16 text-center">
                    <Loader2 className="h-7 w-7 animate-spin text-blue-700" aria-hidden="true" />
                    <p className="mt-3 text-sm font-medium text-slate-700">
                      Gemini AI sedang menganalisis materi {topic.title}...
                    </p>
                  </div>
                )}

                {summaryError && (
                  <div
                    role="alert"
                    className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800"
                  >
                    <div className="flex items-start gap-2">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
                      <div>
                        <p className="font-semibold">Gagal memuat ringkasan</p>
                        <p className="mt-1 text-xs">{summaryError}</p>
                        <button
                          type="button"
                          onClick={() => void generateSummary()}
                          className="mt-3 cursor-pointer rounded-md border border-red-300 bg-white px-3 py-1.5 text-xs font-semibold text-red-800 hover:bg-red-100"
                        >
                          Coba Lagi
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {summaryText && !summaryLoading && (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                      <p className="text-xs font-medium text-slate-500">
                        {summaryPdfGrounded
                          ? 'Disusun langsung dari dokumen PDF modul oleh Gemini AI'
                          : 'Disusun sesuai silabus TAKIS oleh Gemini AI'}
                      </p>
                      <button
                        type="button"
                        onClick={() => void generateSummary()}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
                      >
                        <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Perbarui Ringkasan</span>
                      </button>
                    </div>
                    <SafeMarkdown content={summaryText} />
                  </div>
                )}
              </div>
            )}

            {/* Tab 3: Interactive AI Quiz */}
            {activeTab === 'quiz' && (
              <div className="p-5 sm:p-6">
                {quizQuestions.length === 0 && !quizLoading && !quizError && (
                  <div className="rounded-lg border border-slate-200 bg-slate-50 px-6 py-12 text-center">
                    <HelpCircle className="mx-auto h-9 w-9 text-blue-700" aria-hidden="true" />
                    <h3 className="mt-3 text-base font-semibold text-slate-900">
                      Latihan Soal Otomatis (5 Soal UTBK/SMA)
                    </h3>
                    <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-600">
                      Uji pemahamanmu pada topik "{topic.title}" dengan 5 soal pilihan ganda beserta
                      pembahasan lengkap dari Gemini AI.
                    </p>
                    <button
                      type="button"
                      onClick={() => void generateQuiz()}
                      className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-xs font-semibold text-white hover:bg-blue-800"
                    >
                      <Sparkles className="h-4 w-4" aria-hidden="true" />
                      <span>Buat 5 Soal Latihan</span>
                    </button>
                  </div>
                )}

                {quizLoading && (
                  <div className="flex flex-col items-center justify-center py-16 text-center">
                    <Loader2 className="h-7 w-7 animate-spin text-blue-700" aria-hidden="true" />
                    <p className="mt-3 text-sm font-medium text-slate-700">
                      Gemini AI sedang menyusun 5 soal latihan untuk {topic.title}...
                    </p>
                  </div>
                )}

                {quizError && (
                  <div
                    role="alert"
                    className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800"
                  >
                    <div className="flex items-start gap-2">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
                      <div>
                        <p className="font-semibold">Gagal membuat latihan soal</p>
                        <p className="mt-1 text-xs">{quizError}</p>
                        <button
                          type="button"
                          onClick={() => void generateQuiz()}
                          className="mt-3 cursor-pointer rounded-md border border-red-300 bg-white px-3 py-1.5 text-xs font-semibold text-red-800 hover:bg-red-100"
                        >
                          Coba Lagi
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {quizQuestions.length > 0 && !quizLoading && (
                  <div className="space-y-6">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
                      <div className="text-sm font-semibold text-slate-900 tabular-nums">
                        {quizSubmitted
                          ? `Skor Akhir: ${score} / ${quizQuestions.length} Benar`
                          : `Terjawab: ${Object.keys(selectedAnswers).length} / ${quizQuestions.length} Soal`}
                      </div>
                      <button
                        type="button"
                        onClick={() => void generateQuiz()}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
                      >
                        <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Paket Soal Baru</span>
                      </button>
                    </div>

                    <div className="space-y-5">
                      {quizQuestions.map((q, qIdx) => {
                        const chosen = selectedAnswers[qIdx];
                        return (
                          <div
                            key={qIdx}
                            className="rounded-xl border border-slate-200 bg-slate-50/50 p-4"
                          >
                            <p className="text-sm font-semibold leading-relaxed text-slate-900 tabular-nums">
                              {qIdx + 1}. {q.question}
                            </p>
                            <div className="mt-3 space-y-2">
                              {q.options.map((opt, optIdx) => {
                                const isChosen = chosen === optIdx;
                                const isCorrect = q.correctIndex === optIdx;
                                const letter = String.fromCharCode(65 + optIdx);

                                let optionClasses =
                                  'border-slate-200 bg-white text-slate-800 hover:border-blue-300 hover:bg-blue-50/40';
                                if (quizSubmitted) {
                                  if (isCorrect) {
                                    optionClasses =
                                      'border-emerald-500 bg-emerald-50 text-emerald-900';
                                  } else if (isChosen && !isCorrect) {
                                    optionClasses = 'border-red-400 bg-red-50 text-red-900';
                                  }
                                } else if (isChosen) {
                                  optionClasses = 'border-blue-600 bg-blue-50 text-blue-900';
                                }

                                return (
                                  <button
                                    key={optIdx}
                                    type="button"
                                    disabled={quizSubmitted}
                                    onClick={() =>
                                      setSelectedAnswers((prev) => ({
                                        ...prev,
                                        [qIdx]: optIdx,
                                      }))
                                    }
                                    className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-left text-xs font-medium transition-colors sm:text-sm ${optionClasses}`}
                                  >
                                    <span>
                                      <span className="mr-2 font-mono font-semibold">
                                        {letter}.
                                      </span>
                                      {opt}
                                    </span>
                                    {quizSubmitted && isCorrect && (
                                      <CheckCircle2
                                        className="h-4 w-4 shrink-0 text-emerald-600"
                                        aria-label="Jawaban benar"
                                      />
                                    )}
                                    {quizSubmitted && isChosen && !isCorrect && (
                                      <XCircle
                                        className="h-4 w-4 shrink-0 text-red-600"
                                        aria-label="Jawaban kurang tepat"
                                      />
                                    )}
                                  </button>
                                );
                              })}
                            </div>

                            {quizSubmitted && (
                              <div className="mt-3 rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700">
                                <span className="font-semibold text-slate-900">Pembahasan: </span>
                                {q.explanation}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {!quizSubmitted && (
                      <div className="flex justify-end">
                        <button
                          type="button"
                          disabled={Object.keys(selectedAnswers).length < quizQuestions.length}
                          onClick={() => setQuizSubmitted(true)}
                          className="cursor-pointer rounded-lg bg-blue-700 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-slate-300"
                        >
                          Periksa Semua Jawaban
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right Zone (40% -> 5 cols): Contextual Gemini AI Tutor */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-20">
            <GeminiTutorPanel topic={topic} />
          </div>
        </div>
      </div>
    </div>
  );
}
