import React, { useEffect, useRef, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { AlertCircle, Download, Loader2, ZoomIn, ZoomOut } from 'lucide-react';
import { findPdfBrandMaskPdfRect, type PdfTextPositionItem } from '../utils/catalogHelpers';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

interface PdfCanvasViewerProps {
  topicId: string;
  topicTitle: string;
}

export function PdfCanvasViewer({ topicId, topicTitle }: PdfCanvasViewerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [numPages, setNumPages] = useState<number>(0);
  const [scale, setScale] = useState<number>(1.15);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const pdfDocRef = useRef<pdfjsLib.PDFDocumentProxy | null>(null);

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();

    async function loadPdf() {
      setLoading(true);
      setError(null);
      setNumPages(0);

      if (pdfDocRef.current) {
        void pdfDocRef.current.cleanup();
        pdfDocRef.current = null;
      }

      try {
        const res = await fetch(`/api/pdf/${topicId}`, { signal: controller.signal });
        if (!res.ok) {
          throw new Error(`Gagal memuat dokumen PDF (${res.status}).`);
        }
        const buffer = await res.arrayBuffer();
        if (cancelled) return;

        const loadingTask = pdfjsLib.getDocument({ data: buffer });
        const doc = await loadingTask.promise;
        if (cancelled) {
          void doc.cleanup();
          return;
        }
        pdfDocRef.current = doc;
        setNumPages(doc.numPages);
      } catch (err) {
        if (!cancelled && (err as Error).name !== 'AbortError') {
          setError(
            err instanceof Error ? err.message : 'Dokumen PDF tidak dapat ditampilkan.'
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void loadPdf();

    return () => {
      cancelled = true;
      controller.abort();
      if (pdfDocRef.current) {
        void pdfDocRef.current.cleanup();
        pdfDocRef.current = null;
      }
    };
  }, [topicId]);

  useEffect(() => {
    const doc = pdfDocRef.current;
    const container = containerRef.current;
    if (!doc || !container || numPages === 0) return;

    let cancelled = false;

    async function renderPages() {
      if (!doc || !container) return;
      container.innerHTML = '';

      const availableWidth = Math.max(container.clientWidth - 36, 240);

      for (let pageNumber = 1; pageNumber <= doc.numPages; pageNumber++) {
        if (cancelled) return;
        const page = await doc.getPage(pageNumber);
        if (cancelled) return;

        const baseViewport = page.getViewport({ scale: 1 });
        const fitScale = (availableWidth / baseViewport.width) * (scale / 1.15);
        const viewport = page.getViewport({ scale: fitScale });
        const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

        const wrapper = document.createElement('div');
        wrapper.className = 'mb-3 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-xs last:mb-0';

        const canvas = document.createElement('canvas');
        canvas.width = Math.floor(viewport.width * pixelRatio);
        canvas.height = Math.floor(viewport.height * pixelRatio);
        canvas.style.width = `${Math.floor(viewport.width)}px`;
        canvas.style.height = `${Math.floor(viewport.height)}px`;
        canvas.className = 'block mx-auto';
        canvas.setAttribute('aria-label', `Halaman ${pageNumber} dari ${topicTitle}`);

        wrapper.appendChild(canvas);
        container.appendChild(wrapper);

        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
          await page.render({ canvasContext: ctx, viewport, canvas }).promise;
          if (cancelled) return;

          const textContent = await page.getTextContent();
          const maskPdfRect = findPdfBrandMaskPdfRect(
            textContent.items as PdfTextPositionItem[],
            baseViewport.height
          );
          if (maskPdfRect) {
            const [vx1, vy1] = viewport.convertToViewportPoint(maskPdfRect[0], maskPdfRect[1]);
            const [vx2, vy2] = viewport.convertToViewportPoint(maskPdfRect[2], maskPdfRect[3]);
            const rx = Math.min(vx1, vx2);
            const ry = Math.min(vy1, vy2);
            const rw = Math.abs(vx2 - vx1);
            const rh = Math.abs(vy2 - vy1);
            ctx.save();
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(rx - 2, ry - 2, rw + 4, rh + 4);
            const badgeH = Math.min(rh, Math.max(18, rh * 0.78));
            const badgeW = Math.min(rw, Math.max(58, badgeH * 2.8));
            const badgeX = rx + 4;
            const badgeY = ry + (rh - badgeH) / 2;
            ctx.fillStyle = '#eff6ff';
            ctx.fillRect(badgeX, badgeY, badgeW, badgeH);
            ctx.strokeStyle = '#bfdbfe';
            ctx.lineWidth = 1;
            ctx.strokeRect(badgeX + 0.5, badgeY + 0.5, badgeW - 1, badgeH - 1);
            ctx.fillStyle = '#1d4ed8';
            ctx.font = `700 ${Math.max(10, Math.round(badgeH * 0.52))}px "Plus Jakarta Sans", system-ui, sans-serif`;
            ctx.textBaseline = 'middle';
            ctx.fillText('TAKIS', badgeX + Math.round(badgeH * 0.42), badgeY + badgeH / 2 + 0.5);
            ctx.restore();
          }
        }
      }
    }

    void renderPages();

    return () => {
      cancelled = true;
    };
  }, [numPages, scale, topicTitle]);

  return (
    <div className="space-y-3">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600">
        <span className="font-medium tabular-nums">
          {loading
            ? 'Memuat dokumen PDF asli...'
            : error
            ? 'Gagal memuat pratinjau'
            : `${numPages} Halaman · Dokumen TAKIS`}
        </span>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setScale((s) => Math.max(0.75, Number((s - 0.15).toFixed(2))))}
            disabled={loading || Boolean(error) || scale <= 0.75}
            aria-label="Perkecil tampilan PDF"
            className="cursor-pointer rounded border border-slate-200 bg-white p-1 text-slate-700 hover:bg-slate-100 disabled:opacity-40"
          >
            <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <span className="min-w-[3.2rem] text-center font-mono text-[11px] font-medium tabular-nums">
            {Math.round((scale / 1.15) * 100)}%
          </span>
          <button
            type="button"
            onClick={() => setScale((s) => Math.min(1.8, Number((s + 0.15).toFixed(2))))}
            disabled={loading || Boolean(error) || scale >= 1.8}
            aria-label="Perbesar tampilan PDF"
            className="cursor-pointer rounded border border-slate-200 bg-white p-1 text-slate-700 hover:bg-slate-100 disabled:opacity-40"
          >
            <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Viewer Stage */}
      {loading && (
        <div className="flex h-72 flex-col items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-center">
          <Loader2 className="h-6 w-6 animate-spin text-blue-700" aria-hidden="true" />
          <p className="mt-2.5 text-xs font-medium text-slate-600">
            Memuat dan merender halaman dokumen PDF...
          </p>
        </div>
      )}

      {error && !loading && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 p-5 text-center text-xs text-red-800"
        >
          <AlertCircle className="mx-auto h-6 w-6 text-red-600" aria-hidden="true" />
          <p className="mt-2 font-semibold">{error}</p>
          <a
            href={`/api/pdf/${topicId}?download=1`}
            className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-red-300 bg-white px-3 py-1.5 font-semibold text-red-800 hover:bg-red-100"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Unduh PDF Langsung</span>
          </a>
        </div>
      )}

      <div
        ref={containerRef}
        data-testid="pdf-canvas-container"
        className={`max-h-[460px] overflow-auto rounded-lg border border-slate-200 bg-slate-100 p-3 lg:max-h-[680px] ${
          loading || error ? 'hidden' : 'block'
        }`}
      />
    </div>
  );
}
