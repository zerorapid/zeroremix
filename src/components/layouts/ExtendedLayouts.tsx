import React, { useState } from 'react';
import {
  Activity,
  ArrowRight,
  Bell,
  Check,
  CheckCheck,
  Command,
  FileCode2,
  Globe,
  Image,
  Laptop,
  Layers,
  Lock,
  Search,
  Server,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Terminal,
  TrendingUp,
  WandSparkles,
  Webhook,
  Zap,
} from '../icons/AnimatedIcons';
import { LogoFigma, LogoGitHub, LogoStripe } from '../icons/BrandIcons';
import { PlaceholderSlot } from '../studio/PlaceholderSlot';
import {
  StageButton,
  StageCard,
  StageContainer,
  StageSection,
  type LayoutStageProps,
} from './LayoutShared';

/* L41: Command Palette (V0 Spotlight Menu | V1 Shortcut Split | V2 Compact Launcher) */
const COMMANDS = [
  { id: 'c1', group: 'Actions', label: 'Create new homepage layout', shortcut: '⌘ N', icon: Sparkles },
  { id: 'c2', group: 'Actions', label: 'Export standalone HTML & TSX', shortcut: '⌘ E', icon: FileCode2 },
  { id: 'c3', group: 'Navigation', label: 'Jump to Pricing & Plans', shortcut: 'G P', icon: Layers },
  { id: 'c4', group: 'Navigation', label: 'Open Contrast Diagnostics', shortcut: 'G A', icon: ShieldCheck },
  { id: 'c5', group: 'Workspace', label: 'Switch to Mobile 390px preview', shortcut: '⌘ 3', icon: Command },
  { id: 'c6', group: 'Workspace', label: 'Toggle inline copy editor', shortcut: '⌘ I', icon: Terminal },
];

