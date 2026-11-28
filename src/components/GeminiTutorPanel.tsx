import React, { useEffect, useRef, useState } from 'react';
import { AlertCircle, FileCheck2, RotateCcw, Send, Sparkles } from 'lucide-react';
import type { MateriTopic } from '../data/materi78Catalog.ts';
import { SafeMarkdown } from './SafeMarkdown.tsx';

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}

interface GeminiTutorPanelProps {
  topic: MateriTopic | null;
}

const TOPIC_QUICK_PROMPTS = [
  'Jelaskan konsep inti materi ini secara sederhana',
  'Tuliskan poin-poin hafalan atau rumus penting',
  'Berikan 2 contoh soal dan pembahasannya',
];

const GENERAL_QUICK_PROMPTS = [
  'Bantu saya membuat jadwal belajar Biologi & Kimia di TAKIS',
  'Jelaskan perbedaan antara Replikasi DNA dan Sintesis Protein',
  'Apa rumus dasar Hukum Termodinamika dan penerapannya?',
];

export function GeminiTutorPanel({ topic }: GeminiTutorPanelProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [pdfGrounded, setPdfGrounded] = useState<boolean>(false);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  // Reset chat when switching topic so context stays clean
  useEffect(() => {
    setMessages([]);
    setErrorMsg(null);
    setPdfGrounded(Boolean(topic?.pdfUrl));
  }, [topic?.id, topic?.pdfUrl]);

  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight;
    }
  }, [messages, isStreaming]);

  async function sendQuestion(questionText: string) {
    const trimmed = questionText.trim();
    if (!trimmed || isStreaming) return;

    setErrorMsg(null);
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };
    const modelPlaceholderId = `model-${Date.now() + 1}`;
    const nextHistory = [...messages, userMsg];

    setMessages([...nextHistory, { id: modelPlaceholderId, role: 'model', text: '' }]);
    setInput('');
    setIsStreaming(true);

    try {
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topicId: topic ? topic.id : null,
          messages: nextHistory.map((m) => ({ role: m.role, text: m.text })),
        }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error || `Permintaan gagal (${response.status})`);
      }

      if (!response.body) {
        throw new Error('Respons streaming tidak tersedia dari server.');
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let accumulatedText = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const events = buffer.split('\n\n');
        buffer = events.pop() ?? '';

        for (const eventChunk of events) {
          const line = eventChunk.trim();
          if (!line.startsWith('data:')) continue;
          const payloadStr = line.slice(5).trim();
          if (!payloadStr) continue;

          try {
            const parsed = JSON.parse(payloadStr) as {
              text?: string;
              done?: boolean;
              pdfGrounded?: boolean;
              error?: string;
            };
            if (parsed.error) {
              throw new Error(parsed.error);
            }
            if (parsed.text) {
              accumulatedText += parsed.text;
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === modelPlaceholderId ? { ...m, text: accumulatedText } : m
                )
              );
            }
            if (typeof parsed.pdfGrounded === 'boolean') {
              setPdfGrounded(parsed.pdfGrounded);
            }
          } catch (parseErr) {
            if (parseErr instanceof Error && parseErr.message !== 'Unexpected end of JSON input') {
              throw parseErr;
            }
          }
        }
      }

      if (!accumulatedText.trim()) {
        setMessages((prev) => prev.filter((m) => m.id !== modelPlaceholderId));
        setErrorMsg('Gemini AI tidak mengembalikan teks jawaban. Silakan coba lagi.');
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Gagal terhubung ke Gemini AI.';
      setErrorMsg(msg);
      setMessages((prev) => prev.filter((m) => m.id !== modelPlaceholderId || m.text.length > 0));
    } finally {
      setIsStreaming(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    void sendQuestion(input);
  }

  const quickPrompts = topic ? TOPIC_QUICK_PROMPTS : GENERAL_QUICK_PROMPTS;

  return (
    <div className="flex h-full flex-col rounded-xl border border-slate-200 bg-white">
      {/* Header */}
      <div className="flex items-start justify-between gap-3 border-b border-slate-200 px-5 py-4">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
            <h2 className="text-base font-bold text-slate-900">Tutor Gemini AI</h2>
          </div>
          <p className="mt-1 truncate text-xs text-slate-500">
            {topic
              ? `Konteks: ${topic.title} · ${topic.moduleTitle}`
              : 'Mode umum · Seluruh katalog TAKIS'}
          </p>
          {topic && topic.pdfUrl && (
            <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
              <FileCheck2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>
                {pdfGrounded
                  ? 'Terhubung langsung ke dokumen PDF topik ini'
                  : 'Siap membaca dokumen PDF'}
              </span>
            </p>
          )}
        </div>

        {messages.length > 0 && (
          <button
            type="button"
            onClick={() => {
              setMessages([]);
              setErrorMsg(null);
            }}
            aria-label="Ulangi percakapan Tutor Gemini AI"
            className="inline-flex cursor-pointer items-center gap-1 whitespace-nowrap shrink-0 rounded-md border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        )}
      </div>

      {/* Chat message list */}
      <div
        ref={scrollContainerRef}
        data-testid="gemini-chat-messages"
        className="flex-1 space-y-4 overflow-y-auto px-5 py-4"
        style={{ minHeight: '320px', maxHeight: '560px' }}
      >
        {messages.length === 0 ? (
          <div className="space-y-4 py-2">
            <p className="text-sm leading-relaxed text-slate-600">
              {topic
                ? `Tanyakan bagian mana saja dari materi "${topic.title}". Gemini AI akan menjawab berdasarkan kurikulum TAKIS${
                    topic.pdfUrl ? ' dan isi PDF modulnya' : ''
                  }.`
                : 'Ajukan pertanyaan tentang pelajaran Biologi, Fisika, Kimia, Matematika, Ekonomi, Geografi, Sejarah, atau Bahasa Arab di TAKIS.'}
            </p>
            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-500">Pertanyaan cepat:</p>
              <div className="flex flex-col gap-2">
                {quickPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    disabled={isStreaming}
                    onClick={() => void sendQuestion(prompt)}
                    className="cursor-pointer rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-left text-xs font-medium text-slate-800 transition-colors hover:border-blue-300 hover:bg-blue-50/60 hover:text-blue-900 disabled:opacity-50"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${
                msg.role === 'user' ? 'items-end' : 'items-start'
              }`}
            >
              <span className="mb-1 text-[11px] font-medium text-slate-400">
                {msg.role === 'user' ? 'Kamu' : 'Gemini AI'}
              </span>
              {msg.role === 'user' ? (
                <div className="max-w-[88%] rounded-xl bg-blue-700 px-4 py-2.5 text-sm leading-relaxed text-white">
                  {msg.text}
                </div>
              ) : (
                <div className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                  {msg.text ? (
                    <SafeMarkdown content={msg.text} compact />
                  ) : (
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="inline-block h-2 w-2 animate-bounce rounded-full bg-blue-600" />
                      <span>Gemini sedang menyusun penjelasan...</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Error banner */}
      {errorMsg && (
        <div
          role="alert"
          className="mx-5 mb-3 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="border-t border-slate-200 p-4">
        <label htmlFor="gemini-tutor-input" className="sr-only">
          Tulis pertanyaan untuk Tutor Gemini AI
        </label>
        <div className="flex items-end gap-2">
          <textarea
            id="gemini-tutor-input"
            rows={2}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                void sendQuestion(input);
              }
            }}
            placeholder={
              topic
                ? `Tanyakan tentang ${topic.title}...`
                : 'Tanyakan materi pelajaran SMA...'
            }
            disabled={isStreaming}
            className="flex-1 resize-none rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 disabled:bg-slate-50"
          />
          <button
            type="submit"
            disabled={isStreaming || !input.trim()}
            aria-label="Kirim pertanyaan ke Gemini AI"
            className="inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-blue-700 px-4 text-xs font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            <Send className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Kirim</span>
          </button>
        </div>
      </form>
    </div>
  );
}
