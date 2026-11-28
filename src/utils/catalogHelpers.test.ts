import test from 'node:test';
import assert from 'node:assert/strict';
import { MATERI78_MODULES } from '../data/materi78Catalog.ts';
import {
  filterCatalog,
  findPdfBrandMaskPdfRect,
  findTopicById,
  getAdjacentTopics,
  getCatalogTotals,
  getSubjectSummaries,
  normalizeAcademicMath,
  parseSafeMarkdownBlocks,
} from './catalogHelpers.ts';

test('catalog contains all 23 modules and 200 topics', () => {
  const totals = getCatalogTotals(MATERI78_MODULES);
  assert.equal(totals.moduleCount, 23);
  assert.equal(totals.topicCount, 200);
  assert.equal(totals.pdfCount, 158);
  assert.equal(totals.categoryCount, 8);
});

test('filterCatalog filters by category, search query, and PDF availability', () => {
  const bioOnly = filterCatalog(MATERI78_MODULES, {
    category: 'BIOLOGI',
    query: '',
    onlyWithPdf: false,
  });
  assert.equal(bioOnly.length, 4);

  const dnaSearch = filterCatalog(MATERI78_MODULES, {
    category: 'ALL',
    query: 'replikasi dna',
    onlyWithPdf: true,
  });
  assert.equal(dnaSearch.length, 1);
  assert.equal(dnaSearch[0].id, 'biologi-4');
  assert.equal(dnaSearch[0].sections[0].topics[0].title, 'REPLIKASI DNA DAN SINTESIS PROTEIN');
});

test('findTopicById and getAdjacentTopics resolve cleanly', () => {
  const firstMod = MATERI78_MODULES[0];
  const firstTopic = firstMod.sections[0].topics[0];
  const found = findTopicById(MATERI78_MODULES, firstTopic.id);
  assert.equal(found?.title, firstTopic.title);

  const adj = getAdjacentTopics(MATERI78_MODULES, firstTopic.id);
  assert.equal(adj.prev, null);
  assert.ok(adj.next !== null);
});

test('getSubjectSummaries aggregates all 8 subjects accurately', () => {
  const summaries = getSubjectSummaries(MATERI78_MODULES);
  assert.equal(summaries.length, 8);
  const kimia = summaries.find((s) => s.category === 'KIMIA');
  assert.ok(kimia);
  assert.equal(kimia.moduleCount, 4);
  assert.equal(kimia.topicCount, 36);
  assert.equal(kimia.pdfCount, 32);
});

test('normalizeAcademicMath cleans LaTeX arrows and symbols into Unicode', () => {
  assert.equal(normalizeAcademicMath('`Pita DNA` $\\rightarrow$ `Nukleosom`'), '`Pita DNA` → `Nukleosom`');
  assert.equal(normalizeAcademicMath('$\\Delta H = \\frac{a}{b}$'), 'Δ H = (a / b)');
});

test('parseSafeMarkdownBlocks unwraps markdown fences and parses tables cleanly', () => {
  const sample = `\`\`\`markdown
### Ringkasan
- Poin satu
- Poin dua

| Pembeda | DNA | RNA |
| :--- | :--- | :--- |
| Bentuk | Ganda | Tunggal |
\`\`\`

\`\`\`
E = m × c^2
\`\`\`
`;
  const blocks = parseSafeMarkdownBlocks(sample);
  assert.equal(blocks[0].type, 'heading');
  assert.equal(blocks[1].type, 'unordered_list');
  assert.equal(blocks[2].type, 'table');
  assert.equal(blocks[3].type, 'formula_box');
});

test('findPdfBrandMaskPdfRect detects top header materi78 badge bounds', () => {
  const rect = findPdfBrandMaskPdfRect(
    [
      { str: 'Substansi Gen', transform: [1, 0, 0, 1, 28, 771], width: 144, height: 22 },
      { str: 'materi78.co.nr', transform: [1, 0, 0, 1, 64, 804], width: 69, height: 10 },
    ],
    841.92
  );
  assert.deepEqual(rect, [20, 795, 155, 830]);

  const none = findPdfBrandMaskPdfRect(
    [{ str: 'materi78.co.nr', transform: [1, 0, 0, 1, 64, 200], width: 69, height: 10 }],
    841.92
  );
  assert.equal(none, null);
});
