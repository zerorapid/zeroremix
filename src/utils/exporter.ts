import type { ComputedPalette, DesignTokens } from '../types/studio';

export function buildTokenCssBlock(tokens: DesignTokens, palette: ComputedPalette): string {
  return `:root {
  color-scheme: ${palette.isDark ? 'dark' : 'light'};
  --font-display: '${tokens.headingFont}', system-ui, sans-serif;
  --font-body: '${tokens.bodyFont}', system-ui, sans-serif;
  --color-accent: ${palette.safeAccent};
  --color-on-accent: ${palette.onAccent};
  --color-text: ${palette.fg};
  --color-surface: ${palette.bg};
  --color-muted: ${palette.muted};
  --color-border: ${palette.border};
  --color-tint: ${palette.tint};
  --color-tint-ink: ${palette.tintInk};
  --section-spacing: ${tokens.sectionSpacing}px;
  --corner-radius: ${tokens.cornerRadius}px;
  --card-padding: ${tokens.cardPadding}px;
  --grid-gap: ${tokens.gridGap}px;
}`;
}

function cleanStageElement(stageEl: HTMLElement): string {
  const clone = stageEl.cloneNode(true) as HTMLElement;
  clone.querySelectorAll('[contenteditable]').forEach((el) => {
    el.removeAttribute('contenteditable');
  });
  clone.querySelectorAll('[data-studio-only]').forEach((el) => el.remove());
  return clone.innerHTML.replace(/></g, '>\n<');
}

export function extractStageHtml(
  stageOrList: HTMLElement | HTMLElement[] | null
): string {
  if (!stageOrList) return '';
  const list = Array.isArray(stageOrList) ? stageOrList : [stageOrList];
  return list
    .filter((el): el is HTMLElement => Boolean(el))
    .map((el) => cleanStageElement(el))
    .join('\n\n');
}

export function buildStandaloneHtml(
  title: string,
  stageOrList: HTMLElement | HTMLElement[] | null,
  tokens: DesignTokens,
  palette: ComputedPalette
): string {
  const innerHtml = extractStageHtml(stageOrList);
  const tokenCss = buildTokenCssBlock(tokens, palette);
  const fonts = Array.from(new Set([tokens.headingFont, tokens.bodyFont]))
    .map((f) => `family=${encodeURIComponent(f)}:wght@400;500;600;700;800`)
    .join('&');

  return `<!doctype html>
<html lang="en" class="${palette.isDark ? 'dark' : ''}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${title}</title>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?${fonts}&display=swap" />
  <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
  <style>
${tokenCss}
    body {
      margin: 0;
      background: var(--color-surface);
      color: var(--color-text);
      font-family: var(--font-body);
      -webkit-font-smoothing: antialiased;
    }
    h1, h2, h3, h4 {
      font-family: var(--font-display);
      letter-spacing: -0.025em;
    }
    :root {
      --zs-fd: '${tokens.headingFont}';
      --zs-fb: '${tokens.bodyFont}';
      --zs-accent: ${tokens.accentColor};
      --zs-safe-accent: ${palette.safeAccent};
      --zs-accent-text: ${palette.safeAccentText};
      --zs-on-accent: ${palette.onAccent};
      --zs-fg: ${palette.fg};
      --zs-bg: ${palette.bg};
      --zs-muted: ${palette.muted};
      --zs-border: ${palette.border};
      --zs-soft: ${palette.soft};
      --zs-tint: ${palette.tint};
      --zs-tint-ink: ${palette.tintInk};
      --zs-ph: ${palette.placeholder};
      --zs-space: ${tokens.sectionSpacing}px;
      --zs-radius: ${tokens.cornerRadius}px;
      --zs-control-r: ${Math.max(6, Math.round(tokens.cornerRadius * 0.5))}px;
      --zs-pad: ${tokens.cardPadding}px;
      --zs-gap: ${tokens.gridGap}px;
    }
    .zs-stage {
      container-type: inline-size;
      background: var(--zs-bg);
      color: var(--zs-fg);
      font-family: var(--zs-fb), system-ui, sans-serif;
    }
    .zs-stage h1 { font-size: clamp(1.9rem, 4.4cqw, 3.25rem); font-weight: 700; line-height: 1.08; }
    .zs-stage h2 { font-size: clamp(1.4rem, 2.9cqw, 2.15rem); font-weight: 700; line-height: 1.14; }
    .zs-stage h3 { font-size: 1.0625rem; font-weight: 600; line-height: 1.32; }
    .zs-stage p { color: var(--zs-muted); }
  </style>
</head>
<body>
  <main class="zs-stage">
    ${innerHtml}
  </main>
</body>
</html>`;
}

