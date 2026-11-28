import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';
import { MATERI78_MODULES } from './src/data/materi78Catalog.ts';
import type { MateriTopic } from './src/data/materi78Catalog.ts';
import { findTopicById } from './src/utils/catalogHelpers.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const MODEL_NAME = 'gemini-4-hydrogen';

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    const err = new Error('GEMINI_API_KEY belum dikonfigurasi pada panel Settings > Secrets.');
    (err as Error & { statusCode?: number }).statusCode = 400;
    throw err;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// Bounded in-memory PDF cache (max 40 PDFs) to avoid repeated network fetches
const pdfCache = new Map<string, { buffer: Buffer; fetchedAt: number }>();
const MAX_PDF_CACHE = 40;
const MAX_GEMINI_PDF_BYTES = 12 * 1024 * 1024; // 12 MB safety cap

async function fetchTopicPdfBuffer(topic: MateriTopic): Promise<Buffer | null> {
  if (!topic.pdfUrl) return null;

  const cached = pdfCache.get(topic.id);
  if (cached) {
    return cached.buffer;
  }

  try {
    const response = await fetch(topic.pdfUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; TAKIS/1.0)',
      },
    });
    if (!response.ok) {
      return null;
    }
    const contentType = response.headers.get('content-type') || '';
    if (!contentType.includes('pdf') && !topic.pdfUrl.endsWith('.pdf')) {
      return null;
    }
    const arrayBuffer = await response.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    if (pdfCache.size >= MAX_PDF_CACHE) {
      const oldestKey = pdfCache.keys().next().value;
      if (oldestKey) pdfCache.delete(oldestKey);
    }
    pdfCache.set(topic.id, { buffer, fetchedAt: Date.now() });
    return buffer;
  } catch {
    return null;
  }
}

function mapGeminiError(error: unknown): { status: number; message: string } {
  const errObj = error as { status?: number; statusCode?: number; message?: string };
  const status = errObj?.statusCode || errObj?.status || 500;
  const rawMessage = errObj?.message || 'Terjadi kesalahan saat menghubungi Gemini AI.';

  if (rawMessage.includes('API_KEY_INVALID') || status === 400 && rawMessage.includes('API key')) {
    return {
      status: 400,
      message: 'API key Gemini tidak valid. Periksa kembali di panel Settings > Secrets.',
    };
  }
  if (rawMessage.includes('PERMISSION_DENIED') || status === 403) {
    return {
      status: 403,
      message: 'Akses Gemini API ditolak. Pastikan API key aktif di panel Settings > Secrets.',
    };
  }
  if (rawMessage.includes('RESOURCE_EXHAUSTED') || status === 429) {
    return {
      status: 429,
      message: 'Batas kuota permintaan Gemini AI tercapai. Silakan coba lagi beberapa saat lagi.',
    };
  }
  return { status: typeof status === 'number' && status >= 400 && status < 600 ? status : 500, message: rawMessage };
}

