import React, { useEffect, useMemo, useState } from 'react';
import { Check, Code2, Copy, Download, X } from '../icons/AnimatedIcons';
import type { ComputedPalette, DesignTokens } from '../../types/studio';
import {
  buildReactTsx,
  buildStandaloneHtml,
  buildTokenCssBlock,
  toPascalCaseComponentName,
} from '../../utils/exporter';

export interface ExportTarget {
  title: string;
  subtitle: string;
  slug: string;
  componentBaseName: string;
  elements: HTMLElement[];
}

interface ExportModalProps {
  target: ExportTarget | null;
  onClose: () => void;
  tokens: DesignTokens;
  palette: ComputedPalette;
  onToast: (msg: string) => void;
}

export const ExportModal: React.FC<ExportModalProps> = ({
  target,
  onClose,
  tokens,
  palette,
  onToast,
}) => {
  const [format, setFormat] = useState<'tsx' | 'html' | 'ai'>('tsx');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!target) return;
    setCopied(false);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [target, onClose]);

  const tsxCode = useMemo(() => {
    if (!target) return '';
    return buildReactTsx(
      toPascalCaseComponentName(target.componentBaseName),
      target.elements,
      tokens,
      palette
    );
  }, [target, tokens, palette]);

  const htmlCode = useMemo(() => {
    if (!target) return '';
    return buildStandaloneHtml(target.title, target.elements, tokens, palette);
  }, [target, tokens, palette]);

  const aiPromptCode = useMemo(() => {
    if (!target) return '';
    const tokenCss = buildTokenCssBlock(tokens, palette);
    return `# ZeroStudio AI Website Blueprint — ${target.title}

Use this exact layout hierarchy and design token system to build a production-ready website in React + Tailwind CSS (or Next.js).

## 1. Page & Hierarchy Context
- **Blueprint / Target**: ${target.title}
- **Summary**: ${target.subtitle}
- **Sections Included**: ${target.elements.length}

## 2. Design Tokens (CSS Variables)
Bind all surfaces, typography, spacing, and radii to these exact tokens:
\`\`\`css
${tokenCss}
\`\`\`

## 3. Rules for AI Code Generation
1. **Strict Token Binding**: Never hardcode raw hex colors or arbitrary radii; use the CSS variables above.
2. **Conversion-First Hierarchy**: Keep one primary CTA per viewport, clear visual contrast, and \`tabular-nums\` for all metrics/pricing.
3. **Responsive & Accessible**: Ensure mobile-first 390px zero horizontal overflow, keyboard navigation, and semantic HTML landmarks.
4. **Reference Markup**: Match the structure, copy slots, and section cadence of the exported \`${target.slug}.tsx\` / \`${target.slug}.html\` from ZeroStudio.
`;
  }, [target, tokens, palette]);

  if (!target) return null;

  const activeCode =
    format === 'tsx' ? tsxCode : format === 'html' ? htmlCode : aiPromptCode;
  const lineCount = activeCode.split('\n').length;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeCode);
      setCopied(true);
      onToast(
        format === 'tsx'
          ? 'React TSX copied'
          : format === 'html'
            ? 'Standalone HTML copied'
            : 'AI Blueprint Prompt copied'
      );
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      onToast('Clipboard access unavailable');
    }
  };

  const handleDownload = () => {
    const ext = format === 'tsx' ? 'tsx' : format === 'html' ? 'html' : 'md';
    const mime =
      format === 'tsx'
        ? 'text/typescript'
        : format === 'html'
          ? 'text/html'
          : 'text/markdown';
    const blob = new Blob([activeCode], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${target.slug}.${ext}`;
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    onToast(`Downloaded ${target.slug}.${ext}`);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Export ${target.title}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[110] flex items-center justify-center bg-black/55 p-4 backdrop-blur-md sm:p-6"
    >
      <div className="flex max-h-[88vh] w-full max-w-[820px] flex-col overflow-hidden rounded-[22px] border border-black/10 bg-white text-[#1d1d1f] shadow-2xl">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.08] bg-[#fbfbfd] px-5 py-3.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[9px] bg-[#fc8019] text-[#111111]">
              <Code2 className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <h2 className="truncate text-[15px] font-bold tracking-tight text-[#1d1d1f]">
                Export · {target.title}
              </h2>
              <p className="truncate text-xs text-[#6e6e73]">{target.subtitle}</p>
            </div>
          </div>

          <button
            type="button"
            aria-label="Close export dialog"
            onClick={onClose}
            className="grid h-8 w-8 place-items-center rounded-full bg-black/[0.05] text-[#1d1d1f] transition-colors hover:bg-black/10"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Format Tabs & Actions Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-black/[0.06] bg-white px-5 py-2.5">
          <div
            role="tablist"
            aria-label="Export code format"
            className="inline-flex items-center gap-0.5 rounded-[10px] bg-black/[0.055] p-0.5"
          >
            {(
              [
                { key: 'tsx', label: 'React + Tailwind TSX' },
                { key: 'html', label: 'Standalone HTML' },
                { key: 'ai', label: 'AI Prompt & Blueprint' },
              ] as const
            ).map((tab) => {
              const active = format === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFormat(tab.key)}
                  className={`h-7.5 rounded-[8px] px-3 text-xs font-semibold transition-all ${
                    active
                      ? 'bg-[#fc8019] text-[#111111] shadow-2xs'
                      : 'text-[#6e6e73] hover:text-[#1d1d1f]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden text-xs font-medium text-[#6e6e73] tabular-nums sm:inline">
              {lineCount} lines · {palette.isDark ? 'Dark tokens' : 'Light tokens'}
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex h-8 items-center gap-1.5 rounded-[9px] bg-[#1d1d1f] px-3 text-xs font-semibold text-white transition-colors hover:bg-black"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? 'Copied' : 'Copy code'}</span>
            </button>
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex h-8 items-center gap-1.5 rounded-[9px] border border-black/12 bg-white px-3 text-xs font-semibold text-[#1d1d1f] transition-colors hover:bg-black/[0.04]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>.{format}</span>
            </button>
          </div>
        </div>

        {/* Formatted Code Preview (Sans-serif only — zero monospace) */}
        <div className="flex-1 overflow-auto bg-[#141416] p-5 text-[#f5f5f7]">
          <pre className="m-0 font-sans text-[12.5px] leading-[1.6] font-normal whitespace-pre-wrap tabular-nums select-all">
            {activeCode}
          </pre>
        </div>
      </div>
    </div>
  );
};
