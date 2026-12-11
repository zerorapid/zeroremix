import React, { useId, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  Compass,
  FileCode2,
  Gauge,
  Globe,
  Layers,
  MousePointerClick,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Zap,
} from '../icons/AnimatedIcons';
import {
  LogoFigma,
  LogoFramer,
  LogoGitHub,
  LogoLinear,
  LogoNotion,
  LogoRaycast,
  LogoStripe,
  LogoVercel,
} from '../icons/BrandIcons';
import { PlaceholderSlot } from '../studio/PlaceholderSlot';
import {
  StageButton,
  StageCard,
  StageContainer,
  StageSection,
  type LayoutStageProps,
} from './LayoutShared';

/* L7: Logo Marquee (V0 Scrolling Rail | V1 Monochrome Grid | V2 Framed Strip) */
const LOGOS = [
  { name: 'Vercel', icon: LogoVercel },
  { name: 'Linear', icon: LogoLinear },
  { name: 'Stripe', icon: LogoStripe },
  { name: 'Figma', icon: LogoFigma },
  { name: 'GitHub', icon: LogoGitHub },
  { name: 'Notion', icon: LogoNotion },
  { name: 'Framer', icon: LogoFramer },
  { name: 'Raycast', icon: LogoRaycast },
];

export const LayoutL7LogoMarquee: React.FC<LayoutStageProps> = ({ variant = 0 }) => {
  if (variant === 1) {
    return (
      <StageSection alt>
        <StageContainer>
          <p
            style={{ color: 'var(--zs-muted)' }}
            className="mb-6 text-center text-xs font-semibold tracking-wider uppercase"
          >
            Trusted by product & design teams at
          </p>
          <div className="grid grid-cols-2 gap-3 @xl:grid-cols-4">
            {LOGOS.map(({ name, icon: Icon }) => (
              <div
                key={name}
                style={{
                  backgroundColor: 'var(--zs-bg)',
                  borderColor: 'var(--zs-border)',
                  borderRadius: 'var(--zs-control-r)',
                  color: 'var(--zs-fg)',
                }}
                className="flex h-14 items-center justify-center gap-2.5 border text-sm font-bold"
              >
                <Icon className="h-4 w-4 opacity-75" />
                <span>{name}</span>
              </div>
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
            className="flex flex-wrap items-center justify-around gap-6 border px-6 py-6"
          >
            {LOGOS.slice(0, 6).map(({ name, icon: Icon }) => (
              <span
                key={name}
                style={{ fontFamily: 'var(--zs-fd)', color: 'var(--zs-muted)' }}
                className="inline-flex items-center gap-2 text-sm font-bold"
              >
                <Icon className="h-4 w-4 opacity-75" />
                <span>{name}</span>
              </span>
            ))}
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  return (
    <StageSection alt>
      <div className="zs-marquee overflow-hidden py-1 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <div
          style={{ fontFamily: 'var(--zs-fd)', color: 'var(--zs-muted)' }}
          className="zs-marquee-track gap-12 text-base font-bold tracking-tight"
        >
          {[...LOGOS, ...LOGOS].map(({ name, icon: Icon }, idx) => (
            <span
              key={`${name}-${idx}`}
              className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap"
            >
              <Icon className="h-4.5 w-4.5 opacity-75" />
              <span>{name}</span>
            </span>
          ))}
        </div>
      </div>
    </StageSection>
  );
};

/* L8: Feature Grid (V0 3-Col Cards | V1 Hairline Grid | V2 Lead + 2x2) */
const GRID_FEATURES = [
  { icon: Zap, title: 'Instant assembly', desc: 'Compose production-ready layouts in minutes with consistent tokens.' },
  { icon: ShieldCheck, title: 'Verified contrast', desc: 'Every foreground and accent pair is calibrated for WCAG AA legibility.' },
  { icon: Layers, title: 'Composable blocks', desc: 'Swap sections cleanly without stylesheet collisions or spacing drift.' },
  { icon: Sparkles, title: 'Measured motion', desc: 'Compositor-friendly animations that respect reduced motion preferences.' },
  { icon: Gauge, title: 'Zero layout shift', desc: 'Tabular metrics and pre-sized slots keep every viewport steady.' },
  { icon: Globe, title: 'Portable output', desc: 'Export self-contained HTML and React TSX with embedded imagery.' },
];

export const LayoutL8FeatureGrid: React.FC<LayoutStageProps> = ({ variant = 0 }) => {
  if (variant === 1) {
    return (
      <StageSection id="L8" title="Built for the way you work">
        <StageContainer>
          <div
            style={{
              backgroundColor: 'var(--zs-border)',
              borderColor: 'var(--zs-border)',
              borderRadius: 'var(--zs-radius)',
            }}
            className="grid gap-px overflow-hidden border @xl:grid-cols-2 @3xl:grid-cols-3"
          >
            {GRID_FEATURES.map(({ icon: Icon, title, desc }, i) => (
              <div
                key={title}
                data-icon-trigger
                style={{ backgroundColor: 'var(--zs-bg)', '--k': i } as React.CSSProperties}
                className="zs-stagger-item p-5 @2xl:p-6"
              >
                <Icon style={{ color: 'var(--zs-accent-text)' }} className="mb-3 h-5 w-5" />
                <h3 className="mb-1.5">{title}</h3>
                <p className="!m-0 text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  if (variant === 2) {
    const [lead, ...rest] = GRID_FEATURES;
    const LeadIcon = lead.icon;
    return (
      <StageSection id="L8" title="Built for the way you work">
        <StageContainer>
          <div className="grid gap-5 @3xl:grid-cols-[1.1fr_1.9fr]">
            <StageCard highlighted className="justify-between">
              <div>
                <div
                  style={{
                    backgroundColor: 'var(--zs-safe-accent)',
                    color: 'var(--zs-on-accent)',
                    borderRadius: 'var(--zs-control-r)',
                  }}
                  className="mb-5 grid h-11 w-11 place-items-center"
                >
                  <LeadIcon className="h-5 w-5" />
                </div>
                <h3 className="mb-2 text-xl">{lead.title}</h3>
                <p className="text-sm leading-relaxed">{lead.desc}</p>
              </div>
              <span
                style={{ color: 'var(--zs-accent-text)' }}
                className="mt-6 text-xs font-semibold"
              >
                Core system highlight
              </span>
            </StageCard>

            <div className="grid @sm:grid-cols-2" style={{ gap: 'var(--zs-gap)' }}>
              {rest.slice(0, 4).map(({ icon: Icon, title, desc }, i) => (
                <StageCard key={title} style={{ '--k': i } as React.CSSProperties}>
                  <Icon style={{ color: 'var(--zs-accent-text)' }} className="mb-3 h-5 w-5" />
                  <h3 className="mb-1">{title}</h3>
                  <p className="!m-0 text-sm">{desc}</p>
                </StageCard>
              ))}
            </div>
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  return (
    <StageSection id="L8" title="Built for the way you work">
      <StageContainer>
        <div className="grid @xl:grid-cols-2 @3xl:grid-cols-3" style={{ gap: 'var(--zs-gap)' }}>
          {GRID_FEATURES.map(({ icon: Icon, title, desc }, i) => (
            <StageCard key={title} style={{ '--k': i } as React.CSSProperties}>
              <div
                style={{
                  backgroundColor: 'var(--zs-tint)',
                  color: 'var(--zs-tint-ink)',
                  borderRadius: 'var(--zs-control-r)',
                }}
                className="mb-4 grid h-10 w-10 place-items-center"
              >
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mb-1.5">{title}</h3>
              <p className="text-sm">{desc}</p>
            </StageCard>
          ))}
        </div>
      </StageContainer>
    </StageSection>
  );
};

/* L9: Feature List (V0 2-Col Icons | V1 Editorial Index | V2 4-Col Strip) */
export const LayoutL9FeatureList: React.FC<LayoutStageProps> = ({ variant = 0 }) => {
  const items = GRID_FEATURES.slice(0, 4);

  if (variant === 1) {
    return (
      <StageSection alt title="Everything in one place">
        <StageContainer>
          <div className="divide-y" style={{ borderColor: 'var(--zs-border)' }}>
            {items.map(({ title, desc }, i) => (
              <div
                key={title}
                style={{ borderColor: 'var(--zs-border)' }}
                className="grid items-baseline gap-3 py-5 @2xl:grid-cols-[80px_240px_1fr]"
              >
                <span
                  style={{ fontFamily: 'var(--zs-fd)', color: 'var(--zs-accent-text)' }}
                  className="text-sm font-bold tabular-nums"
                >
                  0{i + 1}.
                </span>
                <h3 className="!m-0">{title}</h3>
                <p className="!m-0 text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  if (variant === 2) {
    return (
      <StageSection alt title="Everything in one place">
        <StageContainer>
          <div className="grid @sm:grid-cols-2 @3xl:grid-cols-4" style={{ gap: 'var(--zs-gap)' }}>
            {items.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="space-y-2">
                <Icon style={{ color: 'var(--zs-accent-text)' }} className="h-5 w-5" />
                <h3 className="text-base">{title}</h3>
                <p className="!m-0 text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  return (
    <StageSection alt title="Everything in one place">
      <StageContainer>
        <div className="grid @2xl:grid-cols-2" style={{ gap: 'var(--zs-gap)' }}>
          {items.map(({ icon: Icon, title, desc }, i) => (
            <div
              key={title}
              data-icon-trigger
              style={{ '--k': i } as React.CSSProperties}
              className="zs-stagger-item flex items-start gap-4"
            >
              <div
                style={{
                  backgroundColor: 'var(--zs-tint)',
                  color: 'var(--zs-tint-ink)',
                  borderRadius: 'var(--zs-control-r)',
                }}
                className="grid h-11 w-11 shrink-0 place-items-center"
              >
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="mb-1">{title}</h3>
                <p className="text-sm">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </StageContainer>
    </StageSection>
  );
};

/* L10: Image + text · Left (V0 Split 50/50 | V1 Tall Showcase | V2 Framed Card) */
export const LayoutL10ImageLeft: React.FC<LayoutStageProps> = ({
  variant = 0,
  customImages,
  onImageChange,
  onToast,
}) => {
  const bullets = (
    <ul className="mb-6 space-y-2.5">
      {[
        'Calibrated spacing across all viewports',
        'Inline copy editing with zero setup',
        'Accessible keyboard and screen-reader support',
      ].map((item) => (
        <li key={item} data-icon-trigger className="flex items-start gap-2.5 text-sm">
          <span
            style={{
              backgroundColor: 'var(--zs-tint)',
              color: 'var(--zs-tint-ink)',
            }}
            className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full"
          >
            <Check className="h-3 w-3" />
          </span>
          <span style={{ color: 'var(--zs-muted)' }}>{item}</span>
        </li>
      ))}
    </ul>
  );

  if (variant === 2) {
    return (
      <StageSection>
        <StageContainer>
          <div
            style={{
              backgroundColor: 'var(--zs-soft)',
              borderColor: 'var(--zs-border)',
              borderRadius: 'var(--zs-radius)',
              padding: 'var(--zs-pad)',
            }}
            className="grid items-center gap-6 border @2xl:grid-cols-2"
          >
            <PlaceholderSlot
              slotId="L10-img"
              label="Image 540×300"
              customImage={customImages['L10-img']}
              onImageChange={onImageChange}
              className="min-h-[250px] @2xl:min-h-[310px]"
            />
            <div>
              <h2 className="mb-3">Spend less time building, more time shipping</h2>
              <p className="mb-5">
                Explain one core capability in depth next to visual proof. Clear structure helps
                readers scan benefits effortlessly.
              </p>
              {bullets}
              <StageButton variant="primary" onClick={() => onToast('Opening feature guide')}>
                <span>Learn more</span>
                <ArrowRight className="h-4 w-4" />
              </StageButton>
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
          className={`grid items-center ${variant === 1 ? '@2xl:grid-cols-[1.2fr_1fr]' : '@2xl:grid-cols-2'}`}
          style={{ gap: 'clamp(24px, 4cqw, 56px)' }}
        >
          <PlaceholderSlot
            slotId="L10-img"
            label="Image 540×300"
            customImage={customImages['L10-img']}
            onImageChange={onImageChange}
            className={variant === 1 ? 'min-h-[300px] @2xl:min-h-[380px]' : 'min-h-[250px] @2xl:min-h-[300px]'}
          />
          <div>
            <h2 className="mb-3">Spend less time building, more time shipping</h2>
            <p className="mb-5">
              Explain one core capability in depth next to visual proof. Clear structure helps
              readers scan benefits effortlessly.
            </p>
            {bullets}
            <StageButton onClick={() => onToast('Opening feature guide')}>
              <span>Learn more</span>
              <ArrowRight className="h-4 w-4" />
            </StageButton>
          </div>
        </div>
      </StageContainer>
    </StageSection>
  );
};

/* L11: Image + text · Right (V0 Split 50/50 | V1 Asymmetric 60/40 | V2 Framed Card) */
export const LayoutL11ImageRight: React.FC<LayoutStageProps> = ({
  variant = 0,
  customImages,
  onImageChange,
  onToast,
}) => {
  if (variant === 2) {
    return (
      <StageSection alt>
        <StageContainer>
          <div
            style={{
              backgroundColor: 'var(--zs-bg)',
              borderColor: 'var(--zs-border)',
              borderRadius: 'var(--zs-radius)',
              padding: 'var(--zs-pad)',
            }}
            className="grid items-center gap-6 border @2xl:grid-cols-2"
          >
            <div className="order-2 @2xl:order-1">
              <h2 className="mb-3">Looks sharp on every screen</h2>
              <p className="mb-5">
                Mirror left and right rows to maintain visual rhythm across long product pages
                without fatiguing the reader.
              </p>
              <StageButton variant="primary" onClick={() => onToast('Viewing responsive specs')}>
                <span>Learn more</span>
                <ArrowRight className="h-4 w-4" />
              </StageButton>
            </div>
            <PlaceholderSlot
              slotId="L11-img"
              label="Image 540×300"
              customImage={customImages['L11-img']}
              onImageChange={onImageChange}
              className="order-1 min-h-[250px] @2xl:order-2 @2xl:min-h-[300px]"
            />
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  return (
    <StageSection alt>
      <StageContainer>
        <div
          className={`grid items-center ${variant === 1 ? '@2xl:grid-cols-[0.9fr_1.15fr]' : '@2xl:grid-cols-2'}`}
          style={{ gap: 'clamp(24px, 4cqw, 56px)' }}
        >
          <div className="order-2 @2xl:order-1">
            <h2 className="mb-3">Looks sharp on every screen</h2>
            <p className="mb-5">
              Mirror left and right rows to maintain visual rhythm across long product pages without
              fatiguing the reader.
            </p>
            <StageButton onClick={() => onToast('Viewing responsive specs')}>
              <span>Learn more</span>
              <ArrowRight className="h-4 w-4" />
            </StageButton>
          </div>
          <PlaceholderSlot
            slotId="L11-img"
            label="Image 540×300"
            customImage={customImages['L11-img']}
            onImageChange={onImageChange}
            className={`order-1 @2xl:order-2 ${variant === 1 ? 'min-h-[290px] @2xl:min-h-[360px]' : 'min-h-[250px] @2xl:min-h-[300px]'}`}
          />
        </div>
      </StageContainer>
    </StageSection>
  );
};

/* L15: Bento Grid (V0 Asymmetric 4-Col | V1 Editorial 3-Col | V2 Lead + Strip) */
export const LayoutL15BentoGrid: React.FC<LayoutStageProps> = ({
  variant = 0,
  customImages,
  onImageChange,
}) => {
  if (variant === 1) {
    return (
      <StageSection alt title="The highlights reel">
        <StageContainer>
          <div className="grid auto-rows-[160px] gap-3.5 @xl:grid-cols-3">
            <PlaceholderSlot slotId="L15-b1" label="Feature 1" customImage={customImages['L15-b1']} onImageChange={onImageChange} className="!h-full !min-h-0 @xl:col-span-2" />
            <PlaceholderSlot slotId="L15-b2" label="Feature 2" customImage={customImages['L15-b2']} onImageChange={onImageChange} className="!h-full !min-h-0" />
            <PlaceholderSlot slotId="L15-b3" label="Feature 3" customImage={customImages['L15-b3']} onImageChange={onImageChange} className="!h-full !min-h-0" />
            <PlaceholderSlot slotId="L15-b4" label="Feature 4" customImage={customImages['L15-b4']} onImageChange={onImageChange} className="!h-full !min-h-0 @xl:col-span-2" />
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  if (variant === 2) {
    return (
      <StageSection alt title="The highlights reel">
        <StageContainer>
          <div className="space-y-3.5">
            <div className="grid gap-3.5 @xl:grid-cols-2">
              <PlaceholderSlot slotId="L15-b1" label="Primary highlight" customImage={customImages['L15-b1']} onImageChange={onImageChange} className="min-h-[220px]" />
              <PlaceholderSlot slotId="L15-b2" label="Secondary highlight" customImage={customImages['L15-b2']} onImageChange={onImageChange} className="min-h-[220px]" />
            </div>
            <div className="grid grid-cols-2 gap-3.5 @2xl:grid-cols-4">
              {['b3', 'b4', 'b5', 'b6'].map((id, i) => (
                <PlaceholderSlot
                  key={id}
                  slotId={`L15-${id}`}
                  label={`Tile ${i + 3}`}
                  customImage={customImages[`L15-${id}`]}
                  onImageChange={onImageChange}
                  className="min-h-[130px]"
                />
              ))}
            </div>
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  return (
    <StageSection alt title="The highlights reel">
      <StageContainer>
        <div className="grid auto-rows-[132px] grid-cols-2 gap-3.5 @2xl:grid-cols-4">
          <PlaceholderSlot
            slotId="L15-b1"
            label="2×2"
            customImage={customImages['L15-b1']}
            onImageChange={onImageChange}
            className="col-span-2 row-span-2 !h-full !min-h-0"
          />
          <PlaceholderSlot
            slotId="L15-b2"
            label="2×1"
            customImage={customImages['L15-b2']}
            onImageChange={onImageChange}
            className="col-span-2 !h-full !min-h-0"
          />
          <PlaceholderSlot
            slotId="L15-b3"
            label="1×1"
            customImage={customImages['L15-b3']}
            onImageChange={onImageChange}
            className="!h-full !min-h-0"
          />
          <PlaceholderSlot
            slotId="L15-b4"
            label="1×2"
            customImage={customImages['L15-b4']}
            onImageChange={onImageChange}
            className="row-span-2 !h-full !min-h-0"
          />
          <PlaceholderSlot
            slotId="L15-b5"
            label="1×1"
            customImage={customImages['L15-b5']}
            onImageChange={onImageChange}
            className="!h-full !min-h-0"
          />
          <PlaceholderSlot
            slotId="L15-b6"
            label="2×1"
            customImage={customImages['L15-b6']}
            onImageChange={onImageChange}
            className="col-span-2 !h-full !min-h-0"
          />
        </div>
      </StageContainer>
    </StageSection>
  );
};

/* L16: Horizontal Tabs (V0 Segmented Tabs | V1 Underline Tabs | V2 Card Switcher) */
const HORIZ_TABS = [
  {
    id: 'architecture',
    label: 'Architecture',
    shortDesc: 'Unified section rhythm',
    eyebrow: 'System Structure',
    metric: '50 blocks',
    icon: Layers,
    title: 'Unified design architecture from hero to footer',
    body: 'Spacing, visual hierarchy, and responsive container breakpoints harmonize automatically across every page you assemble.',
    highlights: [
      'Container-query breakpoints adapt cleanly to sidebar or full-bleed stages',
      'Zero CSS leakage between independent product sections',
      'Balanced optical padding on desktop, tablet, and 390px mobile',
    ],
    cta: 'Explore architecture',
    imgLabel: 'Architecture preview',
  },
  {
    id: 'tokens',
    label: 'Live Tokens',
    shortDesc: 'Instant theme calibration',
    eyebrow: 'Token Precision',
    metric: '12 tokens',
    icon: SlidersHorizontal,
    title: 'Calibrate brand color, type, and radius in real time',
    body: 'Tune your accent palette, surface tone, and corner geometry once and watch every interactive state re-balance cleanly.',
    highlights: [
      'Semantic tint and border scales generated from one primary color',
      'Paired display and body typography with optical negative tracking',
      'Instant light, OLED black, and slate dark-mode surface switching',
    ],
    cta: 'Inspect live tokens',
    imgLabel: 'Token calibration preview',
  },
  {
    id: 'motion',
    label: 'Motion',
    shortDesc: '60fps Apple curves',
    eyebrow: 'Tactile Interaction',
    metric: '60 fps',
    icon: Zap,
    title: 'Measured micro-interactions that feel physical',
    body: 'Animated Lucide icons, smooth tab transitions, and scroll entrances run on compositor transforms without layout jitter.',
    highlights: [
      'Hover-responsive animated Lucide icons inside every button and tab',
      'Reduced-motion safeguards respect system accessibility settings',
      'Tactile press feedback with sub-200ms cubic-bezier easing',
    ],
    cta: 'Preview motion curves',
    imgLabel: 'Motion physics preview',
  },
  {
    id: 'reliability',
    label: 'Accessibility',
    shortDesc: 'WCAG AA verified',
    eyebrow: 'Production Ready',
    metric: '4.5:1 AA',
    icon: ShieldCheck,
    title: 'Accessible keyboard navigation and semantic export',
    body: 'Built-in ARIA tablists, arrow-key focus management, and automated contrast verification ship clean React TSX or HTML.',
    highlights: [
      'Full Left/Right/Home/End keyboard navigation across tab panels',
      'WCAG AA contrast guardrails protect every button and text pair',
      'Clean production React TSX and standalone HTML output in one click',
    ],
    cta: 'Verify accessibility',
    imgLabel: 'Accessibility & export preview',
  },
];

export const LayoutL16HorizontalTabs: React.FC<LayoutStageProps> = ({
  variant = 0,
  customImages,
  onImageChange,
  onToast,
}) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();
  const current = HORIZ_TABS[activeIdx];
  const CurrentIcon = current.icon;

  const selectTab = (idx: number, moveFocus = false) => {
    const next = (idx + HORIZ_TABS.length) % HORIZ_TABS.length;
    setActiveIdx(next);
    if (moveFocus) {
      requestAnimationFrame(() => tabRefs.current[next]?.focus());
    }
  };

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      selectTab(idx + 1, true);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      selectTab(idx - 1, true);
    } else if (e.key === 'Home') {
      e.preventDefault();
      selectTab(0, true);
    } else if (e.key === 'End') {
      e.preventDefault();
      selectTab(HORIZ_TABS.length - 1, true);
    }
  };

  const renderVisualShowcase = (slotSuffix: string) => (
    <div className="relative">
      <PlaceholderSlot
        slotId={`L16-tab-${activeIdx}`}
        label={current.imgLabel}
        customImage={customImages[`L16-tab-${activeIdx}`]}
        onImageChange={onImageChange}
        className="min-h-[250px] @2xl:min-h-[320px]"
      />
      <div
        data-icon-trigger
        style={{
          backgroundColor: 'color-mix(in srgb, var(--zs-bg) 92%, transparent)',
          borderColor: 'var(--zs-border)',
          borderRadius: 'var(--zs-control-r)',
        }}
        className="pointer-events-auto absolute bottom-3 left-3 flex items-center gap-2.5 border px-3 py-2 shadow-sm backdrop-blur-md"
      >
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
        <div className="leading-tight">
          <span
            style={{ color: 'var(--zs-muted)' }}
            className="block text-[10px] font-semibold tracking-wider uppercase"
          >
            {current.eyebrow}
          </span>
          <strong className="block text-xs font-bold tabular-nums">{current.metric}</strong>
        </div>
      </div>
      <span className="sr-only">{slotSuffix}</span>
    </div>
  );

  const renderPanelCopy = () => (
    <div className="flex flex-col justify-center">
      <div className="mb-3 inline-flex items-center gap-2 self-start" data-icon-trigger>
        <span
          style={{
            backgroundColor: 'var(--zs-tint)',
            color: 'var(--zs-tint-ink)',
            borderRadius: '8px',
          }}
          className="grid h-7 w-7 place-items-center"
        >
          <CurrentIcon active className="h-3.5 w-3.5" />
        </span>
        <span
          style={{ color: 'var(--zs-accent-text)' }}
          className="text-xs font-semibold tracking-wider uppercase"
        >
          {current.eyebrow}
        </span>
      </div>

      <h3 className="mb-2.5 text-xl font-bold tracking-tight @2xl:text-2xl">{current.title}</h3>
      <p className="mb-5 text-[15px] leading-relaxed">{current.body}</p>

      <ul className="mb-6 space-y-2.5">
        {current.highlights.map((item) => (
          <li key={item} data-icon-trigger className="flex items-start gap-2.5 text-sm">
            <span
              style={{
                backgroundColor: 'var(--zs-tint)',
                color: 'var(--zs-tint-ink)',
              }}
              className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full"
            >
              <Check className="h-3 w-3" />
            </span>
            <span style={{ color: 'var(--zs-fg)' }} className="leading-snug">
              {item}
            </span>
          </li>
        ))}
      </ul>

      <div>
        <StageButton
          variant="secondary"
          size="sm"
          onClick={() => onToast(`${current.cta} (${current.label})`)}
        >
          <span>{current.cta}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </StageButton>
      </div>
    </div>
  );

  return (
    <StageSection
      title="See it from every angle"
      subtitle="Switch perspectives to inspect structure, live tokens, tactile motion, and contrast verification."
    >
      <StageContainer>
        {variant === 1 ? (
          <>
            <div
              role="tablist"
              aria-label="Product perspectives"
              style={{ borderColor: 'var(--zs-border)' }}
              className="no-scrollbar mb-6 flex gap-2 overflow-x-auto border-b @xl:gap-6"
            >
              {HORIZ_TABS.map((tab, idx) => {
                const active = idx === activeIdx;
                const TabIcon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    id={`${baseId}-tab-${tab.id}`}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-controls={`${baseId}-panel`}
                    tabIndex={active ? 0 : -1}
                    onClick={() => selectTab(idx)}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                    style={{
                      borderColor: active ? 'var(--zs-safe-accent)' : 'transparent',
                      color: active ? 'var(--zs-fg)' : 'var(--zs-muted)',
                    }}
                    className="-mb-px inline-flex shrink-0 cursor-pointer items-center gap-2 border-b-2 px-2 pb-3.5 text-sm font-semibold whitespace-nowrap transition-colors hover:text-[var(--zs-fg)]"
                  >
                    <TabIcon
                      active={active}
                      style={{ color: active ? 'var(--zs-accent-text)' : 'currentColor' }}
                      className="h-4 w-4 shrink-0"
                    />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <div
              key={activeIdx}
              id={`${baseId}-panel`}
              role="tabpanel"
              aria-labelledby={`${baseId}-tab-${current.id}`}
              style={{
                backgroundColor: 'var(--zs-soft)',
                borderColor: 'var(--zs-border)',
                borderRadius: 'var(--zs-radius)',
                padding: 'clamp(20px, 3cqw, 36px)',
              }}
              className="zs-panel-enter grid items-center gap-7 border @2xl:grid-cols-2"
            >
              <div className="order-2 @2xl:order-1">{renderPanelCopy()}</div>
              <div className="order-1 @2xl:order-2">{renderVisualShowcase('v1')}</div>
            </div>
          </>
        ) : variant === 2 ? (
          <>
            <div
              role="tablist"
              aria-label="Product perspectives"
              className="mb-6 grid grid-cols-2 gap-3 @2xl:grid-cols-4"
            >
              {HORIZ_TABS.map((tab, idx) => {
                const active = idx === activeIdx;
                const TabIcon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    id={`${baseId}-tab-${tab.id}`}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-controls={`${baseId}-panel`}
                    tabIndex={active ? 0 : -1}
                    onClick={() => selectTab(idx)}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                    style={{
                      backgroundColor: active ? 'var(--zs-bg)' : 'var(--zs-soft)',
                      borderColor: active ? 'var(--zs-safe-accent)' : 'var(--zs-border)',
                      color: 'var(--zs-fg)',
                      borderRadius: 'var(--zs-control-r)',
                      boxShadow: active
                        ? '0 8px 24px color-mix(in srgb, var(--zs-safe-accent) 12%, rgba(0,0,0,0.04))'
                        : undefined,
                    }}
                    className="flex cursor-pointer items-start gap-3 border p-3.5 text-left transition-all hover:-translate-y-0.5"
                  >
                    <span
                      style={{
                        backgroundColor: active ? 'var(--zs-safe-accent)' : 'var(--zs-tint)',
                        color: active ? 'var(--zs-on-accent)' : 'var(--zs-tint-ink)',
                        borderRadius: '8px',
                      }}
                      className="grid h-8 w-8 shrink-0 place-items-center transition-colors"
                    >
                      <TabIcon active={active} className="h-4 w-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-bold">{tab.label}</span>
                      <span style={{ color: 'var(--zs-muted)' }} className="mt-0.5 block truncate text-xs">
                        {tab.shortDesc}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              key={activeIdx}
              id={`${baseId}-panel`}
              role="tabpanel"
              aria-labelledby={`${baseId}-tab-${current.id}`}
              style={{
                backgroundColor: 'var(--zs-bg)',
                borderColor: 'var(--zs-border)',
                borderRadius: 'var(--zs-radius)',
                padding: 'clamp(20px, 3cqw, 36px)',
              }}
              className="zs-panel-enter grid items-center gap-7 border shadow-[0_6px_24px_rgba(0,0,0,0.03)] @2xl:grid-cols-2"
            >
              {renderVisualShowcase('v2')}
              {renderPanelCopy()}
            </div>
          </>
        ) : (
          <>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div
                role="tablist"
                aria-label="Product perspectives"
                style={{
                  backgroundColor: 'var(--zs-soft)',
                  borderColor: 'var(--zs-border)',
                  borderRadius: 'min(calc(var(--zs-radius) * 0.7), 14px)',
                }}
                className="no-scrollbar inline-flex max-w-full gap-1 overflow-x-auto border p-1"
              >
                {HORIZ_TABS.map((tab, idx) => {
                  const active = idx === activeIdx;
                  const TabIcon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      ref={(el) => {
                        tabRefs.current[idx] = el;
                      }}
                      id={`${baseId}-tab-${tab.id}`}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-controls={`${baseId}-panel`}
                      tabIndex={active ? 0 : -1}
                      onClick={() => selectTab(idx)}
                      onKeyDown={(e) => handleTabKeyDown(e, idx)}
                      style={{
                        backgroundColor: active ? 'var(--zs-safe-accent)' : 'transparent',
                        color: active ? 'var(--zs-on-accent)' : 'var(--zs-muted)',
                        borderRadius:
                          'max(6px, calc(min(calc(var(--zs-radius) * 0.7), 14px) - 4px))',
                      }}
                      className={`inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-2 px-3.5 py-1.5 text-sm font-semibold whitespace-nowrap transition-all ${
                        active ? 'shadow-2xs' : 'hover:text-[var(--zs-fg)]'
                      }`}
                    >
                      <TabIcon active={active} className="h-4 w-4 shrink-0" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <span
                data-icon-trigger
                style={{ color: 'var(--zs-muted)' }}
                className="hidden items-center gap-1.5 text-xs font-medium @2xl:inline-flex"
              >
                <Sparkles style={{ color: 'var(--zs-accent-text)' }} className="h-3.5 w-3.5" />
                <span>Use ← → arrow keys to switch</span>
              </span>
            </div>

            <div
              key={activeIdx}
              id={`${baseId}-panel`}
              role="tabpanel"
              aria-labelledby={`${baseId}-tab-${current.id}`}
              style={{
                backgroundColor: 'var(--zs-bg)',
                borderColor: 'var(--zs-border)',
                borderRadius: 'var(--zs-radius)',
                padding: 'clamp(18px, 3cqw, 32px)',
              }}
              className="zs-panel-enter grid items-center border shadow-[0_2px_14px_rgba(0,0,0,0.025)] @2xl:grid-cols-[1.05fr_1fr]"
            >
              <div className="@2xl:pr-7">{renderVisualShowcase('v0')}</div>
              <div className="pt-6 @2xl:pt-0">{renderPanelCopy()}</div>
            </div>
          </>
        )}
      </StageContainer>
    </StageSection>
  );
};

/* L17: Vertical Tabs (V0 Sidebar Left | V1 Sidebar Right | V2 Stacked Panel) */
const VERT_TABS = [
  {
    id: 'v1',
    icon: Layers,
    label: 'Visual hierarchy',
    desc: 'Scale typography and whitespace consistently.',
    imgLabel: 'Topic 1 visual',
  },
  {
    id: 'v2',
    icon: MousePointerClick,
    label: 'Interactive states',
    desc: 'Focus, hover, and keyboard transitions built in.',
    imgLabel: 'Topic 2 visual',
  },
  {
    id: 'v3',
    icon: FileCode2,
    label: 'Export workflow',
    desc: 'Copy clean React TSX or standalone HTML.',
    imgLabel: 'Topic 3 visual',
  },
];

export const LayoutL17VerticalTabs: React.FC<LayoutStageProps> = ({
  variant = 0,
  customImages,
  onImageChange,
}) => {
  const [activeIdx, setActiveIdx] = useState(0);

  const tablist = (
    <div
      role="tablist"
      aria-label="Feature paths"
      style={{
        backgroundColor: 'var(--zs-bg)',
        borderColor: 'var(--zs-border)',
        borderRadius: 'var(--zs-control-r)',
      }}
      className="flex flex-row gap-1 overflow-x-auto border p-1.5 @2xl:flex-col @2xl:self-start"
    >
      {VERT_TABS.map((tab, idx) => {
        const active = idx === activeIdx;
        const TabIcon = tab.icon;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => setActiveIdx(idx)}
            style={{
              backgroundColor: active ? 'var(--zs-safe-accent)' : 'transparent',
              color: active ? 'var(--zs-on-accent)' : 'var(--zs-fg)',
              borderRadius: 'max(4px, calc(var(--zs-control-r) - 4px))',
            }}
            className="inline-flex shrink-0 cursor-pointer items-center gap-2.5 px-3.5 py-2.5 text-left text-sm font-semibold whitespace-nowrap transition-colors"
          >
            <TabIcon active={active} className="h-4 w-4 shrink-0" />
            <span>{tab.label}</span>
          </button>
        );
      })}
    </div>
  );

  const panel = (
    <div key={activeIdx} role="tabpanel" className="zs-panel-enter">
      <PlaceholderSlot
        slotId={`L17-vt-${activeIdx}`}
        label={VERT_TABS[activeIdx].imgLabel}
        customImage={customImages[`L17-vt-${activeIdx}`]}
        onImageChange={onImageChange}
        className="min-h-[250px] @2xl:min-h-[290px]"
      />
    </div>
  );

  if (variant === 2) {
    return (
      <StageSection alt title="Pick your path">
        <StageContainer>
          <div className="space-y-4">
            <div className="grid gap-3 @xl:grid-cols-3">
              {VERT_TABS.map((tab, idx) => {
                const active = idx === activeIdx;
                const TabIcon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    style={{
                      backgroundColor: active ? 'var(--zs-bg)' : 'var(--zs-soft)',
                      borderColor: active ? 'var(--zs-safe-accent)' : 'var(--zs-border)',
                      borderRadius: 'var(--zs-control-r)',
                    }}
                    className="flex cursor-pointer items-start gap-3 border p-4 text-left transition-all"
                  >
                    <span
                      style={{
                        backgroundColor: active ? 'var(--zs-safe-accent)' : 'var(--zs-tint)',
                        color: active ? 'var(--zs-on-accent)' : 'var(--zs-tint-ink)',
                        borderRadius: '8px',
                      }}
                      className="grid h-8 w-8 shrink-0 place-items-center"
                    >
                      <TabIcon active={active} className="h-4 w-4" />
                    </span>
                    <div>
                      <strong className="block text-sm font-semibold">{tab.label}</strong>
                      <span style={{ color: 'var(--zs-muted)' }} className="mt-1 block text-xs">
                        {tab.desc}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
            {panel}
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  const ActiveTabIcon = VERT_TABS[activeIdx].icon;

  const sidebarColumn = (
    <div className="flex h-full flex-col justify-between gap-3">
      {tablist}
      <div
        data-icon-trigger
        style={{
          backgroundColor: 'var(--zs-bg)',
          borderColor: 'var(--zs-border)',
          borderRadius: 'var(--zs-control-r)',
        }}
        className="hidden border p-4 @2xl:block"
      >
        <div className="mb-2 flex items-center justify-between gap-2">
          <span
            style={{
              backgroundColor: 'var(--zs-tint)',
              color: 'var(--zs-tint-ink)',
            }}
            className="grid h-7 w-7 place-items-center rounded-lg"
          >
            <ActiveTabIcon active className="h-3.5 w-3.5" />
          </span>
          <span
            style={{ color: 'var(--zs-muted)' }}
            className="text-[11px] font-semibold tabular-nums"
          >
            0{activeIdx + 1} / 0{VERT_TABS.length}
          </span>
        </div>
        <strong className="mb-1 block text-xs font-semibold">
          {VERT_TABS[activeIdx].label}
        </strong>
        <p style={{ color: 'var(--zs-muted)' }} className="!m-0 text-xs leading-relaxed">
          {VERT_TABS[activeIdx].desc}
        </p>
      </div>
    </div>
  );

  return (
    <StageSection alt title="Pick your path">
      <StageContainer>
        <div
          className={`grid items-stretch gap-6 ${
            variant === 1 ? '@2xl:grid-cols-[1fr_240px]' : '@2xl:grid-cols-[240px_1fr]'
          }`}
        >
          {variant === 1 ? (
            <>
              {panel}
              {sidebarColumn}
            </>
          ) : (
            <>
              {sidebarColumn}
              {panel}
            </>
          )}
        </div>
      </StageContainer>
    </StageSection>
  );
};

/* L18: Numbered Steps (V0 4-Col Top Rule | V1 Connected Rail | V2 2x2 Cards) */
const STEPS = [
  { num: '01', icon: Compass, title: 'Select structure', desc: 'Choose sections matched to your user journey.' },
  { num: '02', icon: SlidersHorizontal, title: 'Tune design tokens', desc: 'Adjust typography, contrast, and spacing live.' },
  { num: '03', icon: Sparkles, title: 'Customize media', desc: 'Drop in product imagery and edit copy inline.' },
  { num: '04', icon: FileCode2, title: 'Export cleanly', desc: 'Ship self-contained HTML or React code fast.' },
];

export const LayoutL18NumberedSteps: React.FC<LayoutStageProps> = ({ variant = 0 }) => {
  if (variant === 1) {
    return (
      <StageSection title="Live in four simple steps">
        <StageContainer>
          <div className="relative grid gap-6 @2xl:grid-cols-4">
            <div
              style={{ backgroundColor: 'var(--zs-border)' }}
              className="pointer-events-none absolute top-4 right-[12%] left-[12%] hidden h-px @2xl:block"
            />
            {STEPS.map((step) => {
              const StepIcon = step.icon;
              return (
                <div
                  key={step.num}
                  data-icon-trigger
                  className="relative flex flex-col items-start @2xl:items-center @2xl:text-center"
                >
                  <span
                    style={{
                      backgroundColor: 'var(--zs-safe-accent)',
                      color: 'var(--zs-on-accent)',
                    }}
                    className="relative z-10 mb-3 grid h-9 w-9 place-items-center rounded-full shadow-2xs"
                  >
                    <StepIcon className="h-4 w-4" />
                  </span>
                  <span
                    style={{ color: 'var(--zs-accent-text)' }}
                    className="mb-0.5 text-[11px] font-bold tracking-wider tabular-nums"
                  >
                    STEP {step.num}
                  </span>
                  <h3 className="mb-1">{step.title}</h3>
                  <p className="!m-0 text-sm">{step.desc}</p>
                </div>
              );
            })}
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  if (variant === 2) {
    return (
      <StageSection title="Live in four simple steps">
        <StageContainer>
          <div className="grid @xl:grid-cols-2" style={{ gap: 'var(--zs-gap)' }}>
            {STEPS.map((step, i) => {
              const StepIcon = step.icon;
              return (
                <StageCard key={step.num} style={{ '--k': i } as React.CSSProperties}>
                  <div className="mb-2.5 flex items-center justify-between">
                    <span
                      style={{ fontFamily: 'var(--zs-fd)', color: 'var(--zs-accent-text)' }}
                      className="text-lg font-extrabold tabular-nums"
                    >
                      {step.num}
                    </span>
                    <span
                      style={{
                        backgroundColor: 'var(--zs-tint)',
                        color: 'var(--zs-tint-ink)',
                        borderRadius: '8px',
                      }}
                      className="grid h-8 w-8 place-items-center"
                    >
                      <StepIcon className="h-4 w-4" />
                    </span>
                  </div>
                  <h3 className="mb-1">{step.title}</h3>
                  <p className="!m-0 text-sm">{step.desc}</p>
                </StageCard>
              );
            })}
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  return (
    <StageSection title="Live in four simple steps">
      <StageContainer>
        <div className="grid @xl:grid-cols-2 @3xl:grid-cols-4" style={{ gap: 'var(--zs-gap)' }}>
          {STEPS.map((step, i) => {
            const StepIcon = step.icon;
            return (
              <div
                key={step.num}
                data-icon-trigger
                style={{
                  borderColor: 'var(--zs-border)',
                  '--k': i,
                } as React.CSSProperties}
                className="zs-stagger-item border-t-2 pt-4"
              >
                <div className="mb-2.5 flex items-center justify-between">
                  <span
                    style={{ fontFamily: 'var(--zs-fd)', color: 'var(--zs-accent-text)' }}
                    className="text-2xl font-extrabold tabular-nums"
                  >
                    {step.num}
                  </span>
                  <StepIcon style={{ color: 'var(--zs-accent-text)' }} className="h-4 w-4 opacity-80" />
                </div>
                <h3 className="mb-1">{step.title}</h3>
                <p className="text-sm">{step.desc}</p>
              </div>
            );
          })}
        </div>
      </StageContainer>
    </StageSection>
  );
};
