import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpLeft,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Command,
  CreditCard,
  FileCode2,
  Laptop,
  Layers,
  LayoutGrid,
  Menu,
  Pause,
  Play,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Star,
  Tablet,
  TrendingUp,
  WandSparkles,
  X,
  Zap,
} from '../icons/AnimatedIcons';
import {
  SocialGitHub,
  SocialInstagram,
  SocialLinkedIn,
  SocialX,
  SocialYouTube,
} from '../icons/BrandIcons';
import { PlaceholderSlot } from '../studio/PlaceholderSlot';
import { StageButton, StageContainer, StageSection, type LayoutStageProps } from './LayoutShared';

/* L1: Announcement + Navigation (V0 Classic Bar | V1 Centered Logo | V2 Floating Pill) */
export const LayoutL1Nav: React.FC<LayoutStageProps> = ({ variant = 0, onOpenModal, onToast }) => {
  const [showAnn, setShowAnn] = useState(true);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const ddRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      if (!ddRef.current?.contains(e.target as Node)) setDropdownOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDropdownOpen(false);
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const navLinks = (
    <ul className="hidden items-center gap-6 text-sm font-medium @2xl:flex">
      <li ref={ddRef} className="relative">
        <button
          type="button"
          aria-expanded={dropdownOpen}
          aria-haspopup="menu"
          onClick={() => setDropdownOpen((v) => !v)}
          className="inline-flex cursor-pointer items-center gap-1 py-2 whitespace-nowrap hover:opacity-75"
        >
          <span>Products</span>
          <ChevronDown
            className={`h-4 w-4 transition-transform duration-200 ${
              dropdownOpen ? 'rotate-180' : ''
            }`}
          />
        </button>

        {dropdownOpen && (
          <div
            role="menu"
            style={{
              backgroundColor: 'var(--zs-bg)',
              borderColor: 'var(--zs-border)',
              borderRadius: 'var(--zs-control-r)',
            }}
            className="zs-panel-enter absolute top-11 -left-3 z-20 w-76 border p-2 shadow-xl"
          >
            {[
              { icon: Layers, title: 'Studio Core', sub: 'Design systems and live tokens' },
              { icon: Zap, title: 'Motion Kit', sub: 'Scroll-driven kinetic primitives' },
              { icon: FileCode2, title: 'Export Engine', sub: 'Production HTML and TSX bundles' },
            ].map(({ icon: ItemIcon, title, sub }) => (
              <a
                key={title}
                role="menuitem"
                href="#L1"
                data-icon-trigger
                onClick={(e) => {
                  e.preventDefault();
                  setDropdownOpen(false);
                  onToast(`Selected ${title}`);
                }}
                style={{ borderRadius: 'max(6px, calc(var(--zs-control-r) - 2px))' }}
                className="flex items-start gap-3 px-3 py-2.5 transition-colors hover:bg-[var(--zs-soft)]"
              >
                <span
                  style={{
                    backgroundColor: 'var(--zs-tint)',
                    color: 'var(--zs-tint-ink)',
                    borderRadius: '8px',
                  }}
                  className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center"
                >
                  <ItemIcon className="h-3.5 w-3.5" />
                </span>
                <span>
                  <span className="block text-sm font-semibold">{title}</span>
                  <span style={{ color: 'var(--zs-muted)' }} className="block text-xs">
                    {sub}
                  </span>
                </span>
              </a>
            ))}
          </div>
        )}
      </li>
      <li>
        <a href="#L8" className="whitespace-nowrap hover:underline hover:underline-offset-4">
          Features
        </a>
      </li>
      <li>
        <a href="#L19" className="whitespace-nowrap hover:underline hover:underline-offset-4">
          Pricing
        </a>
      </li>
      <li>
        <a href="#L23" className="whitespace-nowrap hover:underline hover:underline-offset-4">
          FAQ
        </a>
      </li>
    </ul>
  );

  if (variant === 2) {
    return (
      <StageSection alt noPadding>
        <div className="py-4">
          <StageContainer>
            <nav
              aria-label="Floating navigation"
              style={{
                backgroundColor: 'var(--zs-bg)',
                borderColor: 'var(--zs-border)',
              }}
              className="relative z-10 flex h-14 items-center justify-between gap-4 rounded-full border px-4 shadow-[0_8px_28px_rgba(0,0,0,0.06)] sm:px-6"
            >
              <a
                href="#L1"
                onClick={(e) => e.preventDefault()}
                style={{ fontFamily: 'var(--zs-fd)' }}
                className="shrink-0 text-lg font-extrabold tracking-tight whitespace-nowrap"
              >
                Brand<span style={{ color: 'var(--zs-safe-accent)' }}>.</span>
              </a>
              {navLinks}
              <div className="flex shrink-0 items-center gap-2">
                <StageButton
                  size="sm"
                  variant="primary"
                  className="!rounded-full"
                  onClick={() => onToast('Getting started')}
                >
                  <span>Get started</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </StageButton>
                <button
                  type="button"
                  aria-label="Toggle mobile menu"
                  aria-expanded={mobileMenuOpen}
                  onClick={() => setMobileMenuOpen((v) => !v)}
                  style={{ borderColor: 'var(--zs-border)' }}
                  className="grid h-8 w-8 place-items-center rounded-full border @2xl:hidden"
                >
                  {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
                </button>
              </div>
            </nav>
            {mobileMenuOpen && (
              <div
                style={{
                  backgroundColor: 'var(--zs-bg)',
                  borderColor: 'var(--zs-border)',
                  borderRadius: 'var(--zs-radius)',
                }}
                className="zs-panel-enter mt-2 border px-5 py-4 @2xl:hidden"
              >
                <ul className="space-y-2 text-sm font-medium">
                  <li><a href="#L8" onClick={() => setMobileMenuOpen(false)} className="block py-1">Features</a></li>
                  <li><a href="#L19" onClick={() => setMobileMenuOpen(false)} className="block py-1">Pricing</a></li>
                  <li><a href="#L23" onClick={() => setMobileMenuOpen(false)} className="block py-1">FAQ</a></li>
                </ul>
              </div>
            )}
          </StageContainer>
        </div>
      </StageSection>
    );
  }

  if (variant === 1) {
    return (
      <StageSection noPadding>
        <nav
          aria-label="Centered logo navigation"
          style={{
            backgroundColor: 'var(--zs-bg)',
            borderColor: 'var(--zs-border)',
          }}
          className="relative z-10 border-b"
        >
          <StageContainer className="flex h-16 items-center justify-between gap-4 @2xl:grid @2xl:grid-cols-[1fr_auto_1fr]">
            <div className="hidden items-center gap-6 text-sm font-medium @2xl:flex">
              <a href="#L8" className="whitespace-nowrap hover:underline hover:underline-offset-4">Features</a>
              <a href="#L19" className="whitespace-nowrap hover:underline hover:underline-offset-4">Pricing</a>
              <a href="#L23" className="whitespace-nowrap hover:underline hover:underline-offset-4">FAQ</a>
            </div>
            <a
              href="#L1"
              onClick={(e) => e.preventDefault()}
              style={{ fontFamily: 'var(--zs-fd)' }}
              className="shrink-0 text-xl font-extrabold tracking-tight whitespace-nowrap @2xl:justify-self-center"
            >
              Brand<span style={{ color: 'var(--zs-safe-accent)' }}>.</span>
            </a>
            <div className="flex shrink-0 items-center gap-2.5 @2xl:justify-self-end">
              <StageButton size="sm" onClick={() => onOpenModal('login')} className="hidden @sm:inline-flex">
                Log in
              </StageButton>
              <StageButton size="sm" variant="primary" onClick={() => onToast('Getting started')}>
                <span>Get started</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </StageButton>
            </div>
          </StageContainer>
        </nav>
      </StageSection>
    );
  }

  return (
    <StageSection noPadding>
      {showAnn && (
        <div
          style={{
            backgroundColor: 'var(--zs-safe-accent)',
            color: 'var(--zs-on-accent)',
          }}
          className="relative flex items-center justify-center px-11 py-2.5 text-center text-[13.5px] font-medium"
        >
          <p className="!m-0 inline-flex items-center justify-center gap-1.5 !text-inherit">
            <Sparkles className="h-3.5 w-3.5 shrink-0" />
            <span>New: 50 launch-ready layouts just dropped.</span>
            <button
              type="button"
              onClick={() => onToast('Exploring release notes')}
              className="ml-1 inline-flex items-center gap-1 font-semibold underline underline-offset-4 hover:opacity-80"
            >
              <span>Take a look</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </p>
          <button
            type="button"
            aria-label="Dismiss announcement"
            onClick={() => setShowAnn(false)}
            className="absolute top-1/2 right-3 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full hover:bg-black/10"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      <nav
        aria-label="Preview navigation"
        style={{
          backgroundColor: 'var(--zs-bg)',
          borderColor: 'var(--zs-border)',
        }}
        className="relative z-10 border-b"
      >
        <StageContainer className="flex h-16 items-center justify-between gap-6">
          <a
            href="#L1"
            onClick={(e) => e.preventDefault()}
            style={{ fontFamily: 'var(--zs-fd)' }}
            className="shrink-0 text-xl font-extrabold tracking-tight whitespace-nowrap"
          >
            Brand<span style={{ color: 'var(--zs-safe-accent)' }}>.</span>
          </a>

          {navLinks}

          <div className="flex shrink-0 items-center gap-2.5">
            <StageButton
              size="sm"
              className="hidden @sm:inline-flex"
              onClick={() => onOpenModal('login')}
            >
              Log in
            </StageButton>
            <StageButton size="sm" variant="primary" onClick={() => onToast('Getting started')}>
              <span>Get started</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </StageButton>
            <button
              type="button"
              aria-label="Toggle mobile menu"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((v) => !v)}
              style={{ borderColor: 'var(--zs-border)' }}
              className="grid h-9 w-9 place-items-center rounded-lg border @2xl:hidden"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </StageContainer>

        {mobileMenuOpen && (
          <div
            style={{
              backgroundColor: 'var(--zs-bg)',
              borderColor: 'var(--zs-border)',
            }}
            className="zs-panel-enter border-t px-5 py-4 @2xl:hidden"
          >
            <ul className="space-y-2.5 text-sm font-medium">
              <li>
                <a href="#L8" onClick={() => setMobileMenuOpen(false)} className="block py-1">
                  Features
                </a>
              </li>
              <li>
                <a href="#L19" onClick={() => setMobileMenuOpen(false)} className="block py-1">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#L23" onClick={() => setMobileMenuOpen(false)} className="block py-1">
                  FAQ
                </a>
              </li>
              <li className="pt-2">
                <StageButton size="sm" className="w-full" onClick={() => onOpenModal('login')}>
                  Log in
                </StageButton>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </StageSection>
  );
};

/* L2: Hero Split (V0 Split 50/50 | V1 Interactive Device Stack | V2 Interactive Bento Hero) */
const HERO_HIGHLIGHTS = [
  { id: 'design', icon: Layers, label: 'Design', metric: '50 modular blocks', note: 'Balanced grids across viewports' },
  { id: 'motion', icon: Zap, label: 'Motion', metric: '60fps Apple curves', note: 'Hardware-accelerated micro-motion' },
  { id: 'contrast', icon: ShieldCheck, label: 'Contrast', metric: '4.5:1 AA verified', note: 'Calibrated light & OLED dark modes' },
];

const HERO_DEVICES = [
  { id: 'desktop', label: 'Desktop', icon: Laptop, maxWidth: 'max-w-4xl', minH: 'min-h-[260px] @2xl:min-h-[380px]' },
  { id: 'tablet', label: 'Tablet', icon: Tablet, maxWidth: 'max-w-xl', minH: 'min-h-[260px] @2xl:min-h-[340px]' },
  { id: 'mobile', label: 'Mobile', icon: Smartphone, maxWidth: 'max-w-[340px]', minH: 'min-h-[320px]' },
] as const;

export const LayoutL2HeroSplit: React.FC<LayoutStageProps> = ({
  variant = 0,
  customImages,
  onImageChange,
  onOpenModal,
  onToast,
}) => {
  const [activeHighlight, setActiveHighlight] = useState(0);
  const [deviceIdx, setDeviceIdx] = useState(0);
  const [activeBento, setActiveBento] = useState(0);

  const eyebrowButton = (
    <button
      type="button"
      onClick={() => onToast('Release 2.4 · 150+ interactive variations')}
      style={{
        backgroundColor: 'var(--zs-tint)',
        color: 'var(--zs-tint-ink)',
        borderColor: 'color-mix(in srgb, var(--zs-safe-accent) 28%, transparent)',
      }}
      className="mb-4 inline-flex cursor-pointer items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold transition-transform hover:scale-[1.02]"
    >
      <Sparkles className="h-3.5 w-3.5 shrink-0" />
      <span>v2.4 · Built for modern launches</span>
      <ArrowRight className="h-3 w-3 shrink-0" />
    </button>
  );

  const trustRow = (centered = false) => (
    <div
      className={`mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium ${
        centered ? 'justify-center' : ''
      }`}
    >
      {[
        { icon: Zap, text: 'Zero setup' },
        { icon: ShieldCheck, text: 'WCAG AA verified' },
        { icon: CheckCircle2, text: 'Production TSX & HTML' },
      ].map(({ icon: TrustIcon, text }) => (
        <span
          key={text}
          data-icon-trigger
          style={{ color: 'var(--zs-muted)' }}
          className="inline-flex items-center gap-1.5"
        >
          <TrustIcon style={{ color: 'var(--zs-accent-text)' }} className="h-3.5 w-3.5 shrink-0" />
          <span>{text}</span>
        </span>
      ))}
    </div>
  );

  if (variant === 1) {
    const activeDevice = HERO_DEVICES[deviceIdx];
    return (
      <StageSection>
        <StageContainer className="text-center">
          <div className="mx-auto max-w-3xl">
            {eyebrowButton}
            <h1 className="mb-4">Launch a homepage that sells while you sleep</h1>
            <p className="mx-auto mb-6 max-w-xl text-base leading-relaxed">
              Craft clear product stories with calibrated typography, balanced spacing, and tested
              conversion blocks ready for production.
            </p>
            <div className="mb-7 flex flex-wrap items-center justify-center gap-3">
              <StageButton variant="primary" onClick={() => onToast('Starting your workspace')}>
                <span>Start building</span>
                <ArrowRight className="h-4 w-4" />
              </StageButton>
              <StageButton onClick={() => onOpenModal('demo')}>
                <Play className="h-3.5 w-3.5" />
                <span>Watch demo</span>
              </StageButton>
            </div>

            <div
              role="tablist"
              aria-label="Preview viewport frame"
              style={{
                backgroundColor: 'var(--zs-soft)',
                borderColor: 'var(--zs-border)',
                borderRadius: '9999px',
              }}
              className="mb-6 inline-flex items-center gap-1 border p-1"
            >
              {HERO_DEVICES.map((dev, idx) => {
                const active = idx === deviceIdx;
                const DevIcon = dev.icon;
                return (
                  <button
                    key={dev.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setDeviceIdx(idx)}
                    style={{
                      backgroundColor: active ? 'var(--zs-bg)' : 'transparent',
                      color: active ? 'var(--zs-fg)' : 'var(--zs-muted)',
                    }}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                      active ? 'shadow-2xs' : 'hover:text-[var(--zs-fg)]'
                    }`}
                  >
                    <DevIcon active={active} className="h-3.5 w-3.5" />
                    <span>{dev.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className={`mx-auto w-full transition-all duration-300 ${activeDevice.maxWidth}`}>
            <PlaceholderSlot
              slotId="L2-hero"
              label={`Hero ${activeDevice.label.toLowerCase()} showcase`}
              customImage={customImages['L2-hero']}
              onImageChange={onImageChange}
              className={activeDevice.minH}
            />
          </div>
          {trustRow(true)}
        </StageContainer>
      </StageSection>
    );
  }

  if (variant === 2) {
    const bentoStats = [
      { icon: LayoutGrid, val: '150+', lbl: 'Ready variations', note: '3 distinct layouts for every single section.' },
      { icon: ShieldCheck, val: '4.5:1', lbl: 'Verified AA contrast', note: 'Automatic contrast protection across light & dark.' },
      { icon: TrendingUp, val: '60 fps', lbl: 'Smooth interactions', note: 'Hardware-composited motion with zero shift.' },
    ];
    const selectedStat = bentoStats[activeBento];

    return (
      <StageSection>
        <StageContainer>
          <div
            className="grid items-stretch @2xl:grid-cols-[1.08fr_1fr]"
            style={{ gap: 'clamp(20px, 3cqw, 36px)' }}
          >
            <div className="flex flex-col justify-between gap-6">
              <div>
                {eyebrowButton}
                <h1 className="mb-4">Launch a homepage that sells while you sleep</h1>
                <p className="mb-6 max-w-xl text-base leading-relaxed">
                  Craft clear product stories with calibrated typography, balanced spacing, and
                  tested conversion blocks.
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <StageButton variant="primary" onClick={() => onToast('Starting your workspace')}>
                    <span>Start building</span>
                    <ArrowRight className="h-4 w-4" />
                  </StageButton>
                  <StageButton onClick={() => onOpenModal('demo')}>
                    <Play className="h-3.5 w-3.5" />
                    <span>Watch demo</span>
                  </StageButton>
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="grid grid-cols-3 gap-2.5">
                  {bentoStats.map((stat, idx) => {
                    const active = idx === activeBento;
                    const StatIcon = stat.icon;
                    return (
                      <button
                        key={stat.lbl}
                        type="button"
                        onClick={() => setActiveBento(idx)}
                        style={{
                          backgroundColor: active ? 'var(--zs-bg)' : 'var(--zs-soft)',
                          borderColor: active ? 'var(--zs-safe-accent)' : 'var(--zs-border)',
                          borderRadius: 'var(--zs-control-r)',
                        }}
                        className="cursor-pointer border p-3.5 text-left transition-all hover:-translate-y-0.5"
                      >
                        <div className="mb-2 flex items-center justify-between">
                          <StatIcon
                            active={active}
                            style={{ color: 'var(--zs-accent-text)' }}
                            className="h-4 w-4"
                          />
                        </div>
                        <strong
                          style={{ fontFamily: 'var(--zs-fd)', color: 'var(--zs-fg)' }}
                          className="block text-lg font-extrabold tabular-nums @xl:text-xl"
                        >
                          {stat.val}
                        </strong>
                        <span style={{ color: 'var(--zs-muted)' }} className="block truncate text-[11px] font-medium">
                          {stat.lbl}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <div
                  style={{
                    backgroundColor: 'var(--zs-tint)',
                    color: 'var(--zs-tint-ink)',
                    borderRadius: 'var(--zs-control-r)',
                  }}
                  className="flex items-center gap-2 px-3.5 py-2 text-xs font-medium"
                >
                  <Sparkles className="h-3.5 w-3.5 shrink-0" />
                  <span>{selectedStat.note}</span>
                </div>
              </div>
            </div>

            <PlaceholderSlot
              slotId="L2-hero"
              label="Hero image 600×400"
              customImage={customImages['L2-hero']}
              onImageChange={onImageChange}
              className="min-h-[290px] @2xl:h-full"
            />
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  const activePill = HERO_HIGHLIGHTS[activeHighlight];
  const ActivePillIcon = activePill.icon;

  return (
    <StageSection>
      <StageContainer>
        <div
          className="grid items-center @2xl:grid-cols-[1.08fr_1fr]"
          style={{ gap: 'clamp(24px, 4cqw, 56px)' }}
        >
          <div>
            {eyebrowButton}
            <h1 className="mb-4">Launch a homepage that sells while you sleep</h1>
            <p className="mb-6 max-w-xl text-base leading-relaxed">
              Craft clear product stories with calibrated typography, balanced spacing, and tested
              conversion blocks ready for production.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <StageButton variant="primary" onClick={() => onToast('Starting your workspace')}>
                <span>Start building</span>
                <ArrowRight className="h-4 w-4" />
              </StageButton>
              <StageButton onClick={() => onOpenModal('demo')}>
                <Play className="h-3.5 w-3.5" />
                <span>Watch demo</span>
              </StageButton>
            </div>
            {trustRow(false)}
          </div>

          <div className="relative">
            <PlaceholderSlot
              slotId="L2-hero"
              label="Hero image 600×400"
              customImage={customImages['L2-hero']}
              onImageChange={onImageChange}
              className="min-h-[270px] @2xl:min-h-[350px]"
            />

            <div
              style={{
                backgroundColor: 'color-mix(in srgb, var(--zs-bg) 92%, transparent)',
                borderColor: 'var(--zs-border)',
                borderRadius: 'var(--zs-control-r)',
              }}
              className="mt-3 flex flex-wrap items-center justify-between gap-2 border p-2 shadow-xs backdrop-blur-md"
            >
              <div className="flex items-center gap-1">
                {HERO_HIGHLIGHTS.map((item, idx) => {
                  const active = idx === activeHighlight;
                  const PillIcon = item.icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveHighlight(idx)}
                      style={{
                        backgroundColor: active ? 'var(--zs-safe-accent)' : 'transparent',
                        color: active ? 'var(--zs-on-accent)' : 'var(--zs-muted)',
                      }}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors"
                    >
                      <PillIcon active={active} className="h-3.5 w-3.5" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
              <span
                data-icon-trigger
                style={{ color: 'var(--zs-fg)' }}
                className="inline-flex items-center gap-1.5 px-2 text-xs font-semibold"
              >
                <ActivePillIcon
                  active
                  style={{ color: 'var(--zs-accent-text)' }}
                  className="h-3.5 w-3.5"
                />
                <span>{activePill.metric}</span>
              </span>
            </div>
          </div>
        </div>
      </StageContainer>
    </StageSection>
  );
};

/* L3: Hero Centered + Search Combobox (V0 Centered | V1 Split Spotlight | V2 Elevated Card) */
const SEARCH_SUGGESTIONS = [
  {
    label: 'Pricing & plan matrix',
    category: 'Pricing',
    icon: CreditCard,
    summary: 'Monthly/yearly plan comparisons with tier highlights and quota matrices.',
  },
  {
    label: 'Interactive product tour',
    category: 'Showcase',
    icon: Play,
    summary: 'Horizontal tabs, vertical switchers, and playable video demonstrations.',
  },
  {
    label: 'Bento & hero templates',
    category: 'Layouts',
    icon: LayoutGrid,
    summary: 'Split heroes, full-bleed glass overlays, and asymmetric bento grids.',
  },
  {
    label: 'Live design tokens',
    category: 'Tokens',
    icon: SlidersHorizontal,
    summary: 'Accent contrast calibration, surface presets, and corner radius controls.',
  },
  {
    label: 'Customer stories & proof',
    category: 'Trust',
    icon: Star,
    summary: 'Testimonial sliders, logo rails, and measurable KPI spotlight cards.',
  },
  {
    label: 'Keyboard command bar',
    category: 'Components',
    icon: Command,
    summary: 'Accessible command launcher with arrow navigation and instant triggers.',
  },
  {
    label: 'Accessibility & contrast',
    category: 'Quality',
    icon: ShieldCheck,
    summary: 'Automatic WCAG AA verification across light and dark OLED surfaces.',
  },
  {
    label: 'HTML & React TSX export',
    category: 'Output',
    icon: FileCode2,
    summary: 'One-click production markup and typed React components.',
  },
];

export const LayoutL3HeroSearch: React.FC<LayoutStageProps> = ({ variant = 0, onToast }) => {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(-1);
  const [selectedItem, setSelectedItem] = useState<(typeof SEARCH_SUGGESTIONS)[number] | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  const matches = SEARCH_SUGGESTIONS.filter(
    (item) =>
      !query.trim() ||
      item.label.toLowerCase().includes(query.trim().toLowerCase()) ||
      item.category.toLowerCase().includes(query.trim().toLowerCase())
  ).slice(0, 6);

  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, []);

  const submitSearch = (termOrItem: string | (typeof SEARCH_SUGGESTIONS)[number]) => {
    const label = typeof termOrItem === 'string' ? termOrItem : termOrItem.label;
    const matched =
      typeof termOrItem === 'string'
        ? SEARCH_SUGGESTIONS.find((s) => s.label.toLowerCase().includes(termOrItem.toLowerCase())) ?? {
            label: termOrItem,
            category: 'Search',
            icon: Search,
            summary: `Instant preview results matching “${termOrItem}” across all 50 layout sections.`,
          }
        : termOrItem;
    setQuery(label);
    setSelectedItem(matched);
    setOpen(false);
    onToast(label.trim() ? `Showing preview for “${label}”` : 'Enter a search term');
  };

  const searchBox = (
    <div ref={wrapRef} className={`relative ${variant === 1 ? 'w-full' : 'mx-auto max-w-[560px]'}`}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (query.trim()) submitSearch(query);
        }}
        style={{
          backgroundColor: 'var(--zs-bg)',
          borderColor: 'var(--zs-border)',
        }}
        className="flex items-center gap-1.5 rounded-full border p-1.5 shadow-2xs focus-within:ring-2 focus-within:ring-[var(--zs-safe-accent)]"
      >
        <span style={{ color: 'var(--zs-muted)' }} className="pl-3">
          <Search className="h-4 w-4" />
        </span>
        <input
          type="text"
          role="combobox"
          aria-expanded={open}
          aria-autocomplete="list"
          aria-label="Search resources"
          value={query}
          placeholder="Search sections, tokens, pricing, or workflows..."
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setActiveIdx(-1);
            setOpen(true);
          }}
          onKeyDown={(e) => {
            if (!open || !matches.length) return;
            if (e.key === 'ArrowDown') {
              e.preventDefault();
              setActiveIdx((i) => (i + 1) % matches.length);
            } else if (e.key === 'ArrowUp') {
              e.preventDefault();
              setActiveIdx((i) => (i - 1 + matches.length) % matches.length);
            } else if (e.key === 'Enter' && activeIdx >= 0) {
              e.preventDefault();
              submitSearch(matches[activeIdx]);
            } else if (e.key === 'Escape') {
              setOpen(false);
            }
          }}
          style={{ color: 'var(--zs-fg)' }}
          className="min-w-0 flex-1 bg-transparent px-2 text-sm outline-none placeholder:opacity-65"
        />
        {query && (
          <button
            type="button"
            aria-label="Clear search query"
            onClick={() => {
              setQuery('');
              setSelectedItem(null);
            }}
            style={{ color: 'var(--zs-muted)' }}
            className="grid h-7 w-7 place-items-center rounded-full hover:bg-[var(--zs-soft)]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
        <StageButton type="submit" variant="primary" size="sm" className="!rounded-full">
          <span>Search</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </StageButton>
      </form>

      {open && (
        <div
          role="listbox"
          style={{
            backgroundColor: 'var(--zs-bg)',
            borderColor: 'var(--zs-border)',
          }}
          className="zs-panel-enter absolute right-0 left-0 z-20 mt-2 rounded-2xl border p-1.5 text-left shadow-xl"
        >
          {matches.length === 0 ? (
            <p className="!m-0 px-3 py-2.5 text-xs">No matches found. Try a shorter keyword.</p>
          ) : (
            matches.map((item, idx) => {
              const ItemIcon = item.icon;
              return (
                <button
                  key={item.label}
                  type="button"
                  role="option"
                  aria-selected={idx === activeIdx}
                  onClick={() => submitSearch(item)}
                  style={{
                    backgroundColor: idx === activeIdx ? 'var(--zs-tint)' : 'transparent',
                    color: idx === activeIdx ? 'var(--zs-tint-ink)' : 'var(--zs-fg)',
                  }}
                  className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-sm transition-colors hover:bg-[var(--zs-soft)]"
                >
                  <ItemIcon style={{ color: 'var(--zs-accent-text)' }} className="h-4 w-4 shrink-0" />
                  <span className="min-w-0 flex-1 truncate font-medium">{item.label}</span>
                  <span
                    style={{ color: 'var(--zs-muted)' }}
                    className="hidden text-[11px] font-medium @sm:inline"
                  >
                    {item.category}
                  </span>
                  <ArrowUpLeft className="h-3.5 w-3.5 opacity-45" />
                </button>
              );
            })
          )}
        </div>
      )}

      {selectedItem && (
        <div
          data-icon-trigger
          style={{
            backgroundColor: 'var(--zs-bg)',
            borderColor: 'var(--zs-border)',
            borderRadius: 'var(--zs-control-r)',
          }}
          className="zs-panel-enter mt-3 flex items-start gap-3 border p-3.5 text-left shadow-xs"
        >
          <span
            style={{
              backgroundColor: 'var(--zs-tint)',
              color: 'var(--zs-tint-ink)',
              borderRadius: '8px',
            }}
            className="grid h-8 w-8 shrink-0 place-items-center"
          >
            <selectedItem.icon active className="h-4 w-4" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <strong className="truncate text-sm font-semibold">{selectedItem.label}</strong>
              <span
                style={{
                  backgroundColor: 'var(--zs-soft)',
                  color: 'var(--zs-muted)',
                }}
                className="rounded-full px-2 py-0.5 text-[10px] font-semibold"
              >
                {selectedItem.category}
              </span>
            </div>
            <p className="mt-0.5 !mb-0 text-xs">{selectedItem.summary}</p>
          </div>
          <button
            type="button"
            onClick={() => onToast(`Opened ${selectedItem.label}`)}
            style={{ color: 'var(--zs-accent-text)' }}
            className="inline-flex shrink-0 cursor-pointer items-center gap-1 text-xs font-semibold hover:underline"
          >
            <span>Open</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );

  const quickTopics = (
    <div className={`mt-4 flex flex-wrap items-center gap-2 ${variant === 1 ? '' : 'justify-center'}`}>
      {[
        { label: 'Popular templates', match: 'Bento & hero templates', icon: Sparkles },
        { label: 'Pricing', match: 'Pricing & plan matrix', icon: CreditCard },
        { label: 'Live tokens', match: 'Live design tokens', icon: SlidersHorizontal },
        { label: 'TSX Export', match: 'HTML & React TSX export', icon: FileCode2 },
      ].map(({ label, match, icon: TopicIcon }) => (
        <button
          key={label}
          type="button"
          onClick={() => {
            const item = SEARCH_SUGGESTIONS.find((s) => s.label === match) ?? label;
            submitSearch(item);
          }}
          style={{
            backgroundColor: 'var(--zs-tint)',
            color: 'var(--zs-tint-ink)',
          }}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-transform hover:scale-105"
        >
          <TopicIcon className="h-3 w-3" />
          <span>{label}</span>
        </button>
      ))}
    </div>
  );

  if (variant === 1) {
    return (
      <StageSection alt>
        <StageContainer>
          <div className="grid items-center gap-8 @2xl:grid-cols-2">
            <div>
              <span
                style={{ color: 'var(--zs-accent-text)' }}
                className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Instant discovery</span>
              </span>
              <h2 className="mb-2.5">Find it in seconds, not clicks</h2>
              <p className="text-[15px] leading-relaxed">
                Instant answers across documentation, templates, and product guides.
              </p>
              {quickTopics}
            </div>
            <div>{searchBox}</div>
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  if (variant === 2) {
    return (
      <StageSection alt>
        <StageContainer>
          <div
            style={{
              backgroundColor: 'var(--zs-bg)',
              borderColor: 'var(--zs-border)',
              borderRadius: 'var(--zs-radius)',
              padding: 'clamp(24px, 4cqw, 48px)',
            }}
            className="mx-auto max-w-3xl border text-center shadow-[0_8px_28px_rgba(0,0,0,0.04)]"
          >
            <h2 className="mb-2">Find it in seconds, not clicks</h2>
            <p className="mx-auto mb-6 max-w-lg text-[15px]">
              Instant answers across documentation, templates, and product guides.
            </p>
            {searchBox}
            {quickTopics}
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  return (
    <StageSection
      alt
      title="Find it in seconds, not clicks"
      subtitle="Instant answers across documentation, templates, and product guides."
      centered
    >
      <StageContainer className="text-center">
        {searchBox}
        {quickTopics}
      </StageContainer>
    </StageSection>
  );
};

/* L4: Hero Full-Bleed Overlay (V0 Bottom Glass | V1 Center Editorial | V2 Interactive Docked Bar) */
const HERO_SCENES = [
  {
    id: 'overview',
    num: '01',
    label: 'Overview',
    icon: Sparkles,
    title: 'Make the first second count',
    body: 'One benefit per line keeps readers moving effortlessly toward your primary action.',
  },
  {
    id: 'architecture',
    num: '02',
    label: 'Architecture',
    icon: Layers,
    title: 'Crafted for modular precision',
    body: 'Swap section variants, verify contrast, and keep crisp alignment across every viewport.',
  },
  {
    id: 'performance',
    num: '03',
    label: 'Velocity',
    icon: Zap,
    title: 'Built to launch at 60fps',
    body: 'Hardware-accelerated transitions and clean markup ready for instant production handoff.',
  },
];

export const LayoutL4HeroOverlay: React.FC<LayoutStageProps> = ({
  variant = 0,
  customImages,
  onImageChange,
  onOpenModal,
  onToast,
}) => {
  const [sceneIdx, setSceneIdx] = useState(0);
  const scene = HERO_SCENES[sceneIdx];
  const SceneIcon = scene.icon;

  const stepScene = (delta: number) => {
    setSceneIdx((prev) => (prev + delta + HERO_SCENES.length) % HERO_SCENES.length);
  };

  if (variant === 1) {
    return (
      <StageSection>
        <StageContainer>
          <div
            style={{ borderRadius: 'var(--zs-radius)' }}
            className="relative flex min-h-[400px] items-center justify-center overflow-hidden p-6 text-center @2xl:min-h-[440px]"
          >
            <PlaceholderSlot
              slotId="L4-overlay"
              label="Full background image"
              customImage={customImages['L4-overlay']}
              onImageChange={onImageChange}
              className="!absolute inset-0 !h-full !min-h-full !items-start !justify-end !p-6 !rounded-none"
            />
            <div
              style={{
                backgroundColor: 'color-mix(in srgb, var(--zs-bg) 91%, transparent)',
                borderColor: 'var(--zs-border)',
                borderRadius: 'max(14px, calc(var(--zs-radius) - 4px))',
              }}
              className="relative z-10 max-w-[540px] border p-6 shadow-xl backdrop-blur-xl @xl:p-8"
            >
              <div
                style={{
                  backgroundColor: 'var(--zs-soft)',
                  borderColor: 'var(--zs-border)',
                }}
                className="mb-4 inline-flex items-center gap-1 rounded-full border p-1"
              >
                {HERO_SCENES.map((item, idx) => {
                  const active = idx === sceneIdx;
                  const ItemIcon = item.icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSceneIdx(idx)}
                      style={{
                        backgroundColor: active ? 'var(--zs-safe-accent)' : 'transparent',
                        color: active ? 'var(--zs-on-accent)' : 'var(--zs-muted)',
                      }}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors"
                    >
                      <ItemIcon active={active} className="h-3.5 w-3.5" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>

              <h2 className="mb-2">{scene.title}</h2>
              <p className="mb-5 text-[15px]">{scene.body}</p>
              <div className="flex flex-wrap items-center justify-center gap-2.5">
                <StageButton variant="primary" onClick={() => onToast(`Exploring ${scene.label}`)}>
                  <span>Explore</span>
                  <ArrowRight className="h-4 w-4" />
                </StageButton>
                <StageButton onClick={() => onOpenModal('demo')}>
                  <Play className="h-3.5 w-3.5" />
                  <span>Watch reel</span>
                </StageButton>
              </div>
            </div>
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
              borderColor: 'var(--zs-border)',
              borderRadius: 'var(--zs-radius)',
              backgroundColor: 'var(--zs-bg)',
            }}
            className="overflow-hidden border shadow-[0_8px_28px_rgba(0,0,0,0.04)]"
          >
            <div className="relative">
              <PlaceholderSlot
                slotId="L4-overlay"
                label="Wide hero artwork"
                customImage={customImages['L4-overlay']}
                onImageChange={onImageChange}
                className="min-h-[280px] !rounded-none @2xl:min-h-[350px]"
              />
              <div className="absolute bottom-3 left-3 z-10 flex flex-wrap gap-1.5">
                {HERO_SCENES.map((item, idx) => {
                  const active = idx === sceneIdx;
                  const ItemIcon = item.icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSceneIdx(idx)}
                      style={{
                        backgroundColor: active
                          ? 'var(--zs-safe-accent)'
                          : 'color-mix(in srgb, var(--zs-bg) 88%, transparent)',
                        color: active ? 'var(--zs-on-accent)' : 'var(--zs-fg)',
                        borderColor: 'var(--zs-border)',
                      }}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold backdrop-blur-md transition-all"
                    >
                      <ItemIcon active={active} className="h-3.5 w-3.5" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              style={{ borderColor: 'var(--zs-border)' }}
              className="flex flex-col items-start justify-between gap-4 border-t p-5 @xl:flex-row @xl:items-center @xl:p-6"
            >
              <div className="max-w-lg">
                <div className="mb-1 flex items-center gap-2">
                  <SceneIcon active style={{ color: 'var(--zs-accent-text)' }} className="h-4 w-4" />
                  <h2 className="!m-0 text-xl">{scene.title}</h2>
                </div>
                <p className="!m-0 text-sm">{scene.body}</p>
              </div>
              <div className="flex shrink-0 items-center gap-2.5">
                <StageButton variant="primary" onClick={() => onToast(`Exploring ${scene.label}`)}>
                  <span>Explore</span>
                  <ArrowRight className="h-4 w-4" />
                </StageButton>
                <StageButton onClick={() => onOpenModal('demo')}>
                  <Play className="h-3.5 w-3.5" />
                  <span>Demo</span>
                </StageButton>
              </div>
            </div>
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  return (
    <StageSection>
      <StageContainer>
        <div
          style={{ borderRadius: 'var(--zs-radius)' }}
          className="relative flex min-h-[400px] items-end overflow-hidden @2xl:min-h-[440px]"
        >
          <PlaceholderSlot
            slotId="L4-overlay"
            label="Full background image"
            customImage={customImages['L4-overlay']}
            onImageChange={onImageChange}
            className="!absolute inset-0 !h-full !min-h-full !items-start !justify-end !p-6 !rounded-none"
          />

          <div className="absolute top-4 left-4 z-10 flex items-center gap-1.5 @xl:top-6 @xl:left-6">
            {HERO_SCENES.map((item, idx) => {
              const active = idx === sceneIdx;
              const ItemIcon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSceneIdx(idx)}
                  style={{
                    backgroundColor: active
                      ? 'var(--zs-safe-accent)'
                      : 'color-mix(in srgb, var(--zs-bg) 88%, transparent)',
                    color: active ? 'var(--zs-on-accent)' : 'var(--zs-fg)',
                    borderColor: 'var(--zs-border)',
                  }}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold shadow-xs backdrop-blur-md transition-all"
                >
                  <ItemIcon active={active} className="h-3.5 w-3.5" />
                  <span>{item.num}</span>
                  <span className="hidden @sm:inline">{item.label}</span>
                </button>
              );
            })}
          </div>

          <div
            style={{
              backgroundColor: 'color-mix(in srgb, var(--zs-bg) 94%, transparent)',
              borderColor: 'var(--zs-border)',
              borderRadius: 'max(12px, calc(var(--zs-radius) - 6px))',
            }}
            className="relative z-10 m-4 max-w-[500px] border p-5 shadow-[0_12px_36px_rgba(0,0,0,0.08)] backdrop-blur-xl @xl:m-6 @xl:p-7"
          >
            <div className="mb-2 flex items-center justify-between gap-3">
              <span
                style={{ color: 'var(--zs-accent-text)' }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase"
              >
                <SceneIcon active className="h-3.5 w-3.5" />
                <span>{scene.label}</span>
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  aria-label="Previous hero chapter"
                  onClick={() => stepScene(-1)}
                  style={{ borderColor: 'var(--zs-border)' }}
                  className="grid h-7 w-7 cursor-pointer place-items-center rounded-full border hover:bg-[var(--zs-soft)]"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  aria-label="Next hero chapter"
                  onClick={() => stepScene(1)}
                  style={{ borderColor: 'var(--zs-border)' }}
                  className="grid h-7 w-7 cursor-pointer place-items-center rounded-full border hover:bg-[var(--zs-soft)]"
                >
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
            <h2 className="mb-2">{scene.title}</h2>
            <p className="mb-5 text-[15px]">{scene.body}</p>
            <div className="flex flex-wrap items-center gap-2.5">
              <StageButton variant="primary" onClick={() => onToast(`Exploring ${scene.label}`)}>
                <span>Explore</span>
                <ArrowRight className="h-4 w-4" />
              </StageButton>
              <StageButton onClick={() => onOpenModal('demo')}>
                <Play className="h-3.5 w-3.5" />
                <span>Watch film</span>
              </StageButton>
            </div>
          </div>
        </div>
      </StageContainer>
    </StageSection>
  );
};

/* L5: Kinetic Headline (V0 Centered Type | V1 Left Editorial | V2 Framed Card) */
const ROTATING_WORDS = ['faster', 'clearer', 'smarter', 'simpler'];

export const LayoutL5KineticHeadline: React.FC<LayoutStageProps> = ({
  variant = 0,
  kineticEnabled,
  motionEnabled,
  onToast,
}) => {
  const [wordIdx, setWordIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!kineticEnabled || !motionEnabled || !isPlaying) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) {
        setWordIdx((i) => (i + 1) % ROTATING_WORDS.length);
      }
    }, 2200);
    return () => window.clearInterval(timer);
  }, [kineticEnabled, motionEnabled, isPlaying]);

  const rotatingWord = (
    <span
      key={ROTATING_WORDS[wordIdx]}
      style={{ color: 'var(--zs-accent-text)' }}
      className={kineticEnabled && motionEnabled ? 'zs-rot-word' : 'inline-block'}
    >
      {ROTATING_WORDS[wordIdx]}
    </span>
  );

  const keywordControls = (centered = false) => (
    <div className={`mt-5 flex flex-wrap items-center gap-1.5 ${centered ? 'justify-center' : ''}`}>
      {ROTATING_WORDS.map((word, idx) => {
        const active = idx === wordIdx;
        return (
          <button
            key={word}
            type="button"
            onClick={() => {
              setWordIdx(idx);
              setIsPlaying(false);
            }}
            style={{
              backgroundColor: active ? 'var(--zs-tint)' : 'var(--zs-soft)',
              color: active ? 'var(--zs-tint-ink)' : 'var(--zs-muted)',
              borderColor: active ? 'var(--zs-safe-accent)' : 'var(--zs-border)',
            }}
            className="cursor-pointer rounded-full border px-2.5 py-1 text-xs font-semibold capitalize transition-colors"
          >
            {word}
          </button>
        );
      })}
      <button
        type="button"
        aria-label={isPlaying ? 'Pause word cycle' : 'Resume word cycle'}
        onClick={() => setIsPlaying((v) => !v)}
        style={{
          borderColor: 'var(--zs-border)',
          color: 'var(--zs-muted)',
        }}
        className="grid h-7 w-7 cursor-pointer place-items-center rounded-full border hover:text-[var(--zs-fg)]"
      >
        {isPlaying ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
      </button>
    </div>
  );

  if (variant === 1) {
    return (
      <StageSection>
        <StageContainer>
          <div className="grid items-center gap-8 @2xl:grid-cols-[1.35fr_1fr]">
            <div>
              <span
                data-icon-trigger
                style={{ color: 'var(--zs-accent-text)' }}
                className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold tracking-widest uppercase"
              >
                <WandSparkles className="h-3.5 w-3.5" />
                <span>Brand statement</span>
              </span>
              <h1 className="!m-0">
                We design {rotatingWord} interfaces people love
              </h1>
              {keywordControls(false)}
            </div>
            <div>
              <p className="mb-5 text-[15px] leading-relaxed">
                Say what it does, who it’s for, and why it matters in one memorable statement.
              </p>
              <StageButton variant="primary" onClick={() => onToast('Primary action clicked')}>
                <span>Get started</span>
                <ArrowRight className="h-4 w-4" />
              </StageButton>
            </div>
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
              padding: 'clamp(28px, 5cqw, 56px)',
            }}
            className="border text-center"
          >
            <span
              data-icon-trigger
              style={{ color: 'var(--zs-accent-text)' }}
              className="mb-3 inline-flex items-center gap-1.5 text-xs font-semibold tracking-widest uppercase"
            >
              <WandSparkles className="h-3.5 w-3.5" />
              <span>Brand statement</span>
            </span>
            <h1 className="mx-auto mb-4 max-w-3xl">
              We design {rotatingWord} interfaces people love
            </h1>
            <p className="mx-auto mb-6 max-w-xl">
              Say what it does, who it’s for, and why it matters in one memorable statement.
            </p>
            <StageButton variant="primary" onClick={() => onToast('Primary action clicked')}>
              <span>Get started</span>
              <ArrowRight className="h-4 w-4" />
            </StageButton>
            {keywordControls(true)}
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  return (
    <StageSection>
      <StageContainer className="text-center">
        <span
          data-icon-trigger
          style={{ color: 'var(--zs-accent-text)' }}
          className="mb-2.5 inline-flex items-center gap-1.5 text-xs font-semibold tracking-widest uppercase"
        >
          <WandSparkles className="h-3.5 w-3.5" />
          <span>Brand statement</span>
        </span>
        <h1 className="mx-auto mb-4 max-w-3xl">
          We design {rotatingWord}
          <br />
          interfaces people love
        </h1>
        <p className="mx-auto mb-6 max-w-xl">
          Say what it does, who it’s for, and why it matters in one memorable statement.
        </p>
        <StageButton variant="primary" onClick={() => onToast('Primary action clicked')}>
          <span>Get started</span>
          <ArrowRight className="h-4 w-4" />
        </StageButton>
        {keywordControls(true)}
      </StageContainer>
    </StageSection>
  );
};

/* L6: Kinetic Marquee (V0 Dual Scroll | V1 Single Giant | V2 Bordered Ribbon) */
export const LayoutL6KineticMarquee: React.FC<LayoutStageProps> = ({
  variant = 0,
  motionEnabled,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (!motionEnabled) {
      setOffset(0);
      return;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      setOffset((rect.top - window.innerHeight / 2) * 0.45);
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [motionEnabled]);

  if (variant === 1) {
    return (
      <StageSection alt>
        <div ref={containerRef} className="overflow-hidden py-5 select-none">
          <div
            style={{
              fontFamily: 'var(--zs-fd)',
              transform: `translateX(${offset - 220}px)`,
              color: 'var(--zs-fg)',
            }}
            className="w-max text-[clamp(3rem,8cqw,6.25rem)] leading-[1.06] font-extrabold tracking-tight whitespace-nowrap will-change-transform"
          >
            Design · Motion · Clarity · Craft · Design · Motion · Clarity ·
          </div>
        </div>
      </StageSection>
    );
  }

  if (variant === 2) {
    return (
      <StageSection>
        <div
          ref={containerRef}
          style={{
            borderColor: 'var(--zs-border)',
            backgroundColor: 'var(--zs-soft)',
          }}
          className="overflow-hidden border-y py-5 select-none"
        >
          <div
            style={{
              fontFamily: 'var(--zs-fd)',
              transform: `translateX(${-offset - 180}px)`,
              color: 'var(--zs-accent-text)',
            }}
            className="w-max text-[clamp(2rem,5cqw,4rem)] leading-[1.15] font-extrabold tracking-tight whitespace-nowrap will-change-transform"
          >
            Interface · Layout · Rhythm · Interface · Layout · Rhythm ·
          </div>
        </div>
      </StageSection>
    );
  }

  return (
    <StageSection alt>
      <div ref={containerRef} className="overflow-hidden py-4 select-none">
        <div
          style={{
            fontFamily: 'var(--zs-fd)',
            transform: `translateX(${offset - 220}px)`,
            color: 'var(--zs-fg)',
          }}
          className="w-max text-[clamp(2.4rem,6.5cqw,5.25rem)] leading-[1.12] font-extrabold tracking-tight whitespace-nowrap will-change-transform"
        >
          Design · Motion · Type · Design · Motion · Type · Design · Motion · Type ·
        </div>
        <div
          style={{
            fontFamily: 'var(--zs-fd)',
            transform: `translateX(${-offset - 220}px)`,
            color: 'var(--zs-safe-accent)',
          }}
          className="mt-1 w-max text-[clamp(2.4rem,6.5cqw,5.25rem)] leading-[1.12] font-extrabold tracking-tight whitespace-nowrap will-change-transform"
        >
          Interface · Layout · Rhythm · Interface · Layout · Rhythm · Interface · Layout ·
        </div>
      </div>
    </StageSection>
  );
};

/* L40: Footer (V0 Multi-Column | V1 Minimal Center | V2 Newsletter Footer) */
export const LayoutL40Footer: React.FC<LayoutStageProps> = ({ variant = 0, onToast }) => {
  const [footEmail, setFootEmail] = useState('');

  const socialStrip = (
    <div className="flex items-center gap-2.5" aria-label="Social links">
      {[
        { name: 'X', icon: SocialX },
        { name: 'GitHub', icon: SocialGitHub },
        { name: 'LinkedIn', icon: SocialLinkedIn },
        { name: 'Instagram', icon: SocialInstagram },
        { name: 'YouTube', icon: SocialYouTube },
      ].map(({ name, icon: SocialIcon }) => (
        <a
          key={name}
          href="#L40"
          aria-label={name}
          onClick={(e) => {
            e.preventDefault();
            onToast(`Opening ${name}`);
          }}
          style={{ color: 'var(--zs-muted)' }}
          className="grid h-8 w-8 place-items-center rounded-full transition-colors hover:bg-[var(--zs-soft)] hover:text-[var(--zs-fg)]"
        >
          <SocialIcon className="h-4 w-4" />
        </a>
      ))}
    </div>
  );

  if (variant === 1) {
    return (
      <StageSection noPadding>
        <footer
          style={{
            backgroundColor: 'var(--zs-bg)',
            borderColor: 'var(--zs-border)',
          }}
          className="border-t py-10 text-center"
        >
          <StageContainer className="flex flex-col items-center gap-5">
            <a
              href="#L40"
              onClick={(e) => e.preventDefault()}
              style={{ fontFamily: 'var(--zs-fd)' }}
              className="text-xl font-extrabold tracking-tight"
            >
              Brand<span style={{ color: 'var(--zs-safe-accent)' }}>.</span>
            </a>
            <div className="flex flex-wrap justify-center gap-6 text-sm font-medium">
              {['Features', 'Pricing', 'Changelog', 'Blog', 'Contact'].map((label) => (
                <a
                  key={label}
                  href="#L40"
                  onClick={(e) => {
                    e.preventDefault();
                    onToast(`Navigated to ${label}`);
                  }}
                  style={{ color: 'var(--zs-muted)' }}
                  className="hover:underline hover:underline-offset-4"
                >
                  {label}
                </a>
              ))}
            </div>
            {socialStrip}
            <p style={{ color: 'var(--zs-muted)' }} className="!m-0 text-xs">
              © 2026 Brand. All rights reserved.
            </p>
          </StageContainer>
        </footer>
      </StageSection>
    );
  }

  if (variant === 2) {
    return (
      <StageSection noPadding>
        <footer
          style={{
            backgroundColor: 'var(--zs-bg)',
            borderColor: 'var(--zs-border)',
          }}
          className="border-t pt-12 pb-8"
        >
          <StageContainer>
            <div className="grid gap-8 @2xl:grid-cols-[1.6fr_1fr_1fr]">
              <div>
                <a
                  href="#L40"
                  onClick={(e) => e.preventDefault()}
                  style={{ fontFamily: 'var(--zs-fd)' }}
                  className="mb-2 inline-block text-xl font-extrabold tracking-tight"
                >
                  Brand<span style={{ color: 'var(--zs-safe-accent)' }}>.</span>
                </a>
                <p className="mb-4 max-w-sm text-sm">
                  Get monthly release notes and new layout templates.
                </p>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!footEmail.trim()) return;
                    onToast('Subscribed 🎉');
                    setFootEmail('');
                  }}
                  className="flex max-w-xs gap-2"
                >
                  <input
                    type="email"
                    required
                    value={footEmail}
                    onChange={(e) => setFootEmail(e.target.value)}
                    placeholder="you@company.com"
                    aria-label="Newsletter email"
                    style={{
                      backgroundColor: 'var(--zs-soft)',
                      borderColor: 'var(--zs-border)',
                      color: 'var(--zs-fg)',
                      borderRadius: 'var(--zs-control-r)',
                    }}
                    className="h-9 min-w-0 flex-1 border px-3 text-xs outline-none focus:border-[var(--zs-safe-accent)]"
                  />
                  <StageButton type="submit" size="sm" variant="primary">
                    Join
                  </StageButton>
                </form>
              </div>
              {[
                { heading: 'Product', links: ['Features', 'Pricing', 'Changelog', 'Docs'] },
                { heading: 'Company', links: ['About', 'Careers', 'Press', 'Contact'] },
              ].map((col) => (
                <div key={col.heading}>
                  <h4 className="mb-3 text-sm font-semibold">{col.heading}</h4>
                  <ul className="space-y-2">
                    {col.links.map((label) => (
                      <li key={label}>
                        <a
                          href="#L40"
                          onClick={(e) => {
                            e.preventDefault();
                            onToast(`Navigated to ${label}`);
                          }}
                          style={{ color: 'var(--zs-muted)' }}
                          className="text-sm hover:underline hover:underline-offset-4"
                        >
                          {label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div
              style={{ borderColor: 'var(--zs-border)' }}
              className="mt-10 flex flex-col items-start justify-between gap-4 border-t pt-6 @xl:flex-row @xl:items-center"
            >
              <p style={{ color: 'var(--zs-muted)' }} className="!m-0 text-xs">
                © 2026 Brand. All rights reserved.
              </p>
              {socialStrip}
            </div>
          </StageContainer>
        </footer>
      </StageSection>
    );
  }

  return (
    <StageSection noPadding>
      <footer
        style={{
          backgroundColor: 'var(--zs-bg)',
          borderColor: 'var(--zs-border)',
        }}
        className="border-t pt-12 pb-8"
      >
        <StageContainer>
          <div className="grid gap-8 @sm:grid-cols-2 @3xl:grid-cols-[2fr_1fr_1fr_1fr]">
            <div>
              <a
                href="#L40"
                onClick={(e) => e.preventDefault()}
                style={{ fontFamily: 'var(--zs-fd)' }}
                className="mb-3 inline-block text-xl font-extrabold tracking-tight"
              >
                Brand<span style={{ color: 'var(--zs-safe-accent)' }}>.</span>
              </a>
              <p className="max-w-xs text-sm">
                Precision interface architecture built for high-clarity digital products.
              </p>
            </div>
            {[
              { heading: 'Product', links: ['Features', 'Pricing', 'Changelog'] },
              { heading: 'Company', links: ['About', 'Careers', 'Press'] },
              { heading: 'Resources', links: ['Blog', 'Help Center', 'Contact'] },
            ].map((col) => (
              <div key={col.heading}>
                <h4 className="mb-3 text-sm font-semibold">{col.heading}</h4>
                <ul className="space-y-2">
                  {col.links.map((label) => (
                    <li key={label}>
                      <a
                        href="#L40"
                        onClick={(e) => {
                          e.preventDefault();
                          onToast(`Navigated to ${label}`);
                        }}
                        style={{ color: 'var(--zs-muted)' }}
                        className="text-sm transition-colors hover:underline hover:underline-offset-4"
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div
            style={{ borderColor: 'var(--zs-border)' }}
            className="mt-10 flex flex-col items-start justify-between gap-4 border-t pt-6 @xl:flex-row @xl:items-center"
          >
            <p style={{ color: 'var(--zs-muted)' }} className="!m-0 text-xs">
              © 2026 Brand. All rights reserved.
            </p>
            {socialStrip}
          </div>
        </StageContainer>
      </footer>
    </StageSection>
  );
};