export const LayoutL41CommandPalette: React.FC<LayoutStageProps> = ({ variant = 0, onToast }) => {
  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);

  const filtered = COMMANDS.filter(
    (c) =>
      !query.trim() ||
      c.label.toLowerCase().includes(query.trim().toLowerCase()) ||
      c.group.toLowerCase().includes(query.trim().toLowerCase())
  );

  const paletteCard = (
    <div
      style={{
        backgroundColor: 'var(--zs-bg)',
        borderColor: 'var(--zs-border)',
        borderRadius: 'var(--zs-radius)',
      }}
      className="overflow-hidden border shadow-[0_20px_50px_rgba(0,0,0,0.08)]"
    >
      <div
        style={{ borderColor: 'var(--zs-border)' }}
        className="flex items-center gap-3 border-b px-4 py-3"
      >
        <Search className="h-4 w-4 shrink-0 opacity-50" />
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setSelectedIdx(0);
          }}
          onKeyDown={(e) => {
            if (!filtered.length) return;
            if (e.key === 'ArrowDown') {
              e.preventDefault();
              setSelectedIdx((i) => (i + 1) % filtered.length);
            } else if (e.key === 'ArrowUp') {
              e.preventDefault();
              setSelectedIdx((i) => (i - 1 + filtered.length) % filtered.length);
            } else if (e.key === 'Enter') {
              e.preventDefault();
              const cmd = filtered[selectedIdx];
              if (cmd) onToast(`Executed: ${cmd.label}`);
            }
          }}
          placeholder="Type a command or search..."
          aria-label="Command palette search"
          style={{ color: 'var(--zs-fg)' }}
          className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:opacity-60"
        />
        <kbd
          style={{
            borderColor: 'var(--zs-border)',
            color: 'var(--zs-muted)',
          }}
          className="rounded border px-1.5 py-0.5 text-[10px] font-semibold tracking-tight"
        >
          ESC
        </kbd>
      </div>

      <div className="max-h-[280px] overflow-y-auto p-2">
        {filtered.length === 0 ? (
          <p className="py-6 text-center text-xs">No commands match “{query}”.</p>
        ) : (
          filtered.map((cmd, idx) => {
            const Icon = cmd.icon;
            const active = idx === selectedIdx;
            return (
              <button
                key={cmd.id}
                type="button"
                onMouseEnter={() => setSelectedIdx(idx)}
                onClick={() => onToast(`Executed: ${cmd.label}`)}
                style={{
                  backgroundColor: active ? 'var(--zs-tint)' : 'transparent',
                  color: active ? 'var(--zs-tint-ink)' : 'var(--zs-fg)',
                  borderRadius: 'var(--zs-control-r)',
                }}
                className="flex w-full items-center gap-3 px-3 py-2.5 text-left text-sm transition-colors"
              >
                <Icon className="h-4 w-4 shrink-0 opacity-80" />
                <span className="min-w-0 flex-1 truncate font-medium">{cmd.label}</span>
                <span
                  style={{ color: 'var(--zs-muted)' }}
                  className="hidden text-[11px] font-medium tracking-tight @sm:inline"
                >
                  {cmd.shortcut}
                </span>
              </button>
            );
          })
        )}
      </div>
    </div>
  );

  if (variant === 1) {
    return (
      <StageSection alt>
        <StageContainer>
          <div className="grid items-center gap-7 @2xl:grid-cols-[320px_1fr]">
            <div>
              <span
                data-icon-trigger
                style={{ color: 'var(--zs-accent-text)' }}
                className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase"
              >
                <Command className="h-3.5 w-3.5" />
                <span>Keyboard first</span>
              </span>
              <h2 className="mb-3">Navigate at keyboard speed</h2>
              <p className="mb-5 text-[15px]">
                Trigger layout jumps, contrast checks, and instant exports without leaving your home row.
              </p>
              <div className="flex flex-wrap gap-2 text-xs">
                {[
                  { key: '⌘ K', label: 'Search' },
                  { key: '↑ ↓', label: 'Navigate' },
                  { key: '↵', label: 'Execute' },
                ].map((k) => (
                  <span
                    key={k.key}
                    style={{
                      backgroundColor: 'var(--zs-bg)',
                      borderColor: 'var(--zs-border)',
                      color: 'var(--zs-fg)',
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-medium"
                  >
                    <strong style={{ color: 'var(--zs-accent-text)' }}>{k.key}</strong>
                    <span style={{ color: 'var(--zs-muted)' }}>{k.label}</span>
                  </span>
                ))}
              </div>
            </div>
            {paletteCard}
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  if (variant === 2) {
    return (
      <StageSection alt>
        <StageContainer>
          <div className="mx-auto max-w-[440px]">
            <div
              style={{
                backgroundColor: 'var(--zs-bg)',
                borderColor: 'var(--zs-border)',
                borderRadius: 'var(--zs-radius)',
              }}
              className="flex items-center gap-3 border px-4 py-3 shadow-md"
            >
              <Command className="h-4 w-4 shrink-0" style={{ color: 'var(--zs-accent-text)' }} />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && query.trim()) {
                    onToast(`Quick jump: ${query}`);
                  }
                }}
                placeholder="Quick action or layout ID..."
                aria-label="Compact command bar"
                style={{ color: 'var(--zs-fg)' }}
                className="min-w-0 flex-1 bg-transparent text-sm outline-none"
              />
              <StageButton size="sm" variant="primary" onClick={() => onToast('Quick launcher opened')}>
                Run
              </StageButton>
            </div>
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  return (
    <StageSection alt>
      <StageContainer>
        <div className="mx-auto max-w-[580px]">{paletteCard}</div>
      </StageContainer>
    </StageSection>
  );
};

/* L42: Interactive ROI Calculator (V0 Split Estimator | V1 Stacked Card | V2 Summary Strip) */
export const LayoutL42RoiCalculator: React.FC<LayoutStageProps> = ({ variant = 0, onToast }) => {
  const [designers, setDesigners] = useState(6);
  const [launches, setLaunches] = useState(4);

  const hoursSaved = designers * launches * 5;
  const annualSavings = hoursSaved * 12 * 85;
  const speedMultiplier = (1 + launches * 0.25).toFixed(1);

  const slidersPanel = (
    <div className="space-y-6">
      <div>
        <div className="mb-2 flex items-center justify-between text-sm font-semibold">
          <span>Product & design team size</span>
          <span style={{ color: 'var(--zs-accent-text)' }} className="tabular-nums">
            {designers} people
          </span>
        </div>
        <input
          type="range"
          min={1}
          max={30}
          value={designers}
          onChange={(e) => setDesigners(Number(e.target.value))}
          aria-label="Team size"
          className="zs-range w-full"
        />
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between text-sm font-semibold">
          <span>Page launches per month</span>
          <span style={{ color: 'var(--zs-accent-text)' }} className="tabular-nums">
            {launches} / mo
          </span>
        </div>
        <input
          type="range"
          min={1}
          max={16}
          value={launches}
          onChange={(e) => setLaunches(Number(e.target.value))}
          aria-label="Monthly launches"
          className="zs-range w-full"
        />
      </div>

      <StageButton
        variant="primary"
        onClick={() => onToast(`ROI report ready ($${annualSavings.toLocaleString()}/yr)`)}
      >
        Get full breakdown
      </StageButton>
    </div>
  );

  const metricsList = [
    { label: 'Hours saved monthly', value: `${hoursSaved} hrs` },
    { label: 'Estimated annual value', value: `$${annualSavings.toLocaleString()}` },
    { label: 'Delivery velocity', value: `${speedMultiplier}× faster` },
  ];

  if (variant === 1) {
    return (
      <StageSection alt title="Estimate your impact" centered>
        <StageContainer>
          <StageCard className="mx-auto max-w-2xl space-y-6">
            {slidersPanel}
            <div
              style={{ borderColor: 'var(--zs-border)' }}
              className="grid gap-4 border-t pt-5 @sm:grid-cols-3"
            >
              {metricsList.map((m) => (
                <div key={m.label}>
                  <span style={{ color: 'var(--zs-muted)' }} className="block text-xs">
                    {m.label}
                  </span>
                  <strong
                    style={{ fontFamily: 'var(--zs-fd)', color: 'var(--zs-accent-text)' }}
                    className="mt-0.5 block text-xl font-extrabold tabular-nums"
                  >
                    {m.value}
                  </strong>
                </div>
              ))}
            </div>
          </StageCard>
        </StageContainer>
      </StageSection>
    );
  }

  if (variant === 2) {
    return (
      <StageSection alt title="Estimate your impact">
        <StageContainer>
          <div className="grid gap-4 @2xl:grid-cols-3">
            {metricsList.map((metric) => (
              <StageCard key={metric.label}>
                <span style={{ color: 'var(--zs-muted)' }} className="block text-xs font-medium">
                  {metric.label}
                </span>
                <strong
                  style={{ fontFamily: 'var(--zs-fd)', color: 'var(--zs-accent-text)' }}
                  className="mt-1 block text-3xl font-extrabold tabular-nums"
                >
                  {metric.value}
                </strong>
              </StageCard>
            ))}
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  return (
    <StageSection alt title="Estimate your impact">
      <StageContainer>
        <div className="grid items-center gap-6 @2xl:grid-cols-2">
          <StageCard>{slidersPanel}</StageCard>

          <div className="grid gap-4 @sm:grid-cols-3 @2xl:grid-cols-1">
            {metricsList.map((metric) => (
              <div
                key={metric.label}
                style={{
                  backgroundColor: 'var(--zs-bg)',
                  borderColor: 'var(--zs-border)',
                  borderRadius: 'var(--zs-radius)',
                  padding: 'var(--zs-pad)',
                }}
                className="border"
              >
                <span style={{ color: 'var(--zs-muted)' }} className="block text-xs font-medium">
                  {metric.label}
                </span>
                <strong
                  style={{ fontFamily: 'var(--zs-fd)', color: 'var(--zs-accent-text)' }}
                  className="mt-1 block text-2xl font-extrabold tabular-nums @2xl:text-3xl"
                >
                  {metric.value}
                </strong>
              </div>
            ))}
          </div>
        </div>
      </StageContainer>
    </StageSection>
  );
};

/* L43: Changelog (V0 Filter Stream | V1 Compact Rail | V2 Release Grid) */
const RELEASES = [
  {
    version: 'v2.4',
    date: 'Dec 2026',
    type: 'New' as const,
    title: 'Multi-section Page Composer & React TSX export',
    notes: [
      'Stack favorite sections with three structural variants per component.',
      'True OLED and Slate dark-surface presets with automatic contrast pairing.',
    ],
  },
  {
    version: 'v2.3',
    date: 'Nov 2026',
    type: 'Improved' as const,
    title: 'Swiggy Orange contrast calibration',
    notes: [
      'Preserves vibrant surface fills while calibrating small text links for AA legibility.',
      'Added floating inline copy formatting toolbar.',
    ],
  },
  {
    version: 'v2.2',
    date: 'Oct 2026',
    type: 'Fixed' as const,
    title: 'Timeline alignment & keyboard navigation',
    notes: [
      'Rebuilt vertical milestone spine on an exact 3-column grid.',
      'Added ArrowLeft/ArrowRight navigation to gallery lightbox.',
    ],
  },
];

export const LayoutL43Changelog: React.FC<LayoutStageProps> = ({ variant = 0 }) => {
  const [filter, setFilter] = useState<'All' | 'New' | 'Improved' | 'Fixed'>('All');
  const items = RELEASES.filter((r) => filter === 'All' || r.type === filter);

  if (variant === 1) {
    return (
      <StageSection alt title="What’s new">
        <StageContainer>
          <div className="divide-y" style={{ borderColor: 'var(--zs-border)' }}>
            {RELEASES.map((rel) => (
              <div
                key={rel.version}
                style={{ borderColor: 'var(--zs-border)' }}
                className="flex flex-wrap items-center justify-between gap-3 py-4"
              >
                <div className="flex items-center gap-3">
                  <span
                    style={{ backgroundColor: 'var(--zs-tint)', color: 'var(--zs-tint-ink)' }}
                    className="rounded-md px-2 py-0.5 text-xs font-bold tabular-nums"
                  >
                    {rel.version}
                  </span>
                  <strong className="text-sm font-semibold">{rel.title}</strong>
                </div>
                <span style={{ color: 'var(--zs-muted)' }} className="text-xs">
                  {rel.date} · {rel.type}
                </span>
              </div>
            ))}
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  if (variant === 2) {
    return (
      <StageSection alt title="What’s new">
        <StageContainer>
          <div className="grid @2xl:grid-cols-3" style={{ gap: 'var(--zs-gap)' }}>
            {RELEASES.map((rel, idx) => (
              <StageCard key={rel.version} style={{ '--k': idx } as React.CSSProperties}>
                <div className="mb-2 flex items-center justify-between text-xs">
                  <span style={{ color: 'var(--zs-accent-text)' }} className="font-bold tabular-nums">
                    {rel.version}
                  </span>
                  <span style={{ color: 'var(--zs-muted)' }}>{rel.date}</span>
                </div>
                <h3 className="mb-2">{rel.title}</h3>
                <ul className="space-y-1.5 text-xs">
                  {rel.notes.map((n) => (
                    <li key={n} style={{ color: 'var(--zs-muted)' }}>
                      • {n}
                    </li>
                  ))}
                </ul>
              </StageCard>
            ))}
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  return (
    <StageSection alt title="What’s new">
      <StageContainer>
        <div className="mb-6 flex flex-wrap gap-2">
          {(
            [
              { key: 'All', label: 'All', icon: null },
              { key: 'New', label: 'New', icon: Sparkles },
              { key: 'Improved', label: 'Improved', icon: Zap },
              { key: 'Fixed', label: 'Fixed', icon: SlidersHorizontal },
            ] as const
          ).map((tab) => {
            const active = filter === tab.key;
            const TabIcon = tab.icon;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                style={{
                  backgroundColor: active ? 'var(--zs-safe-accent)' : 'var(--zs-bg)',
                  color: active ? 'var(--zs-on-accent)' : 'var(--zs-fg)',
                  borderColor: active ? 'var(--zs-safe-accent)' : 'var(--zs-border)',
                }}
                className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold transition-colors"
              >
                {TabIcon && <TabIcon active={active} className="h-3.5 w-3.5" />}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="space-y-4">
          {items.map((rel) => {
            const TypeIcon =
              rel.type === 'New' ? Sparkles : rel.type === 'Improved' ? Zap : SlidersHorizontal;
            return (
              <div
                key={rel.version}
                data-icon-trigger
                style={{
                  borderColor: 'var(--zs-border)',
                  borderRadius: 'var(--zs-radius)',
                  backgroundColor: 'var(--zs-bg)',
                  padding: 'var(--zs-pad)',
                }}
                className="grid gap-3 border @2xl:grid-cols-[150px_1fr]"
              >
                <div>
                  <span
                    style={{ fontFamily: 'var(--zs-fd)' }}
                    className="block text-base font-bold tabular-nums"
                  >
                    {rel.version}
                  </span>
                  <span
                    style={{ color: 'var(--zs-muted)' }}
                    className="mt-0.5 inline-flex items-center gap-1 text-xs"
                  >
                    <span>{rel.date} ·</span>
                    <TypeIcon style={{ color: 'var(--zs-accent-text)' }} className="h-3 w-3" />
                    <span>{rel.type}</span>
                  </span>
                </div>
                <div>
                  <h3 className="mb-2">{rel.title}</h3>
                  <ul className="space-y-1.5 text-sm">
                    {rel.notes.map((n) => (
                      <li key={n} className="flex items-start gap-2">
                        <Check
                          style={{ color: 'var(--zs-accent-text)' }}
                          className="mt-1 h-3.5 w-3.5 shrink-0"
                        />
                        <span style={{ color: 'var(--zs-muted)' }}>{n}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </StageContainer>
    </StageSection>
  );
};

/* L44: Integrations Directory (V0 3-Col Cards | V1 Detailed Rows | V2 Featured Trio) */
const INTEGRATIONS = [
  { id: 'i1', name: 'Figma Sync', category: 'Design', desc: 'Pull tokens directly from frames.', icon: LogoFigma },
  { id: 'i2', name: 'Stripe Billing', category: 'Payments', desc: 'Sync live plan pricing tiers.', icon: LogoStripe },
  { id: 'i3', name: 'GitHub Actions', category: 'Automation', desc: 'Push TSX & HTML exports on merge.', icon: LogoGitHub },
  { id: 'i4', name: 'Webhooks API', category: 'Automation', desc: 'Trigger builds from CMS updates.', icon: Webhook },
  { id: 'i5', name: 'Telemetry Pulse', category: 'Analytics', desc: 'Track section conversion rates.', icon: Activity },
  { id: 'i6', name: 'Edge CDN', category: 'Infrastructure', desc: 'Global sub-50ms asset delivery.', icon: Server },
];

export const LayoutL44Integrations: React.FC<LayoutStageProps> = ({ variant = 0, onToast }) => {
  const [search, setSearch] = useState('');
  const [connected, setConnected] = useState<Set<string>>(() => new Set(['i1', 'i3']));

  const list = INTEGRATIONS.filter(
    (item) =>
      !search.trim() ||
      `${item.name} ${item.category} ${item.desc}`.toLowerCase().includes(search.toLowerCase())
  );

  const toggle = (id: string, name: string) => {
    setConnected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
        onToast(`Disconnected ${name}`);
      } else {
        next.add(id);
        onToast(`Connected ${name}`);
      }
      return next;
    });
  };

  if (variant === 1) {
    return (
      <StageSection alt title="Connect your stack">
        <StageContainer>
          <div
            style={{ borderColor: 'var(--zs-border)', backgroundColor: 'var(--zs-bg)', borderRadius: 'var(--zs-radius)' }}
            className="divide-y border px-5"
          >
            {list.map((item) => {
              const Icon = item.icon;
              const isConn = connected.has(item.id);
              return (
                <div
                  key={item.id}
                  style={{ borderColor: 'var(--zs-border)' }}
                  className="flex items-center justify-between gap-4 py-4"
                >
                  <div className="flex items-center gap-3.5">
                    <div
                      style={{ backgroundColor: 'var(--zs-tint)', color: 'var(--zs-tint-ink)' }}
                      className="grid h-9 w-9 place-items-center rounded-lg"
                    >
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                    <div>
                      <strong className="block text-sm font-semibold">{item.name}</strong>
                      <span style={{ color: 'var(--zs-muted)' }} className="text-xs">
                        {item.desc}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggle(item.id, item.name)}
                    style={{
                      backgroundColor: isConn ? 'var(--zs-safe-accent)' : 'var(--zs-soft)',
                      color: isConn ? 'var(--zs-on-accent)' : 'var(--zs-fg)',
                    }}
                    className="rounded-full px-3.5 py-1.5 text-xs font-semibold"
                  >
                    {isConn ? 'Connected' : 'Connect'}
                  </button>
                </div>
              );
            })}
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  return (
    <StageSection alt title="Connect your stack">
      <StageContainer>
        {variant === 0 && (
          <div className="mb-6 max-w-sm">
            <div
              style={{
                backgroundColor: 'var(--zs-bg)',
                borderColor: 'var(--zs-border)',
                borderRadius: 'var(--zs-control-r)',
              }}
              className="flex items-center gap-2 border px-3 py-2"
            >
              <Search className="h-4 w-4 opacity-50" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Filter integrations..."
                aria-label="Filter integrations"
                style={{ color: 'var(--zs-fg)' }}
                className="min-w-0 flex-1 bg-transparent text-sm outline-none"
              />
            </div>
          </div>
        )}

        <div
          className="grid @xl:grid-cols-2 @3xl:grid-cols-3"
          style={{ gap: 'var(--zs-gap)' }}
        >
          {(variant === 2 ? list.slice(0, 3) : list).map((item) => {
            const Icon = item.icon;
            const isConn = connected.has(item.id);
            return (
              <StageCard key={item.id}>
                <div className="mb-3 flex items-start justify-between gap-2">
                  <div
                    style={{
                      backgroundColor: 'var(--zs-tint)',
                      color: 'var(--zs-tint-ink)',
                      borderRadius: 'var(--zs-control-r)',
                    }}
                    className="grid h-10 w-10 place-items-center"
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <button
                    type="button"
                    onClick={() => toggle(item.id, item.name)}
                    style={{
                      backgroundColor: isConn ? 'var(--zs-safe-accent)' : 'var(--zs-soft)',
                      color: isConn ? 'var(--zs-on-accent)' : 'var(--zs-fg)',
                    }}
                    className="rounded-full px-3 py-1 text-xs font-semibold transition-colors"
                  >
                    {isConn ? 'Connected' : 'Connect'}
                  </button>
                </div>
                <h3 className="mb-1">{item.name}</h3>
                <p className="text-sm">{item.desc}</p>
              </StageCard>
            );
          })}
        </div>
      </StageContainer>
    </StageSection>
  );
};

/* L45: Case Study Spotlight (V0 Split Card | V1 Full Editorial | V2 Quote First) */
export const LayoutL45CaseStudy: React.FC<LayoutStageProps> = ({
  variant = 0,
  customImages,
  onImageChange,
  onToast,
}) => {
  const kpis = [
    ['+42%', 'Conversion lift'],
    ['2.1×', 'Faster shipping'],
    ['100', 'Accessibility score'],
  ];

  if (variant === 1) {
    return (
      <StageSection alt>
        <StageContainer>
          <div className="mx-auto max-w-4xl space-y-6">
            <div>
              <span
                style={{ color: 'var(--zs-accent-text)' }}
                className="mb-2 inline-block text-xs font-semibold tracking-wider uppercase"
              >
                Customer Story · Northstar
              </span>
              <h2 className="mb-2">“We redesigned 14 product pages in a single sprint.”</h2>
              <p className="text-sm">
                Standardizing on calibrated tokens removed review bottlenecks between brand and
                engineering teams.
              </p>
            </div>
            <PlaceholderSlot
              slotId="L45-case"
              label="Customer showcase wide"
              customImage={customImages['L45-case']}
              onImageChange={onImageChange}
              className="min-h-[260px] @2xl:min-h-[340px]"
            />
            <div
              style={{ borderColor: 'var(--zs-border)' }}
              className="grid grid-cols-3 gap-6 border-t pt-5"
            >
              {kpis.map(([val, lbl]) => (
                <div key={lbl}>
                  <strong
                    style={{ fontFamily: 'var(--zs-fd)', color: 'var(--zs-accent-text)' }}
                    className="block text-2xl font-extrabold tabular-nums @2xl:text-3xl"
                  >
                    {val}
                  </strong>
                  <span style={{ color: 'var(--zs-muted)' }} className="mt-0.5 block text-xs font-medium">
                    {lbl}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  return (
    <StageSection alt>
      <StageContainer>
        <div
          style={{
            borderColor: 'var(--zs-border)',
            backgroundColor: 'var(--zs-bg)',
            borderRadius: 'var(--zs-radius)',
            padding: 'var(--zs-pad)',
          }}
          className="grid items-center gap-6 border @2xl:grid-cols-[1fr_1.1fr]"
        >
          <div className={variant === 2 ? 'order-1' : 'order-2'}>
            <span
              style={{ color: 'var(--zs-accent-text)' }}
              className="mb-2 inline-block text-xs font-semibold tracking-wider uppercase"
            >
              Customer Story · Northstar
            </span>
            <h2 className="mb-3">“We redesigned 14 product pages in a single sprint.”</h2>
            <p className="mb-6 text-sm">
              Standardizing on calibrated tokens removed review bottlenecks between brand and
              engineering teams.
            </p>

            <div
              style={{ borderColor: 'var(--zs-border)' }}
              className="mb-6 grid grid-cols-3 gap-4 border-y py-4"
            >
              {kpis.map(([val, lbl]) => (
                <div key={lbl}>
                  <strong
                    style={{ fontFamily: 'var(--zs-fd)', color: 'var(--zs-accent-text)' }}
                    className="block text-xl font-extrabold tabular-nums @2xl:text-2xl"
                  >
                    {val}
                  </strong>
                  <span style={{ color: 'var(--zs-muted)' }} className="text-xs">
                    {lbl}
                  </span>
                </div>
              ))}
            </div>

            <StageButton onClick={() => onToast('Opening Northstar case study')}>
              Read story
            </StageButton>
          </div>
          <div className={variant === 2 ? 'order-2' : 'order-1'}>
            <PlaceholderSlot
              slotId="L45-case"
              label="Customer showcase"
              customImage={customImages['L45-case']}
              onImageChange={onImageChange}
              className="min-h-[240px] @2xl:min-h-[300px]"
            />
          </div>
        </div>
      </StageContainer>
    </StageSection>
  );
};

/* L46: Spec Matrix (V0 Full Matrix | V1 Pro Focus | V2 Compact Cards) */
const SPEC_TIERS = ['Starter', 'Pro', 'Enterprise'] as const;
const SPEC_ROWS = [
  { label: 'Projects', values: ['3', 'Unlimited', 'Unlimited'] },
  { label: 'Asset storage', values: ['10 GB', '100 GB', '1 TB'] },
  { label: 'Team seats', values: ['1', 'Up to 10', 'Unlimited'] },
  { label: 'Uptime SLA', values: ['99.5%', '99.9%', '99.99%'] },
  { label: 'Export formats', values: ['HTML', 'HTML + TSX', 'Full Kit'] },
];

export const LayoutL46SpecMatrix: React.FC<LayoutStageProps> = ({ variant = 0 }) => {
  const [mobileTier, setMobileTier] = useState(1);

  if (variant === 2) {
    return (
      <StageSection alt title="Built to scale cleanly">
        <StageContainer>
          <div className="grid @2xl:grid-cols-3" style={{ gap: 'var(--zs-gap)' }}>
            {SPEC_TIERS.map((tier, tIdx) => (
              <StageCard key={tier} highlighted={tIdx === 1}>
                <h3 className="mb-4">{tier}</h3>
                <dl className="space-y-2.5 text-sm">
                  {SPEC_ROWS.map((r) => (
                    <div key={r.label} className="flex items-center justify-between gap-2">
                      <dt style={{ color: 'var(--zs-muted)' }}>{r.label}</dt>
                      <dd className="font-semibold tabular-nums">{r.values[tIdx]}</dd>
                    </div>
                  ))}
                </dl>
              </StageCard>
            ))}
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  return (
    <StageSection alt title="Built to scale cleanly">
      <StageContainer>
        <div className="mb-4 flex gap-1.5 @2xl:hidden">
          {SPEC_TIERS.map((tier, idx) => {
            const active = idx === mobileTier;
            return (
              <button
                key={tier}
                type="button"
                onClick={() => setMobileTier(idx)}
                style={{
                  backgroundColor: active ? 'var(--zs-safe-accent)' : 'var(--zs-bg)',
                  color: active ? 'var(--zs-on-accent)' : 'var(--zs-fg)',
                  borderColor: active ? 'var(--zs-safe-accent)' : 'var(--zs-border)',
                }}
                className="flex-1 rounded-full border py-2 text-xs font-semibold"
              >
                {tier}
              </button>
            );
          })}
        </div>

        <div
          style={{
            backgroundColor: 'var(--zs-bg)',
            borderColor: 'var(--zs-border)',
            borderRadius: 'var(--zs-radius)',
          }}
          className="overflow-hidden border"
        >
          <div
            style={{ borderColor: 'var(--zs-border)' }}
            className="hidden grid-cols-[1.5fr_1fr_1fr_1fr] border-b px-5 py-3.5 text-sm font-bold @2xl:grid"
          >
            <span>Specification</span>
            {SPEC_TIERS.map((t, i) => (
              <span
                key={t}
                style={{ color: variant === 1 && i === 1 ? 'var(--zs-accent-text)' : undefined }}
                className="text-center"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="divide-y" style={{ borderColor: 'var(--zs-border)' }}>
            {SPEC_ROWS.map((row) => (
              <div
                key={row.label}
                style={{ borderColor: 'var(--zs-border)' }}
                className="flex items-center justify-between px-5 py-3.5 text-sm @2xl:grid @2xl:grid-cols-[1.5fr_1fr_1fr_1fr]"
              >
                <span className="font-medium">{row.label}</span>
                <span
                  style={{ color: 'var(--zs-accent-text)' }}
                  className="font-semibold tabular-nums @2xl:hidden"
                >
                  {row.values[mobileTier]}
                </span>
                {row.values.map((val, i) => (
                  <span
                    key={i}
                    style={{
                      color: i === 1 ? 'var(--zs-accent-text)' : 'var(--zs-muted)',
                      backgroundColor: variant === 1 && i === 1 ? 'var(--zs-tint)' : undefined,
                    }}
                    className="hidden rounded-md py-1 text-center font-semibold tabular-nums @2xl:block"
                  >
                    {val}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </StageContainer>
    </StageSection>
  );
};

/* L47: Onboarding Wizard (V0 Stepper Card | V1 Split Flow | V2 Inline Compact) */
export const LayoutL47OnboardingWizard: React.FC<LayoutStageProps> = ({ variant = 0, onToast }) => {
  const [step, setStep] = useState(0);
  const [role, setRole] = useState('Product Designer');
  const [goal, setGoal] = useState('Product Launch');

  const steps = ['Your role', 'Primary goal', 'Ready'];

  const wizardCard = (
    <div
      style={{
        backgroundColor: 'var(--zs-bg)',
        borderColor: 'var(--zs-border)',
        borderRadius: 'var(--zs-radius)',
        padding: 'var(--zs-pad)',
      }}
      className="border"
    >
      <div className="mb-6 flex items-center justify-between gap-2">
        {steps.map((label, idx) => {
          const active = idx <= step;
          return (
            <div key={label} className="flex flex-1 items-center gap-2">
              <span
                style={{
                  backgroundColor: active ? 'var(--zs-safe-accent)' : 'var(--zs-soft)',
                  color: active ? 'var(--zs-on-accent)' : 'var(--zs-muted)',
                }}
                className="grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs font-bold tabular-nums"
              >
                {idx + 1}
              </span>
              <span className="truncate text-xs font-semibold">{label}</span>
            </div>
          );
        })}
      </div>

      {step === 0 && (
        <div className="zs-panel-enter">
          <h3 className="mb-3">What best describes your role?</h3>
          <div className="mb-5 grid gap-2 @sm:grid-cols-2">
            {[
              { label: 'Product Designer', icon: WandSparkles },
              { label: 'Frontend Engineer', icon: Laptop },
              { label: 'Founder', icon: TrendingUp },
              { label: 'Marketing Lead', icon: Bell },
            ].map((item) => {
              const ItemIcon = item.icon;
              const selected = role === item.label;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => setRole(item.label)}
                  style={{
                    borderColor: selected ? 'var(--zs-safe-accent)' : 'var(--zs-border)',
                    backgroundColor: selected ? 'var(--zs-tint)' : 'var(--zs-bg)',
                    color: selected ? 'var(--zs-tint-ink)' : 'var(--zs-fg)',
                    borderRadius: 'var(--zs-control-r)',
                  }}
                  className="flex cursor-pointer items-center gap-2.5 border px-3.5 py-2.5 text-left text-sm font-medium transition-colors"
                >
                  <ItemIcon active={selected} style={{ color: 'var(--zs-accent-text)' }} className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
          <StageButton variant="primary" onClick={() => setStep(1)}>
            <span>Continue</span>
            <ArrowRight className="h-4 w-4" />
          </StageButton>
        </div>
      )}

      {step === 1 && (
        <div className="zs-panel-enter">
          <h3 className="mb-3">What are you building first?</h3>
          <div className="mb-5 grid gap-2 @sm:grid-cols-2">
            {[
              { label: 'Product Launch', icon: Sparkles },
              { label: 'SaaS Marketing', icon: Globe },
              { label: 'Design System', icon: Layers },
              { label: 'Portfolio', icon: Image },
            ].map((item) => {
              const ItemIcon = item.icon;
              const selected = goal === item.label;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => setGoal(item.label)}
                  style={{
                    borderColor: selected ? 'var(--zs-safe-accent)' : 'var(--zs-border)',
                    backgroundColor: selected ? 'var(--zs-tint)' : 'var(--zs-bg)',
                    color: selected ? 'var(--zs-tint-ink)' : 'var(--zs-fg)',
                    borderRadius: 'var(--zs-control-r)',
                  }}
                  className="flex cursor-pointer items-center gap-2.5 border px-3.5 py-2.5 text-left text-sm font-medium transition-colors"
                >
                  <ItemIcon active={selected} style={{ color: 'var(--zs-accent-text)' }} className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
          <div className="flex gap-2">
            <StageButton onClick={() => setStep(0)}>Back</StageButton>
            <StageButton variant="primary" onClick={() => setStep(2)}>
              Finish
            </StageButton>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="zs-panel-enter text-center">
          <div
            style={{
              backgroundColor: 'var(--zs-tint)',
              color: 'var(--zs-tint-ink)',
            }}
            className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-full"
          >
            <Check className="h-6 w-6" />
          </div>
          <h3 className="mb-1">Workspace tailored</h3>
          <p className="mb-5 text-sm">
            Configured for <strong>{role}</strong> · <strong>{goal}</strong>.
          </p>
          <div className="flex justify-center gap-2">
            <StageButton onClick={() => setStep(0)}>Restart</StageButton>
            <StageButton variant="primary" onClick={() => onToast(`Launched ${goal} workspace`)}>
              Open workspace
            </StageButton>
          </div>
        </div>
      )}
    </div>
  );

  if (variant === 1) {
    return (
      <StageSection alt>
        <StageContainer>
          <div className="grid items-center gap-7 @2xl:grid-cols-[320px_1fr]">
            <div>
              <span
                data-icon-trigger
                style={{ color: 'var(--zs-accent-text)' }}
                className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Guided setup</span>
              </span>
              <h2 className="mb-3">Get set up in seconds</h2>
              <p className="mb-5 text-[15px]">
                Pick your role and project goal to pre-configure starter presets and design tokens.
              </p>
              <div className="space-y-2 text-xs">
                {steps.map((s, idx) => {
                  const done = idx <= step;
                  return (
                    <div key={s} className="flex items-center gap-2">
                      <span
                        style={{
                          backgroundColor: done ? 'var(--zs-safe-accent)' : 'var(--zs-border)',
                        }}
                        className="h-1.5 w-6 rounded-full transition-colors"
                      />
                      <span style={{ color: done ? 'var(--zs-fg)' : 'var(--zs-muted)' }} className="font-semibold">
                        0{idx + 1}. {s}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
            {wizardCard}
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  if (variant === 2) {
    return (
      <StageSection alt title="Choose your starting role" centered>
        <StageContainer>
          <div className="mx-auto flex max-w-2xl flex-wrap justify-center gap-2.5">
            {['Product Designer', 'Frontend Engineer', 'Founder', 'Marketing Lead'].map((r) => (
              <StageButton
                key={r}
                variant={role === r ? 'primary' : 'secondary'}
                onClick={() => {
                  setRole(r);
                  onToast(`Workspace tailored for ${r}`);
                }}
              >
                {r}
              </StageButton>
            ))}
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  return (
    <StageSection alt title="Get set up in seconds">
      <StageContainer>
        <div className="mx-auto max-w-[620px]">{wizardCard}</div>
      </StageContainer>
    </StageSection>
  );
};

/* L48: Activity Feed (V0 Activity Stream | V1 Summary + Feed | V2 Card Grid) */
const INITIAL_FEED = [
  { id: 'f1', title: 'Swiggy Orange palette calibrated', time: '2m ago', unread: true },
  { id: 'f2', title: 'Hero Split exported as React TSX', time: '18m ago', unread: true },
  { id: 'f3', title: 'Mobile 390px audit passed', time: '1h ago', unread: false },
  { id: 'f4', title: 'OLED Black dark contrast verified', time: '3h ago', unread: false },
];

export const LayoutL48ActivityFeed: React.FC<LayoutStageProps> = ({ variant = 0, onToast }) => {
  const [items, setItems] = useState(INITIAL_FEED);
  const unreadCount = items.filter((i) => i.unread).length;

  const feedList = (
    <div
      style={{
        backgroundColor: 'var(--zs-bg)',
        borderColor: 'var(--zs-border)',
        borderRadius: 'var(--zs-radius)',
      }}
      className="overflow-hidden border"
    >
      <div
        style={{ borderColor: 'var(--zs-border)' }}
        className="flex items-center justify-between border-b px-5 py-3"
      >
        <span className="inline-flex items-center gap-2 text-xs font-semibold">
          <Bell className="h-3.5 w-3.5" />
          <span className="tabular-nums">{unreadCount} unread</span>
        </span>
        <button
          type="button"
          onClick={() => {
            setItems((prev) => prev.map((x) => ({ ...x, unread: false })));
            onToast('All notifications marked read');
          }}
          style={{ color: 'var(--zs-accent-text)' }}
          className="inline-flex items-center gap-1 text-xs font-semibold hover:underline"
        >
          <CheckCheck className="h-3.5 w-3.5" />
          <span>Mark all read</span>
        </button>
      </div>

      <ul className="divide-y" style={{ borderColor: 'var(--zs-border)' }}>
        {items.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              onClick={() =>
                setItems((prev) =>
                  prev.map((x) => (x.id === item.id ? { ...x, unread: !x.unread } : x))
                )
              }
              className="flex w-full items-center justify-between gap-3 px-5 py-3.5 text-left transition-colors hover:bg-[var(--zs-soft)]"
            >
              <span className="flex min-w-0 items-center gap-3">
                <span
                  style={{
                    backgroundColor: item.unread ? 'var(--zs-safe-accent)' : 'transparent',
                    borderColor: item.unread ? 'var(--zs-safe-accent)' : 'var(--zs-border)',
                  }}
                  className="h-2.5 w-2.5 shrink-0 rounded-full border"
                />
                <span className={`truncate text-sm ${item.unread ? 'font-semibold' : 'font-normal'}`}>
                  {item.title}
                </span>
              </span>
              <span style={{ color: 'var(--zs-muted)' }} className="shrink-0 text-xs tabular-nums">
                {item.time}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );

  if (variant === 1) {
    return (
      <StageSection alt title="Recent activity">
        <StageContainer>
          <div className="grid items-stretch gap-6 @2xl:grid-cols-[270px_1fr]">
            <StageCard className="h-full justify-between">
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <span style={{ color: 'var(--zs-muted)' }} className="text-xs font-medium">
                    Pending notifications
                  </span>
                  <span
                    style={{ backgroundColor: 'var(--zs-tint)', color: 'var(--zs-tint-ink)' }}
                    className="grid h-8 w-8 place-items-center rounded-lg"
                  >
                    <Bell className="h-4 w-4" />
                  </span>
                </div>
                <strong
                  style={{ fontFamily: 'var(--zs-fd)', color: 'var(--zs-accent-text)' }}
                  className="block text-4xl font-extrabold tabular-nums"
                >
                  {unreadCount}
                </strong>
                <p className="mt-2 !mb-4 text-xs leading-relaxed">
                  Click any feed row to toggle its read state or clear everything at once.
                </p>
              </div>
              <StageButton
                size="sm"
                variant={unreadCount > 0 ? 'primary' : 'secondary'}
                onClick={() => {
                  setItems((prev) => prev.map((x) => ({ ...x, unread: false })));
                  onToast('All notifications marked read');
                }}
              >
                <CheckCheck className="h-3.5 w-3.5" />
                <span>{unreadCount > 0 ? 'Clear unread' : 'All caught up'}</span>
              </StageButton>
            </StageCard>
            {feedList}
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  if (variant === 2) {
    return (
      <StageSection alt title="Recent activity">
        <StageContainer>
          <div className="grid @2xl:grid-cols-2" style={{ gap: 'var(--zs-gap)' }}>
            {items.map((item) => (
              <StageCard key={item.id}>
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <span
                    style={{ color: item.unread ? 'var(--zs-accent-text)' : 'var(--zs-muted)' }}
                    className="font-semibold"
                  >
                    {item.unread ? 'Unread' : 'Read'}
                  </span>
                  <span style={{ color: 'var(--zs-muted)' }} className="tabular-nums">
                    {item.time}
                  </span>
                </div>
                <h3 className="text-sm">{item.title}</h3>
              </StageCard>
            ))}
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  return (
    <StageSection alt title="Recent activity">
      <StageContainer>
        <div className="mx-auto max-w-[660px]">{feedList}</div>
      </StageContainer>
    </StageSection>
  );
};

/* L49: Feature Spotlight (V0 Steps Left | V1 Top Switcher | V2 Media Left) */
const SPOTLIGHT_STEPS = [
  {
    icon: Sparkles,
    tag: 'Contrast',
    metric: '4.5:1 AA',
    title: 'Real-time white & dark balance',
    desc: 'Hairline borders and calibrated neutral stops preserve crisp separation in Light and OLED dark modes.',
    highlights: [
      'Automatic light, OLED black, and slate surface stops',
      'Unified Swiggy Orange accent clarity across buttons & eyebrows',
    ],
    imgLabel: 'Spotlight preview 1',
  },
  {
    icon: Layers,
    tag: 'Responsive',
    metric: '390–1440px',
    title: 'Container-native layouts',
    desc: 'Every section adapts smoothly to 390px mobile, 768px tablet, and desktop widths.',
    highlights: [
      'Zero horizontal overflow on narrow mobile viewports',
      'Optical 2-column stretch grids with balanced vertical rhythm',
    ],
    imgLabel: 'Spotlight preview 2',
  },
  {
    icon: FileCode2,
    tag: 'Export',
    metric: 'TSX + HTML',
    title: 'Zero-drift TSX & HTML export',
    desc: 'Copy production React TSX or standalone HTML with exact spacing and typography.',
    highlights: [
      'Clean typed React components ready for production apps',
      'Embedded image slots and inline style token parity',
    ],
    imgLabel: 'Spotlight preview 3',
  },
];

export const LayoutL49FeatureSpotlight: React.FC<LayoutStageProps> = ({
  variant = 0,
  customImages,
  onImageChange,
  onToast,
}) => {
  const [active, setActive] = useState(0);
  const current = SPOTLIGHT_STEPS[active];
  const CurrentIcon = current.icon;

  const visualPanel = (
    <div key={active} className="zs-panel-enter relative flex h-full flex-col">
      <PlaceholderSlot
        slotId={`L49-sp-${active}`}
        label={current.imgLabel}
        customImage={customImages[`L49-sp-${active}`]}
        onImageChange={onImageChange}
        className="min-h-[280px] flex-1 @2xl:min-h-[340px]"
      />
      <div
        data-icon-trigger
        style={{
          backgroundColor: 'color-mix(in srgb, var(--zs-bg) 93%, transparent)',
          borderColor: 'var(--zs-border)',
          borderRadius: 'var(--zs-control-r)',
        }}
        className="absolute right-3 bottom-3 left-3 flex items-center justify-between gap-3 border px-3.5 py-2.5 shadow-sm backdrop-blur-md"
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            style={{
              backgroundColor: 'var(--zs-tint)',
              color: 'var(--zs-tint-ink)',
              borderRadius: '8px',
            }}
            className="grid h-7 w-7 shrink-0 place-items-center"
          >
            <CurrentIcon active className="h-3.5 w-3.5" />
          </span>
          <span className="truncate text-xs font-semibold">{current.title}</span>
        </div>
        <span
          style={{ color: 'var(--zs-accent-text)' }}
          className="shrink-0 text-xs font-bold tabular-nums"
        >
          {current.metric}
        </span>
      </div>
    </div>
  );

  if (variant === 1) {
    return (
      <StageSection title="Built for precision">
        <StageContainer>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="Feature spotlight switcher"
              style={{
                backgroundColor: 'var(--zs-soft)',
                borderColor: 'var(--zs-border)',
              }}
              className="no-scrollbar inline-flex max-w-full gap-1 overflow-x-auto rounded-full border p-1"
            >
              {SPOTLIGHT_STEPS.map((item, idx) => {
                const isSelected = idx === active;
                const StepIcon = item.icon;
                return (
                  <button
                    key={item.title}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActive(idx)}
                    style={{
                      backgroundColor: isSelected ? 'var(--zs-safe-accent)' : 'transparent',
                      color: isSelected ? 'var(--zs-on-accent)' : 'var(--zs-muted)',
                    }}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors"
                  >
                    <StepIcon active={isSelected} className="h-3.5 w-3.5" />
                    <span>{item.tag}</span>
                  </button>
                );
              })}
            </div>
            <span style={{ color: 'var(--zs-muted)' }} className="text-xs font-semibold tabular-nums">
              0{active + 1} / 0{SPOTLIGHT_STEPS.length}
            </span>
          </div>

          <div
            key={active}
            style={{
              backgroundColor: 'var(--zs-soft)',
              borderColor: 'var(--zs-border)',
              borderRadius: 'var(--zs-radius)',
              padding: 'clamp(18px, 3cqw, 32px)',
            }}
            className="zs-panel-enter grid items-stretch gap-7 border @2xl:grid-cols-[1.15fr_1fr]"
          >
            {visualPanel}
            <div className="flex flex-col justify-center">
              <span
                style={{ color: 'var(--zs-accent-text)' }}
                className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase"
              >
                <CurrentIcon active className="h-3.5 w-3.5" />
                <span>
                  {current.tag} · {current.metric}
                </span>
              </span>
              <h3 className="mb-2.5 text-xl font-bold @2xl:text-2xl">{current.title}</h3>
              <p className="mb-5 text-[15px] leading-relaxed">{current.desc}</p>
              <ul className="mb-6 space-y-2.5">
                {current.highlights.map((hl) => (
                  <li key={hl} className="flex items-start gap-2.5 text-sm">
                    <span
                      style={{ backgroundColor: 'var(--zs-tint)', color: 'var(--zs-tint-ink)' }}
                      className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full"
                    >
                      <Check className="h-3 w-3" />
                    </span>
                    <span style={{ color: 'var(--zs-fg)' }}>{hl}</span>
                  </li>
                ))}
              </ul>
              <div>
                <StageButton size="sm" onClick={() => onToast(`Inspecting ${current.tag}`)}>
                  <span>Explore {current.tag.toLowerCase()}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </StageButton>
              </div>
            </div>
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  return (
    <StageSection title="Built for precision">
      <StageContainer>
        <div className="grid items-stretch gap-6 @2xl:grid-cols-2">
          <div className={`flex flex-col justify-between gap-3 ${variant === 2 ? '@2xl:order-2' : ''}`}>
            {SPOTLIGHT_STEPS.map((item, idx) => {
              const isSelected = idx === active;
              const StepIcon = item.icon;
              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => setActive(idx)}
                  style={{
                    borderColor: isSelected ? 'var(--zs-safe-accent)' : 'var(--zs-border)',
                    backgroundColor: isSelected ? 'var(--zs-tint)' : 'var(--zs-bg)',
                    borderRadius: 'var(--zs-radius)',
                    padding: 'var(--zs-pad)',
                  }}
                  className="flex flex-1 cursor-pointer items-start gap-3.5 border text-left transition-all hover:-translate-y-0.5"
                >
                  <span
                    style={{
                      backgroundColor: isSelected ? 'var(--zs-safe-accent)' : 'var(--zs-soft)',
                      color: isSelected ? 'var(--zs-on-accent)' : 'var(--zs-accent-text)',
                      borderRadius: '10px',
                    }}
                    className="grid h-9 w-9 shrink-0 place-items-center transition-colors"
                  >
                    <StepIcon active={isSelected} className="h-4.5 w-4.5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="mb-1 flex items-center justify-between gap-2">
                      <h3 className="!m-0">{item.title}</h3>
                      <span
                        style={{ color: isSelected ? 'var(--zs-tint-ink)' : 'var(--zs-muted)' }}
                        className="shrink-0 text-[11px] font-bold tabular-nums"
                      >
                        {item.metric}
                      </span>
                    </div>
                    <p className="!m-0 text-sm">{item.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className={variant === 2 ? '@2xl:order-1' : ''}>{visualPanel}</div>
        </div>
      </StageContainer>
    </StageSection>
  );
};

/* L50: Trust & Guarantee Strip (V0 3-Col Divided | V1 Elevated Cards | V2 Centered Bar) */
const TRUST_ITEMS = [
  {
    icon: Lock,
    title: 'SOC 2 Type II Certified',
    desc: 'End-to-end encryption in transit and at rest with daily verified backups.',
  },
  {
    icon: Zap,
    title: '99.99% Uptime SLA',
    desc: 'Multi-region edge distribution engineered for mission-critical launches.',
  },
  {
    icon: ShieldCheck,
    title: '30-Day Money-Back Guarantee',
    desc: 'Try every workspace capability risk-free with instant cancellation.',
  },
];

export const LayoutL50TrustStrip: React.FC<LayoutStageProps> = ({ variant = 0 }) => {
  if (variant === 1) {
    return (
      <StageSection alt>
        <StageContainer>
          <div className="grid @2xl:grid-cols-3" style={{ gap: 'var(--zs-gap)' }}>
            {TRUST_ITEMS.map(({ icon: Icon, title, desc }, i) => (
              <StageCard key={title} style={{ '--k': i } as React.CSSProperties}>
                <div
                  style={{
                    backgroundColor: 'var(--zs-tint)',
                    color: 'var(--zs-tint-ink)',
                    borderRadius: 'var(--zs-control-r)',
                  }}
                  className="mb-3 grid h-10 w-10 place-items-center"
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mb-1 text-base">{title}</h3>
                <p className="!m-0 text-sm">{desc}</p>
              </StageCard>
            ))}
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  if (variant === 2) {
    return (
      <StageSection>
        <StageContainer>
          <div
            style={{
              backgroundColor: 'var(--zs-soft)',
              borderColor: 'var(--zs-border)',
              borderRadius: 'var(--zs-radius)',
            }}
            className="flex flex-wrap items-center justify-around gap-6 border px-6 py-5"
          >
            {TRUST_ITEMS.map(({ icon: Icon, title }) => (
              <div key={title} className="flex items-center gap-2.5 text-sm font-semibold">
                <Icon style={{ color: 'var(--zs-accent-text)' }} className="h-4.5 w-4.5 shrink-0" />
                <span>{title}</span>
              </div>
            ))}
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  return (
    <StageSection alt>
      <StageContainer>
        <div className="grid gap-6 @2xl:grid-cols-3">
          {TRUST_ITEMS.map(({ icon: Icon, title, desc }, i) => (
            <div
              key={title}
              style={{
                borderColor: 'var(--zs-border)',
                '--k': i,
              } as React.CSSProperties}
              className="zs-stagger-item flex items-start gap-3.5 border-t pt-5 @2xl:border-t-0 @2xl:border-l @2xl:pt-0 @2xl:pl-6 first:@2xl:border-l-0 first:@2xl:pl-0"
            >
              <div
                style={{
                  backgroundColor: 'var(--zs-tint)',
                  color: 'var(--zs-tint-ink)',
                  borderRadius: 'var(--zs-control-r)',
                }}
                className="grid h-10 w-10 shrink-0 place-items-center"
              >
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="mb-1 text-base">{title}</h3>
                <p className="!m-0 text-sm">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </StageContainer>
    </StageSection>
  );
};
