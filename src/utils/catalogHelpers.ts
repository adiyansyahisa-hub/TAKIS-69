import type { CategoryKey, MateriModule, MateriTopic } from '../data/materi78Catalog.ts';

export interface CatalogFilterOptions {
  category: CategoryKey | 'ALL';
  query: string;
  onlyWithPdf: boolean;
}

export interface SubjectSummary {
  category: CategoryKey;
  moduleCount: number;
  topicCount: number;
  pdfCount: number;
}

export function flattenTopics(modules: MateriModule[]): MateriTopic[] {
  const list: MateriTopic[] = [];
  for (const mod of modules) {
    for (const sec of mod.sections) {
      for (const topic of sec.topics) {
        list.push(topic);
      }
    }
  }
  return list;
}

export function findTopicById(modules: MateriModule[], topicId: string): MateriTopic | undefined {
  for (const mod of modules) {
    for (const sec of mod.sections) {
      for (const topic of sec.topics) {
        if (topic.id === topicId) {
          return topic;
        }
      }
    }
  }
  return undefined;
}

export function getAdjacentTopics(
  modules: MateriModule[],
  topicId: string
): { prev: MateriTopic | null; next: MateriTopic | null } {
  const all = flattenTopics(modules);
  const idx = all.findIndex((t) => t.id === topicId);
  if (idx === -1) {
    return { prev: null, next: null };
  }
  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
  };
}

export function filterCatalog(modules: MateriModule[], options: CatalogFilterOptions): MateriModule[] {
  const normalizedQuery = options.query.trim().toLowerCase();

  return modules
    .filter((mod) => options.category === 'ALL' || mod.category === options.category)
    .map((mod) => {
      const filteredSections = mod.sections
        .map((sec) => {
          const filteredTopics = sec.topics.filter((topic) => {
            if (options.onlyWithPdf && !topic.pdfUrl) {
              return false;
            }
            if (!normalizedQuery) {
              return true;
            }
            return (
              topic.title.toLowerCase().includes(normalizedQuery) ||
              sec.title.toLowerCase().includes(normalizedQuery) ||
              mod.title.toLowerCase().includes(normalizedQuery) ||
              mod.category.toLowerCase().includes(normalizedQuery)
            );
          });
          return { ...sec, topics: filteredTopics };
        })
        .filter((sec) => sec.topics.length > 0);

      return { ...mod, sections: filteredSections };
    })
    .filter((mod) => mod.sections.length > 0);
}

export function getCatalogTotals(modules: MateriModule[]): {
  moduleCount: number;
  topicCount: number;
  pdfCount: number;
  categoryCount: number;
} {
  const categories = new Set<CategoryKey>();
  let topicCount = 0;
  let pdfCount = 0;

  for (const mod of modules) {
    categories.add(mod.category);
    for (const sec of mod.sections) {
      for (const t of sec.topics) {
        topicCount += 1;
        if (t.pdfUrl) {
          pdfCount += 1;
        }
      }
    }
  }

  return {
    moduleCount: modules.length,
    topicCount,
    pdfCount,
    categoryCount: categories.size,
  };
}

export function getSubjectSummaries(modules: MateriModule[]): SubjectSummary[] {
  const map = new Map<CategoryKey, SubjectSummary>();
  for (const mod of modules) {
    const existing = map.get(mod.category) ?? {
      category: mod.category,
      moduleCount: 0,
      topicCount: 0,
      pdfCount: 0,
    };
    existing.moduleCount += 1;
    for (const sec of mod.sections) {
      for (const topic of sec.topics) {
        existing.topicCount += 1;
        if (topic.pdfUrl) {
          existing.pdfCount += 1;
        }
      }
    }
    map.set(mod.category, existing);
  }
  return Array.from(map.values());
}

export type MarkdownBlock =
  | { type: 'heading'; level: 1 | 2 | 3; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'unordered_list'; items: string[] }
  | { type: 'ordered_list'; items: string[] }
  | { type: 'table'; headers: string[]; rows: string[][] }
  | { type: 'formula_box'; lines: string[] }
  | { type: 'blockquote'; text: string }
  | { type: 'hr' };

