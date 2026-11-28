import React from 'react';
import { parseSafeMarkdownBlocks } from '../utils/catalogHelpers.ts';

function renderInlineFormatting(text: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  const tokenRegex = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyCounter = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      parts.push(
        <strong key={keyCounter++} className="font-semibold text-slate-900">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith('*') && token.endsWith('*')) {
      parts.push(
        <em key={keyCounter++} className="italic text-slate-800">
          {token.slice(1, -1)}
        </em>
      );
    } else if (token.startsWith('`') && token.endsWith('`')) {
      parts.push(
        <span
          key={keyCounter++}
          className="rounded bg-blue-50 px-1.5 py-0.5 font-medium text-blue-900"
        >
          {token.slice(1, -1)}
        </span>
      );
    }
    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts;
}

interface SafeMarkdownProps {
  content: string;
  compact?: boolean;
}

export function SafeMarkdown({ content, compact = false }: SafeMarkdownProps) {
  const blocks = parseSafeMarkdownBlocks(content);

  return (
    <div
      className={
        compact
          ? 'space-y-2.5 text-sm leading-relaxed text-slate-700'
          : 'space-y-4 text-[15px] leading-relaxed text-slate-700'
      }
    >
      {blocks.map((block, index) => {
        if (block.type === 'heading') {
          if (block.level === 1) {
            return (
              <h2 key={index} className="pt-2 text-lg font-bold text-slate-900">
                {renderInlineFormatting(block.text)}
              </h2>
            );
          }
          if (block.level === 2) {
            return (
              <h3 key={index} className="pt-1.5 text-base font-semibold text-slate-900">
                {renderInlineFormatting(block.text)}
              </h3>
            );
          }
          return (
            <h4 key={index} className="pt-1 text-sm font-semibold text-blue-800">
              {renderInlineFormatting(block.text)}
            </h4>
          );
        }

        if (block.type === 'paragraph') {
          return (
            <p key={index} className="text-slate-700">
              {renderInlineFormatting(block.text)}
            </p>
          );
        }

        if (block.type === 'unordered_list') {
          return (
            <ul key={index} className="list-disc space-y-1.5 pl-5 text-slate-700">
              {block.items.map((item, itemIdx) => (
                <li key={itemIdx}>{renderInlineFormatting(item)}</li>
              ))}
            </ul>
          );
        }

        if (block.type === 'ordered_list') {
          return (
            <ol key={index} className="list-decimal space-y-1.5 pl-5 text-slate-700">
              {block.items.map((item, itemIdx) => (
                <li key={itemIdx}>{renderInlineFormatting(item)}</li>
              ))}
            </ol>
          );
        }

        if (block.type === 'table') {
          return (
            <div key={index} className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 text-slate-900">
                  <tr>
                    {block.headers.map((header, hIdx) => (
                      <th key={hIdx} className="px-3.5 py-2.5 font-semibold">
                        {renderInlineFormatting(header)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {block.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-slate-50/60">
                      {block.headers.map((_, cIdx) => (
                        <td key={cIdx} className="px-3.5 py-2.5 align-top text-slate-700">
                          {renderInlineFormatting(row[cIdx] ?? '')}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }

        if (block.type === 'blockquote') {
          return (
            <blockquote
              key={index}
              className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 font-serif text-slate-700 italic"
            >
              {renderInlineFormatting(block.text)}
            </blockquote>
          );
        }

        if (block.type === 'formula_box') {
          return (
            <div
              key={index}
              className="space-y-1 rounded-lg border border-slate-200 bg-white px-4 py-3 font-serif text-sm leading-relaxed text-slate-900"
            >
              {block.lines.map((line, lineIdx) => (
                <p key={lineIdx}>{renderInlineFormatting(line)}</p>
              ))}
            </div>
          );
        }

        return <hr key={index} className="border-slate-200" />;
      })}
    </div>
  );
}