function buildTopicContextInstruction(topic: MateriTopic | null, hasPdfAttached: boolean): string {
  const formattingRule = [
    'ATURAN FORMAT JAWABAN (WAJIB DIPATUHI):',
    '1. Gunakan Markdown akademik berbahasa Indonesia yang rapi untuk siswa SMA (heading dengan ## atau ###, daftar poin - atau 1., tebal **...**, dan tabel Markdown | ... | bila membandingkan konsep).',
    '2. DILARANG keras membungkus jawaban, rangkuman, daftar poin, atau rumus di dalam blok kode triple-backtick (``` ... ```) atau blok kode terindentasi.',
    '3. DILARANG menulis sintaks LaTeX mentah berawalan backslash atau tanda dolar ($...$ atau $$...$$). Gunakan simbol Unicode langsung seperti →, ⇌, Δ, ×, ÷, ≤, ≥, ≈, ≡, ², ³, α, β, Ω.',
    '4. Jangan gunakan backtick (`) untuk menandai istilah pelajaran biasa; gunakan huruf tebal (**...**) atau miring (*...*).',
  ].join('\n');

  if (!topic) {
    return [
      'Kamu adalah Tutor Akademik TAKIS yang ramah, jelas, dan akurat berbahasa Indonesia.',
      'Katalog TAKIS berisi 8 rumpun pelajaran SMA: Biologi, Fisika, Kimia, Matematika, Ekonomi, Geografi, Sejarah, dan Bahasa Arab.',
      'Jawablah pertanyaan siswa secara terstruktur dan mudah dipahami.',
      formattingRule,
    ].join('\n\n');
  }

  return [
    'Kamu adalah Tutor Akademik TAKIS yang membantu siswa SMA memahami materi pelajaran secara sistematis dan mudah dipelajari.',
    `Konteks topik aktif: ${topic.title}`,
    `Modul: ${topic.moduleTitle} | Sub-bab: ${topic.sectionTitle} | Mata Pelajaran: ${topic.category}`,
    hasPdfAttached
      ? 'Dokumen PDF modul untuk topik ini telah dilampirkan. Gunakan isi dokumen PDF tersebut sebagai rujukan utama agar penjelasanmu akurat.'
      : 'Topik ini belum memiliki file PDF terlampir. Berikan penjelasan lengkap, terstruktur, dan ringkas untuk siswa SMA pada topik ini.',
    formattingRule,
  ].join('\n\n');
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '2mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', modules: MATERI78_MODULES.length });
  });

  // Whitelisted proxy for original materi78.wordpress.com PDFs
  app.get('/api/pdf/:topicId', async (req, res) => {
    const topic = findTopicById(MATERI78_MODULES, req.params.topicId);
    if (!topic || !topic.pdfUrl) {
      res.status(404).json({ error: 'Dokumen PDF tidak tersedia untuk topik ini.' });
      return;
    }

    const buffer = await fetchTopicPdfBuffer(topic);
    if (!buffer) {
      res.status(502).json({ error: 'Gagal mengambil dokumen PDF dari arsip materi78.wordpress.com.' });
      return;
    }

    const safeFileName = `${topic.id}.pdf`;
    const isDownload = req.query.download === '1';
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
      'Content-Disposition',
      `${isDownload ? 'attachment' : 'inline'}; filename="${safeFileName}"`
    );
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.send(buffer);
  });

  // Streaming Gemini AI Chat endpoint grounded in active Materi78 topic & PDF
  app.post('/api/ai/chat', async (req, res) => {
    try {
      const { topicId, messages } = req.body as {
        topicId?: string | null;
        messages?: Array<{ role: 'user' | 'model'; text: string }>;
      };

      if (!Array.isArray(messages) || messages.length === 0) {
        res.status(400).json({ error: 'Pesan percakapan tidak boleh kosong.' });
        return;
      }

      const lastMessage = messages[messages.length - 1];
      if (!lastMessage || !lastMessage.text?.trim()) {
        res.status(400).json({ error: 'Pertanyaan tidak boleh kosong.' });
        return;
      }

      const ai = getAiClient();
      const topic = topicId ? findTopicById(MATERI78_MODULES, topicId) ?? null : null;

      let pdfBuffer: Buffer | null = null;
      if (topic && topic.pdfUrl) {
        pdfBuffer = await fetchTopicPdfBuffer(topic);
        if (pdfBuffer && pdfBuffer.byteLength > MAX_GEMINI_PDF_BYTES) {
          pdfBuffer = null;
        }
      }

      const contents: Array<{
        role: 'user' | 'model';
        parts: Array<{ text?: string; inlineData?: { mimeType: string; data: string } }>;
      }> = [];

      const recentMessages = messages.slice(-10);
      recentMessages.forEach((msg, index) => {
        const parts: Array<{ text?: string; inlineData?: { mimeType: string; data: string } }> = [];
        if (index === 0 && pdfBuffer && msg.role === 'user') {
          parts.push({
            inlineData: {
              mimeType: 'application/pdf',
              data: pdfBuffer.toString('base64'),
            },
          });
        }
        parts.push({ text: msg.text });
        contents.push({
          role: msg.role === 'model' ? 'model' : 'user',
          parts,
        });
      });

      res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
      res.setHeader('Cache-Control', 'no-cache, no-transform');
      res.setHeader('Connection', 'keep-alive');

      const stream = await ai.models.generateContentStream({
        model: MODEL_NAME,
        contents,
        config: {
          systemInstruction: buildTopicContextInstruction(topic, Boolean(pdfBuffer)),
        },
      });

      for await (const chunk of stream) {
        const chunkText = chunk.text ?? '';
        if (chunkText) {
          res.write(`data: ${JSON.stringify({ text: chunkText })}\n\n`);
        }
      }

      res.write(`data: ${JSON.stringify({ done: true, pdfGrounded: Boolean(pdfBuffer) })}\n\n`);
      res.end();
    } catch (error) {
      const mapped = mapGeminiError(error);
      if (!res.headersSent) {
        res.status(mapped.status).json({ error: mapped.message });
      } else {
        res.write(`data: ${JSON.stringify({ error: mapped.message })}\n\n`);
        res.end();
      }
    }
  });

  // Structured Materi78-style summary generator
  app.post('/api/ai/summary', async (req, res) => {
    try {
      const { topicId } = req.body as { topicId?: string };
      if (!topicId) {
        res.status(400).json({ error: 'ID topik wajib disertakan.' });
        return;
      }

      const topic = findTopicById(MATERI78_MODULES, topicId);
      if (!topic) {
        res.status(404).json({ error: 'Topik tidak ditemukan dalam katalog TAKIS.' });
        return;
      }

      const ai = getAiClient();
      let pdfBuffer = topic.pdfUrl ? await fetchTopicPdfBuffer(topic) : null;
      if (pdfBuffer && pdfBuffer.byteLength > MAX_GEMINI_PDF_BYTES) {
        pdfBuffer = null;
      }

      const promptText = pdfBuffer
        ? `Buatkan ringkasan belajar TAKIS yang sangat rapi, sistematis, dan siap dipelajari siswa SMA berdasarkan dokumen PDF terlampir untuk topik "${topic.title}" (${topic.moduleTitle} · ${topic.sectionTitle}). Sertakan bagian: 1) Konsep Utama, 2) Poin Penting & Klasifikasi/Rumus, 3) Contoh Penerapan atau Soal Singkat, dan 4) Tips Mengingat Cepat. Jangan bungkus jawaban dengan blok kode.`
        : `Topik "${topic.title}" (${topic.moduleTitle} · ${topic.sectionTitle} · ${topic.category}) belum memiliki file PDF terlampir. Susunkan ringkasan belajar lengkap untuk siswa SMA yang sangat rapi dan sistematis. Sertakan bagian: 1) Pengertian & Konsep Utama, 2) Materi Inti & Poin Penting, 3) Rumus atau Fakta Kunci, dan 4) Contoh Soal Singkat beserta Pembahasan. Jangan bungkus jawaban dengan blok kode.`;

      const parts: Array<{ text?: string; inlineData?: { mimeType: string; data: string } }> = [];
      if (pdfBuffer) {
        parts.push({
          inlineData: {
            mimeType: 'application/pdf',
            data: pdfBuffer.toString('base64'),
          },
        });
      }
      parts.push({ text: promptText });

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: { parts },
        config: {
          systemInstruction: buildTopicContextInstruction(topic, Boolean(pdfBuffer)),
        },
      });

      res.json({
        summary: response.text ?? '',
        pdfGrounded: Boolean(pdfBuffer),
      });
    } catch (error) {
      const mapped = mapGeminiError(error);
      res.status(mapped.status).json({ error: mapped.message });
    }
  });

  // Structured Practice Quiz generator
  app.post('/api/ai/quiz', async (req, res) => {
    try {
      const { topicId, count = 5 } = req.body as { topicId?: string; count?: number };
      if (!topicId) {
        res.status(400).json({ error: 'ID topik wajib disertakan.' });
        return;
      }

      const topic = findTopicById(MATERI78_MODULES, topicId);
      if (!topic) {
        res.status(404).json({ error: 'Topik tidak ditemukan dalam katalog TAKIS.' });
        return;
      }

      const ai = getAiClient();
      const safeCount = Math.min(Math.max(Number(count) || 5, 3), 10);
      let pdfBuffer = topic.pdfUrl ? await fetchTopicPdfBuffer(topic) : null;
      if (pdfBuffer && pdfBuffer.byteLength > MAX_GEMINI_PDF_BYTES) {
        pdfBuffer = null;
      }

      const promptText = `Buatlah ${safeCount} soal latihan pilihan ganda (4 opsi A, B, C, D) bertaraf SMA / UTBK-SNBT dalam bahasa Indonesia untuk topik "${topic.title}" (${topic.moduleTitle} · ${topic.sectionTitle})${
        pdfBuffer ? ' berdasarkan dokumen PDF modul terlampir.' : '.'
      } Pastikan setiap soal memiliki 1 jawaban paling tepat (indeks 0..3) dan pembahasan yang jelas.`;

      const parts: Array<{ text?: string; inlineData?: { mimeType: string; data: string } }> = [];
      if (pdfBuffer) {
        parts.push({
          inlineData: {
            mimeType: 'application/pdf',
            data: pdfBuffer.toString('base64'),
          },
        });
      }
      parts.push({ text: promptText });

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: { parts },
        config: {
          systemInstruction: buildTopicContextInstruction(topic, Boolean(pdfBuffer)),
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                question: {
                  type: Type.STRING,
                  description: 'Teks pertanyaan latihan soal dalam bahasa Indonesia.',
                },
                options: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: 'Tepat 4 pilihan jawaban singkat tanpa awalan huruf A/B/C/D.',
                },
                correctIndex: {
                  type: Type.INTEGER,
                  description: 'Indeks jawaban benar antara 0 sampai 3.',
                },
                explanation: {
                  type: Type.STRING,
                  description: 'Pembahasan singkat dan jelas mengapa jawaban tersebut benar.',
                },
              },
              required: ['question', 'options', 'correctIndex', 'explanation'],
            },
          },
        },
      });

      const rawJson = (response.text ?? '[]').trim();
      const questions = JSON.parse(rawJson);
      res.json({
        questions,
        pdfGrounded: Boolean(pdfBuffer),
      });
    } catch (error) {
      const mapped = mapGeminiError(error);
      res.status(mapped.status).json({ error: mapped.message });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('/{*splat}', (_req, res) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`TAKIS server running at http://localhost:${PORT}`);
  });
}

startServer();