export function normalizeAcademicMath(input: string): string {
  let text = input;

  // Convert common LaTeX commands into clean Unicode math symbols
  const latexReplacements: Array<[RegExp, string]> = [
    [/\\rightleftharpoons/g, '⇌'],
    [/\\leftrightarrow/g, '↔'],
    [/\\rightarrow|\\longrightarrow|\\to(?![a-zA-Z])/g, '→'],
    [/\\leftarrow|\\longleftarrow/g, '←'],
    [/\\Rightarrow/g, '⇒'],
    [/\\times/g, '×'],
    [/\\cdot/g, '·'],
    [/\\div/g, '÷'],
    [/\\pm/g, '±'],
    [/\\leq|\\le(?![a-zA-Z])/g, '≤'],
    [/\\geq|\\ge(?![a-zA-Z])/g, '≥'],
    [/\\neq/g, '≠'],
    [/\\approx/g, '≈'],
    [/\\equiv/g, '≡'],
    [/\\infty/g, '∞'],
    [/\\Delta/g, 'Δ'],
    [/\\Sigma|\\sum/g, 'Σ'],
    [/\\Omega/g, 'Ω'],
    [/\\alpha/g, 'α'],
    [/\\beta/g, 'β'],
    [/\\gamma/g, 'γ'],
    [/\\lambda/g, 'λ'],
    [/\\theta/g, 'θ'],
    [/\\pi/g, 'π'],
    [/\\mu/g, 'μ'],
    [/\\rho/g, 'ρ'],
    [/\\degree|\\circ/g, '°'],
    [/\\sqrt\{([^}]+)\}/g, '√($1)'],
    [/\\frac\{([^}]+)\}\{([^}]+)\}/g, '($1 / $2)'],
    [/\\text\{([^}]+)\}/g, '$1'],
    [/\\mathrm\{([^}]+)\}/g, '$1'],
    [/\\mathbf\{([^}]+)\}/g, '$1'],
  ];

  for (const [pattern, replacement] of latexReplacements) {
    text = text.replace(pattern, replacement);
  }

  // Strip $$...$$ and inline $...$ math delimiters when not currency
  text = text.replace(/\$\$([\s\S]+?)\$\$/g, '$1');
  text = text.replace(/\$([^$\n]+?)\$/g, '$1');

  // Clean simple LaTeX braces around sub/superscripts e.g. H_{2}O -> H₂O or x^{2} -> x²
  text = text.replace(/\^\{?2\}?/g, '²').replace(/\^\{?3\}?/g, '³');
  text = text.replace(/_\{([^}]+)\}/g, '$1').replace(/\^\{([^}]+)\}/g, '^$1');

  return text;
}

function splitTableRow(line: string): string[] {
  const cleaned = line.trim().replace(/^\|/, '').replace(/\|$/, '');
  return cleaned.split('|').map((cell) => normalizeAcademicMath(cell.trim()));
}

function isTableSeparatorLine(line: string): boolean {
  const trimmed = line.trim();
  if (!trimmed.includes('|') && !trimmed.includes('-')) return false;
  const cells = trimmed.replace(/^\|/, '').replace(/\|$/, '').split('|');
  return cells.length > 0 && cells.every((c) => /^:?-{2,}:?$/.test(c.trim()));
}