export function toPascalCaseComponentName(raw: string, fallback = 'ZeroStudioSection'): string {
  const cleaned = raw
    .replace(/[^a-zA-Z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join('');
  if (!cleaned) return fallback;
  return /^[0-9]/.test(cleaned) ? `Section${cleaned}` : cleaned;
}

const VOID_TAGS = new Set([
  'area',
  'base',
  'br',
  'col',
  'embed',
  'hr',
  'img',
  'input',
  'link',
  'meta',
  'param',
  'source',
  'track',
  'wbr',
  'path',
  'circle',
  'rect',
  'line',
  'polygon',
  'polyline',
  'ellipse',
  'stop',
]);

const ATTR_MAP: Record<string, string> = {
  class: 'className',
  for: 'htmlFor',
  tabindex: 'tabIndex',
  readonly: 'readOnly',
  maxlength: 'maxLength',
  minlength: 'minLength',
  colspan: 'colSpan',
  rowspan: 'rowSpan',
  contenteditable: 'contentEditable',
  autocomplete: 'autoComplete',
  autofocus: 'autoFocus',
  novalidate: 'noValidate',
  viewbox: 'viewBox',
  preserveaspectratio: 'preserveAspectRatio',
  'stroke-width': 'strokeWidth',
  'stroke-linecap': 'strokeLinecap',
  'stroke-linejoin': 'strokeLinejoin',
  'stroke-dasharray': 'strokeDasharray',
  'stroke-dashoffset': 'strokeDashoffset',
  'fill-rule': 'fillRule',
  'clip-rule': 'clipRule',
  'clip-path': 'clipPath',
  'stop-color': 'stopColor',
  'stop-opacity': 'stopOpacity',
  'font-family': 'fontFamily',
  'font-size': 'fontSize',
  'text-anchor': 'textAnchor',
};

const BOOLEAN_ATTRS = new Set(['disabled', 'required', 'checked', 'readOnly', 'multiple', 'hidden', 'noValidate']);

function cssPropToCamel(prop: string): string {
  if (prop.startsWith('--')) return prop;
  return prop.replace(/-([a-z])/g, (_, ch: string) => ch.toUpperCase());
}

function parseInlineStyleToJsx(styleText: string): string {
  const pairs: string[] = [];
  let current = '';
  let parenDepth = 0;

  for (let i = 0; i < styleText.length; i++) {
    const ch = styleText[i];
    if (ch === '(') parenDepth++;
    else if (ch === ')' && parenDepth > 0) parenDepth--;
    if (ch === ';' && parenDepth === 0) {
      if (current.trim()) pairs.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  if (current.trim()) pairs.push(current.trim());

  const entries = pairs
    .map((decl) => {
      const colonIdx = decl.indexOf(':');
      if (colonIdx === -1) return null;
      const rawKey = decl.slice(0, colonIdx).trim();
      const rawVal = decl.slice(colonIdx + 1).trim();
      if (!rawKey || !rawVal) return null;
      const key = cssPropToCamel(rawKey);
      const formattedKey = rawKey.startsWith('--') ? `'${key}'` : key;
      const escapedVal = rawVal.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
      return `${formattedKey}: '${escapedVal}'`;
    })
    .filter((entry): entry is string => Boolean(entry));

  if (entries.length === 0) return '';
  return `{{ ${entries.join(', ')} }}`;
}

function escapeJsxText(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\{/g, "{'{'}")
    .replace(/\}/g, "{'}'}");
}

function serializeNodeToTsx(node: Node, depth: number): string {
  const indent = '  '.repeat(depth);

  if (node.nodeType === Node.TEXT_NODE) {
    const raw = node.textContent ?? '';
    if (!raw.trim()) return '';
    return `${indent}${escapeJsxText(raw.replace(/\s+/g, ' ').trim())}`;
  }

  if (node.nodeType !== Node.ELEMENT_NODE) return '';
  const el = node as HTMLElement;
  const tag = el.tagName.toLowerCase();

  // Skip studio-only controls
  if (el.hasAttribute('data-studio-only')) return '';

  const attrs: string[] = [];
  for (let i = 0; i < el.attributes.length; i++) {
    const attr = el.attributes[i];
    const name = attr.name;
    const val = attr.value;

    if (name === 'contenteditable') continue;
    if (name === 'style') {
      const jsxStyle = parseInlineStyleToJsx(val);
      if (jsxStyle) attrs.push(`style=${jsxStyle}`);
      continue;
    }

    const jsxName = ATTR_MAP[name.toLowerCase()] ?? name;
    if (BOOLEAN_ATTRS.has(jsxName)) {
      if (val !== 'false') attrs.push(jsxName);
      continue;
    }
    if (jsxName === 'defaultValue') {
      attrs.push(`defaultValue=${JSON.stringify(val)}`);
      continue;
    }
    if (tag === 'input' && jsxName === 'value') {
      attrs.push(`defaultValue=${JSON.stringify(val)}`);
      continue;
    }
    attrs.push(`${jsxName}=${JSON.stringify(val)}`);
  }

  const attrStr = attrs.length > 0 ? ' ' + attrs.join(' ') : '';

  if (VOID_TAGS.has(tag)) {
    return `${indent}<${tag}${attrStr} />`;
  }

  const childrenOut = Array.from(el.childNodes)
    .map((child) => serializeNodeToTsx(child, depth + 1))
    .filter(Boolean);

  if (childrenOut.length === 0) {
    return `${indent}<${tag}${attrStr} />`;
  }

  if (childrenOut.length === 1 && !childrenOut[0].trimStart().startsWith('<')) {
    return `${indent}<${tag}${attrStr}>${childrenOut[0].trim()}</${tag}>`;
  }

  return `${indent}<${tag}${attrStr}>\n${childrenOut.join('\n')}\n${indent}</${tag}>`;
}

export function buildReactTsx(
  componentName: string,
  stageOrList: HTMLElement | HTMLElement[] | null,
  tokens: DesignTokens,
  palette: ComputedPalette
): string {
  const rawHtml = extractStageHtml(stageOrList);
  const parser = new DOMParser();
  const doc = parser.parseFromString(`<div id="zs-export-root">${rawHtml}</div>`, 'text/html');
  const root = doc.getElementById('zs-export-root');

  const bodyLines = root
    ? Array.from(root.childNodes)
        .map((child) => serializeNodeToTsx(child, 3))
        .filter(Boolean)
        .join('\n')
    : '';

  const themeVars: Record<string, string> = {
    '--zs-fd': `'${tokens.headingFont}', system-ui, sans-serif`,
    '--zs-fb': `'${tokens.bodyFont}', system-ui, sans-serif`,
    '--zs-accent': tokens.accentColor,
    '--zs-safe-accent': palette.safeAccent,
    '--zs-accent-text': palette.safeAccentText,
    '--zs-on-accent': palette.onAccent,
    '--zs-fg': palette.fg,
    '--zs-bg': palette.bg,
    '--zs-muted': palette.muted,
    '--zs-border': palette.border,
    '--zs-soft': palette.soft,
    '--zs-tint': palette.tint,
    '--zs-tint-ink': palette.tintInk,
    '--zs-ph': palette.placeholder,
    '--zs-space': `${tokens.sectionSpacing}px`,
    '--zs-radius': `${tokens.cornerRadius}px`,
    '--zs-control-r': `${Math.max(6, Math.round(tokens.cornerRadius * 0.5))}px`,
    '--zs-pad': `${tokens.cardPadding}px`,
    '--zs-gap': `${tokens.gridGap}px`,
    backgroundColor: palette.bg,
    color: palette.fg,
    fontFamily: `'${tokens.bodyFont}', system-ui, sans-serif`,
  };

  const formattedThemeEntries = Object.entries(themeVars)
    .map(([k, v]) => `  '${k}': ${JSON.stringify(v)},`)
    .join('\n');

  return `import React from 'react';

const themeTokens = {
${formattedThemeEntries}
} as React.CSSProperties;

export const ${componentName}: React.FC = () => {
  return (
    <div
      className="zs-stage @container w-full${palette.isDark ? ' dark' : ''}"
      style={themeTokens}
    >
${bodyLines}
    </div>
  );
};

export default ${componentName};
`;
}