export function parseSafeMarkdownBlocks(markdown: string): MarkdownBlock[] {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const blocks: MarkdownBlock[] = [];

  let i = 0;
  while (i < lines.length) {
    const raw = lines[i];
    const trimmed = raw.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Handle fenced blocks: unwrap markdown/prose blocks as normal markdown instead of rendering code!
    if (trimmed.startsWith('```')) {
      const lang = trimmed.slice(3).trim().toLowerCase();
      const innerLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        innerLines.push(lines[i]);
        i++;
      }
      i++;
      const innerText = innerLines.join('\n').trim();
      if (!innerText) continue;

      const isWrappedProse =
        lang === '' ||
        lang === 'markdown' ||
        lang === 'md' ||
        lang === 'text' ||
        lang === 'txt' ||
        lang === 'latex' ||
        lang === 'math';

      if (isWrappedProse) {
        const hasMarkdownStructure = /^(#{1,6}\s|[-*+]\s|\d+\.\s|\|)/m.test(innerText);
        if (hasMarkdownStructure || lang === 'markdown' || lang === 'md') {
          blocks.push(...parseSafeMarkdownBlocks(innerText));
        } else {
          blocks.push({
            type: 'formula_box',
            lines: innerLines.map((l) => normalizeAcademicMath(l.trim())).filter(Boolean),
          });
        }
      } else {
        blocks.push({
          type: 'formula_box',
          lines: innerLines.map((l) => normalizeAcademicMath(l)).filter((l) => l.trim().length > 0),
        });
      }
      continue;
    }

    if (/^[-*_]{3,}$/.test(trimmed)) {
      blocks.push({ type: 'hr' });
      i++;
      continue;
    }

    // Parse Markdown tables
    if (
      trimmed.includes('|') &&
      i + 1 < lines.length &&
      isTableSeparatorLine(lines[i + 1])
    ) {
      const headers = splitTableRow(trimmed);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().includes('|')) {
        rows.push(splitTableRow(lines[i]));
        i++;
      }
      blocks.push({ type: 'table', headers, rows });
      continue;
    }

    const headingMatch = trimmed.match(/^(#{1,6})\s+(.+)$/);
    if (headingMatch) {
      const rawLevel = headingMatch[1].length;
      const level = (rawLevel <= 1 ? 1 : rawLevel === 2 ? 2 : 3) as 1 | 2 | 3;
      blocks.push({
        type: 'heading',
        level,
        text: normalizeAcademicMath(headingMatch[2].trim()),
      });
      i++;
      continue;
    }

    if (trimmed.startsWith('>')) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      blocks.push({
        type: 'blockquote',
        text: normalizeAcademicMath(quoteLines.join(' ')),
      });
      continue;
    }

    if (/^[-*+]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*+]\s+/.test(lines[i].trim())) {
        items.push(normalizeAcademicMath(lines[i].trim().replace(/^[-*+]\s+/, '')));
        i++;
      }
      blocks.push({ type: 'unordered_list', items });
      continue;
    }

    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(normalizeAcademicMath(lines[i].trim().replace(/^\d+\.\s+/, '')));
        i++;
      }
      blocks.push({ type: 'ordered_list', items });
      continue;
    }

    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].trim().startsWith('```') &&
      !/^(#{1,6})\s+/.test(lines[i].trim()) &&
      !lines[i].trim().startsWith('>') &&
      !/^[-*+]\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim()) &&
      !/^[-*_]{3,}$/.test(lines[i].trim()) &&
      !(lines[i].trim().includes('|') && i + 1 < lines.length && isTableSeparatorLine(lines[i + 1]))
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }
    blocks.push({
      type: 'paragraph',
      text: normalizeAcademicMath(paraLines.join(' ')),
    });
  }

  return blocks;
}

export interface PdfTextPositionItem {
  str?: string;
  transform?: number[];
  width?: number;
  height?: number;
}

export function findPdfBrandMaskPdfRect(
  items: PdfTextPositionItem[],
  pageHeight: number
): [number, number, number, number] | null {
  for (const item of items) {
    const text = item.str ?? '';
    if (!/materi\s*78|materi78\.co\.nr/i.test(text)) {
      continue;
    }
    const t = item.transform;
    if (!t || t.length < 6) {
      continue;
    }
    const x = t[4];
    const y = t[5];
    if (y < pageHeight - 80) {
      continue;
    }
    const w = Math.max(item.width ?? 0, 69);
    const h = Math.max(item.height ?? 0, 10);
    return [
      Math.max(0, x - 44),
      Math.max(0, y - 9),
      x + w + 22,
      Math.min(pageHeight, y + h + 16),
    ];
  }
  return null;
}

