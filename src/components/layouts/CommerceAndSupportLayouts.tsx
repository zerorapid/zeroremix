import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Check,
  CircleCheck,
  Clock,
  Download,
  Globe,
  Heart,
  Info,
  MapPin,
  Plus,
  Rocket,
  ShoppingBag,
  Sparkles,
  X,
  Zap,
} from '../icons/AnimatedIcons';
import { LogoApple, LogoGooglePlay } from '../icons/BrandIcons';
import { AppleDatePicker } from '../studio/AppleControls';
import { PlaceholderSlot } from '../studio/PlaceholderSlot';
import {
  StageButton,
  StageCard,
  StageContainer,
  StageSection,
  type LayoutStageProps,
} from './LayoutShared';

/* L19: Pricing (V0 3-Col Balanced | V1 2-Tier Focus | V2 Horizontal Rows) */
export const LayoutL19Pricing: React.FC<LayoutStageProps> = ({ variant = 0, onToast }) => {
  const [yearly, setYearly] = useState(false);

  const plans = [
    {
      name: 'Starter',
      monthly: 0,
      yearly: 0,
      features: ['Up to 3 active projects', 'Community templates', 'Standard HTML export'],
      cta: 'Choose Starter',
      hot: false,
    },
    {
      name: 'Pro',
      monthly: 29,
      yearly: 23,
      features: ['Everything in Starter', 'Unlimited design tokens', 'Priority email support'],
      cta: 'Choose Pro',
      hot: true,
    },
    {
      name: 'Business',
      monthly: 99,
      yearly: 79,
      features: ['Everything in Pro', 'Shared team libraries', 'SSO & audit logs'],
      cta: 'Contact sales',
      hot: false,
    },
  ];

  const billingToggle = (
    <div className="mb-7 flex flex-wrap items-center justify-center gap-3 text-sm font-medium">
      <button
        type="button"
        onClick={() => setYearly(false)}
        style={{ color: !yearly ? 'var(--zs-fg)' : 'var(--zs-muted)' }}
        className="cursor-pointer font-semibold"
      >
        Monthly
      </button>
      <button
        type="button"
        role="switch"
        aria-checked={yearly}
        aria-label="Toggle yearly billing"
        onClick={() => setYearly((v) => !v)}
        style={{
          backgroundColor: yearly ? 'var(--zs-safe-accent)' : '#73737b',
        }}
        className="relative inline-flex h-[30px] w-[50px] shrink-0 cursor-pointer items-center rounded-full transition-colors"
      >
        <span
          className={`inline-block h-[24px] w-[24px] rounded-full bg-white shadow-md transition-transform duration-200 ease-[cubic-bezier(0.32,0.72,0,1)] ${
            yearly ? 'translate-x-[23px]' : 'translate-x-[3px]'
          }`}
        />
      </button>
      <button
        type="button"
        onClick={() => setYearly(true)}
        style={{ color: yearly ? 'var(--zs-fg)' : 'var(--zs-muted)' }}
        className="cursor-pointer font-semibold"
      >
        Yearly
      </button>
      <span
        style={{
          backgroundColor: 'var(--zs-tint)',
          color: 'var(--zs-tint-ink)',
        }}
        className="rounded-full px-2.5 py-0.5 text-xs font-semibold"
      >
        Save 20%
      </span>
    </div>
  );

  if (variant === 1) {
    return (
      <StageSection alt id="L19" title="Simple two-tier pricing" centered>
        <StageContainer>
          {billingToggle}
          <div className="mx-auto grid max-w-4xl @2xl:grid-cols-2" style={{ gap: 'var(--zs-gap)' }}>
            {plans.slice(0, 2).map((plan, idx) => (
              <StageCard
                key={plan.name}
                highlighted={plan.hot}
                className="h-full"
                style={{ '--k': idx } as React.CSSProperties}
              >
                <div className="mb-1 flex items-center justify-between">
                  <h3>{plan.name}</h3>
                  {plan.hot && (
                    <span
                      style={{ backgroundColor: 'var(--zs-tint)', color: 'var(--zs-tint-ink)' }}
                      className="rounded-full px-2.5 py-0.5 text-xs font-semibold"
                    >
                      Popular
                    </span>
                  )}
                </div>
                <div
                  style={{ fontFamily: 'var(--zs-fd)' }}
                  className="my-3 text-4xl font-extrabold tabular-nums"
                >
                  ${yearly ? plan.yearly : plan.monthly}
                  <span style={{ color: 'var(--zs-muted)' }} className="text-sm font-normal">
                    {' '}
                    /mo
                  </span>
                </div>
                <ul className="mb-6 space-y-2.5">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-sm">
                      <Check
                        style={{ color: 'var(--zs-accent-text)' }}
                        className="mt-0.5 h-4 w-4 shrink-0"
                      />
                      <span style={{ color: 'var(--zs-muted)' }}>{feat}</span>
                    </li>
                  ))}
                </ul>
                <StageButton
                  variant={plan.hot ? 'primary' : 'secondary'}
                  onClick={() => onToast(`${plan.name} selected`)}
                  className="mt-auto w-full"
                >
                  {plan.cta}
                </StageButton>
              </StageCard>
            ))}
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  if (variant === 2) {
    return (
      <StageSection alt id="L19" title="Pricing that grows with you">
        <StageContainer>
          {billingToggle}
          <div className="space-y-3.5">
            {plans.map((plan) => (
              <div
                key={plan.name}
                style={{
                  backgroundColor: 'var(--zs-bg)',
                  borderColor: plan.hot ? 'var(--zs-safe-accent)' : 'var(--zs-border)',
                  borderRadius: 'var(--zs-radius)',
                  padding: 'var(--zs-pad)',
                }}
                className="grid items-center gap-4 border @2xl:grid-cols-[180px_1fr_auto]"
              >
                <div>
                  <h3 className="mb-1">{plan.name}</h3>
                  <div
                    style={{ fontFamily: 'var(--zs-fd)' }}
                    className="text-2xl font-extrabold tabular-nums"
                  >
                    ${yearly ? plan.yearly : plan.monthly}
                    <span style={{ color: 'var(--zs-muted)' }} className="text-xs font-normal">
                      /mo
                    </span>
                  </div>
                </div>
                <ul className="flex flex-wrap gap-x-6 gap-y-1.5 text-sm">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-1.5">
                      <Check style={{ color: 'var(--zs-accent-text)' }} className="h-3.5 w-3.5 shrink-0" />
                      <span style={{ color: 'var(--zs-muted)' }}>{feat}</span>
                    </li>
                  ))}
                </ul>
                <StageButton
                  variant={plan.hot ? 'primary' : 'secondary'}
                  onClick={() => onToast(`${plan.name} selected`)}
                >
                  {plan.cta}
                </StageButton>
              </div>
            ))}
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  return (
    <StageSection alt id="L19" title="Pricing that grows with you">
      <StageContainer>
        {billingToggle}
        <div className="grid @2xl:grid-cols-3" style={{ gap: 'var(--zs-gap)' }}>
          {plans.map((plan, idx) => (
            <StageCard
              key={plan.name}
              highlighted={plan.hot}
              style={{ '--k': idx } as React.CSSProperties}
            >
              {plan.hot && (
                <span
                  style={{
                    backgroundColor: 'var(--zs-tint)',
                    color: 'var(--zs-tint-ink)',
                  }}
                  className="mb-2.5 self-start rounded-full px-2.5 py-0.5 text-xs font-semibold"
                >
                  Popular
                </span>
              )}
              <h3>{plan.name}</h3>
              <div
                style={{ fontFamily: 'var(--zs-fd)' }}
                className="my-2 text-4xl font-extrabold tabular-nums"
              >
                ${yearly ? plan.yearly : plan.monthly}
                <span style={{ color: 'var(--zs-muted)' }} className="text-sm font-normal">
                  {' '}
                  /mo
                </span>
              </div>
              <ul className="mb-6 space-y-2">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2 text-sm">
                    <Check
                      style={{ color: 'var(--zs-accent-text)' }}
                      className="mt-0.5 h-4 w-4 shrink-0"
                    />
                    <span style={{ color: 'var(--zs-muted)' }}>{feat}</span>
                  </li>
                ))}
              </ul>
              <StageButton
                variant={plan.hot ? 'primary' : 'secondary'}
                onClick={() => onToast(`${plan.name} selected`)}
                className="mt-auto w-full"
              >
                {plan.cta}
              </StageButton>
            </StageCard>
          ))}
        </div>
      </StageContainer>
    </StageSection>
  );
};

/* L20: Team Grid (V0 4-Col Square | V1 2-Col Bio Split | V2 Round Avatars) */
const TEAM = [
  { name: 'Liam Bennett', role: 'Design Lead', bio: 'Previously led interface systems across mobile and desktop flagship launches.' },
  { name: 'Maya Lin', role: 'Staff Engineer', bio: 'Focused on accessibility calibration, layout performance, and CSS architecture.' },
  { name: 'Noah Moreau', role: 'Product Manager', bio: 'Shapes modular workflows that unite design teams and engineers cleanly.' },
  { name: 'Aria Kim', role: 'UX Researcher', bio: 'Runs readability and interaction studies across 40+ international teams.' },
];

export const LayoutL20TeamGrid: React.FC<LayoutStageProps> = ({
  variant = 0,
  customImages,
  onImageChange,
}) => {
  if (variant === 1) {
    return (
      <StageSection title="The people behind the pixels">
        <StageContainer>
          <div className="grid @2xl:grid-cols-2" style={{ gap: 'var(--zs-gap)' }}>
            {TEAM.map((member, idx) => (
              <StageCard
                key={member.name}
                className="!flex-row items-center gap-4"
                style={{ '--k': idx } as React.CSSProperties}
              >
                <PlaceholderSlot
                  slotId={`L20-t-${idx}`}
                  label="Photo"
                  customImage={customImages[`L20-t-${idx}`]}
                  onImageChange={onImageChange}
                  className="!h-24 !min-h-0 !w-24 shrink-0"
                />
                <div>
                  <h3 className="mb-0.5">{member.name}</h3>
                  <span style={{ color: 'var(--zs-accent-text)' }} className="mb-1.5 block text-xs font-semibold">
                    {member.role}
                  </span>
                  <p className="!m-0 text-xs leading-relaxed">{member.bio}</p>
                </div>
              </StageCard>
            ))}
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  if (variant === 2) {
    return (
      <StageSection alt title="The people behind the pixels" centered>
        <StageContainer>
          <div className="grid grid-cols-2 @3xl:grid-cols-4" style={{ gap: 'var(--zs-gap)' }}>
            {TEAM.map((member, idx) => (
              <div
                key={member.name}
                style={{ '--k': idx } as React.CSSProperties}
                className="zs-stagger-item text-center"
              >
                <PlaceholderSlot
                  slotId={`L20-t-${idx}`}
                  label="Photo"
                  customImage={customImages[`L20-t-${idx}`]}
                  onImageChange={onImageChange}
                  className="mx-auto mb-3 aspect-square !min-h-0 !w-36 !rounded-full"
                  roundedClass="rounded-full"
                />
                <h3>{member.name}</h3>
                <p className="text-sm">{member.role}</p>
              </div>
            ))}
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  return (
    <StageSection title="The people behind the pixels">
      <StageContainer>
        <div className="grid grid-cols-2 @3xl:grid-cols-4" style={{ gap: 'var(--zs-gap)' }}>
          {TEAM.map((member, idx) => (
            <div
              key={member.name}
              style={{ '--k': idx } as React.CSSProperties}
              className="zs-stagger-item text-center"
            >
              <PlaceholderSlot
                slotId={`L20-t-${idx}`}
                label="Photo"
                customImage={customImages[`L20-t-${idx}`]}
                onImageChange={onImageChange}
                className="mb-3 aspect-square !min-h-0"
              />
              <h3>{member.name}</h3>
              <p className="text-sm">{member.role}</p>
            </div>
          ))}
        </div>
      </StageContainer>
    </StageSection>
  );
};

/* L21: Blog / Article Cards (V0 3-Col Cards | V1 Lead + Stack | V2 Editorial List) */
const ARTICLES = [
  {
    category: 'Design Systems',
    date: 'Mar 2026',
    title: 'Calibrating color contrast automatically',
    excerpt: 'How mathematical luminance checks keep brand palettes readable without dulling hues.',
  },
  {
    category: 'Motion',
    date: 'Feb 2026',
    title: 'Sub-200ms interactions that feel effortless',
    excerpt: 'Choosing spring curves and compositor-only transforms for tactile interfaces.',
  },
  {
    category: 'Engineering',
    date: 'Jan 2026',
    title: 'Structuring 50 sections with zero CSS drift',
    excerpt: 'Why isolated container tokens scale cleanly across landing and product teams.',
  },
];

export const LayoutL21Articles: React.FC<LayoutStageProps> = ({
  variant = 0,
  customImages,
  onImageChange,
  onToast,
}) => {
  if (variant === 1) {
    const [lead, ...rest] = ARTICLES;
    return (
      <StageSection alt title="Fresh from the journal">
        <StageContainer>
          <div className="grid items-stretch @2xl:grid-cols-[1.15fr_1fr]" style={{ gap: 'var(--zs-gap)' }}>
            <StageCard className="h-full !p-4">
              <PlaceholderSlot
                slotId="L21-a-0"
                label="Featured cover"
                customImage={customImages['L21-a-0']}
                onImageChange={onImageChange}
                className="mb-4 min-h-[210px]"
                roundedClass="rounded-[max(6px,calc(var(--zs-radius)-10px))]"
              />
              <span style={{ color: 'var(--zs-accent-text)' }} className="mb-1 text-xs font-semibold">
                {lead.category} · {lead.date}
              </span>
              <h3 className="mb-2 text-lg">{lead.title}</h3>
              <p className="mb-4 text-sm">{lead.excerpt}</p>
              <button
                type="button"
                onClick={() => onToast(`Opening “${lead.title}”`)}
                style={{ color: 'var(--zs-accent-text)' }}
                className="mt-auto inline-flex items-center gap-1 self-start text-xs font-semibold hover:underline"
              >
                <span>Read article</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </StageCard>
            <div className="flex flex-col gap-4">
              {rest.map((art) => (
                <StageCard key={art.title} className="flex-1 justify-between">
                  <div>
                    <span style={{ color: 'var(--zs-accent-text)' }} className="mb-1 block text-xs font-semibold">
                      {art.category} · {art.date}
                    </span>
                    <button
                      type="button"
                      onClick={() => onToast(`Opening “${art.title}”`)}
                      className="mb-1.5 text-left text-base font-semibold hover:underline"
                    >
                      {art.title}
                    </button>
                    <p className="!m-0 text-sm">{art.excerpt}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToast(`Opening “${art.title}”`)}
                    style={{ color: 'var(--zs-accent-text)' }}
                    className="mt-3 inline-flex items-center gap-1 self-start text-xs font-semibold hover:underline"
                  >
                    <span>Read article</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </StageCard>
              ))}
            </div>
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  if (variant === 2) {
    return (
      <StageSection title="Fresh from the journal">
        <StageContainer>
          <div className="divide-y" style={{ borderColor: 'var(--zs-border)' }}>
            {ARTICLES.map((art, idx) => (
              <div
                key={art.title}
                style={{ borderColor: 'var(--zs-border)' }}
                className="grid items-center gap-4 py-5 @2xl:grid-cols-[140px_1fr_auto]"
              >
                <span style={{ color: 'var(--zs-accent-text)' }} className="text-xs font-semibold">
                  {art.category} · {art.date}
                </span>
                <div>
                  <h3 className="mb-1">{art.title}</h3>
                  <p className="!m-0 text-sm">{art.excerpt}</p>
                </div>
                <StageButton size="sm" onClick={() => onToast(`Opening “${art.title}”`)}>
                  Read {idx + 1}
                </StageButton>
              </div>
            ))}
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  return (
    <StageSection alt title="Fresh from the journal">
      <StageContainer>
        <div className="grid @2xl:grid-cols-3" style={{ gap: 'var(--zs-gap)' }}>
          {ARTICLES.map((art, idx) => (
            <StageCard key={art.title} className="!p-3.5" style={{ '--k': idx } as React.CSSProperties}>
              <PlaceholderSlot
                slotId={`L21-a-${idx}`}
                label="Cover"
                customImage={customImages[`L21-a-${idx}`]}
                onImageChange={onImageChange}
                className="mb-3.5 min-h-[160px]"
                roundedClass="rounded-[max(6px,calc(var(--zs-radius)-10px))]"
              />
              <a
                href="#L21"
                onClick={(e) => {
                  e.preventDefault();
                  onToast(`Opening “${art.title}”`);
                }}
                className="flex flex-1 flex-col"
              >
                <div
                  style={{ color: 'var(--zs-accent-text)' }}
                  className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold"
                >
                  <span>{art.category}</span>
                  <span aria-hidden="true">·</span>
                  <span style={{ color: 'var(--zs-muted)' }}>{art.date}</span>
                </div>
                <h3 className="mb-1.5">{art.title}</h3>
                <p className="text-sm">{art.excerpt}</p>
              </a>
            </StageCard>
          ))}
        </div>
      </StageContainer>
    </StageSection>
  );
};

/* L23: FAQ (V0 Split Accordion | V1 Centered Stack | V2 2-Col Open Q&A) */
const FAQS = [
  {
    q: 'Can I try it before I pay?',
    a: 'Yes. Every plan starts with a 14-day free trial, and you will not need a credit card to begin.',
  },
  {
    q: 'Can I change plans later?',
    a: 'Anytime. Upgrade or downgrade in a click and we will adjust your bill to the day.',
  },
  {
    q: 'Is my data secure?',
    a: 'Your data is encrypted in transit and at rest, and backed up every day.',
  },
  {
    q: 'Do you offer team discounts?',
    a: 'Teams of 10 or more get volume pricing. Talk to us and we will tailor a plan.',
  },
  {
    q: 'How do I cancel?',
    a: 'Cancel from your settings whenever you like. No calls, no forms, no fees.',
  },
];

export const LayoutL23Faq: React.FC<LayoutStageProps> = ({ variant = 0 }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (variant === 2) {
    return (
      <StageSection alt id="L23" title="Questions, answered">
        <StageContainer>
          <div className="grid @2xl:grid-cols-2" style={{ gap: 'var(--zs-gap)' }}>
            {FAQS.slice(0, 4).map((item, idx) => (
              <StageCard key={item.q} style={{ '--k': idx } as React.CSSProperties}>
                <h3 className="mb-2">{item.q}</h3>
                <p className="!m-0 text-sm leading-relaxed">{item.a}</p>
              </StageCard>
            ))}
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  const accordionBox = (
    <div
      style={{
        backgroundColor: 'var(--zs-bg)',
        borderColor: 'var(--zs-border)',
        borderRadius: 'var(--zs-radius)',
      }}
      className="divide-y border px-5"
    >
      {FAQS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.q} style={{ borderColor: 'var(--zs-border)' }} className="py-4">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              style={{ fontFamily: 'var(--zs-fd)', color: 'var(--zs-fg)' }}
              className="flex w-full items-center justify-between gap-4 text-left text-base font-semibold transition-colors hover:opacity-80"
            >
              <span>{item.q}</span>
              <Plus
                style={{ color: 'var(--zs-accent-text)' }}
                className={`h-5 w-5 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  isOpen ? 'rotate-45' : ''
                }`}
              />
            </button>
            <div
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <p className="pt-2.5 text-sm">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );

  if (variant === 1) {
    return (
      <StageSection
        alt
        id="L23"
        centered
        title="Questions, answered"
        subtitle="Clear answers on trials, plan flexibility, security guarantees, and team billing."
      >
        <StageContainer>
          <div className="mx-auto max-w-3xl">{accordionBox}</div>
        </StageContainer>
      </StageSection>
    );
  }

  return (
    <StageSection alt id="L23">
      <StageContainer>
        <div
          className="grid items-start @2xl:grid-cols-[320px_1fr]"
          style={{ gap: 'clamp(24px, 4cqw, 56px)' }}
        >
          <div>
            <h2 className="mb-3">Questions, answered</h2>
            <p className="text-[15px] leading-relaxed">
              Clear answers on trials, plan flexibility, security guarantees, and team billing.
            </p>
          </div>
          {accordionBox}
        </div>
      </StageContainer>
    </StageSection>
  );
};

/* L25: Dual-Mode Timeline (V0 Horizontal Rail | V1 Centered Spine | V2 Editorial List) */
const MILESTONES = [
  {
    year: '2019',
    tag: 'Day 01',
    icon: Rocket,
    imgLabel: '2019 Launchpad',
    title: 'Started in a spare room',
    desc: 'Two founders, one laptop, and a list of problems worth solving.',
  },
  {
    year: '2021',
    tag: '1K+ teams',
    icon: Sparkles,
    imgLabel: '2021 Growth',
    title: 'First 1,000 customers',
    desc: 'Word of mouth did the selling while we focused obsessively on support.',
  },
  {
    year: '2023',
    tag: '40+ regions',
    icon: Globe,
    imgLabel: '2023 Global',
    title: 'Went global',
    desc: 'Teams in 40 countries now plan and launch their sites with us.',
  },
  {
    year: '2026',
    tag: 'v2.6 Core',
    icon: Zap,
    imgLabel: '2026 Platform',
    title: 'A whole new platform',
    desc: 'Rebuilt from the ground up with instant token calibration and cleaner exports.',
  },
];

export const LayoutL25Timeline: React.FC<LayoutStageProps> = ({
  variant = 0,
  motionEnabled,
  customImages,
  onImageChange,
}) => {
  const tlRef = useRef<HTMLDivElement>(null);
  const [orientation, setOrientation] = useState<'horizontal' | 'vertical'>('horizontal');
  const [activeStep, setActiveStep] = useState(1);

  useEffect(() => {
    setOrientation(variant === 1 ? 'vertical' : 'horizontal');
  }, [variant]);

  useEffect(() => {
    if (orientation !== 'vertical') return;
    if (!motionEnabled || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setActiveStep(MILESTONES.length - 1);
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const el = tlRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const ratio = Math.min(
        1,
        Math.max(0, (window.innerHeight * 0.65 - rect.top) / Math.max(1, rect.height))
      );
      const stepIdx = Math.min(
        MILESTONES.length - 1,
        Math.max(0, Math.floor(ratio * MILESTONES.length))
      );
      setActiveStep(stepIdx);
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
  }, [motionEnabled, orientation]);

  if (variant === 2) {
    return (
      <StageSection alt title="How we got here">
        <StageContainer>
          <div className="divide-y" style={{ borderColor: 'var(--zs-border)' }}>
            {MILESTONES.map((item, idx) => {
              const ItemIcon = item.icon;
              return (
                <div
                  key={item.year}
                  data-icon-trigger
                  style={{ borderColor: 'var(--zs-border)' }}
                  className="grid items-center gap-4 py-5 @2xl:grid-cols-[120px_112px_1fr]"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      style={{
                        backgroundColor: 'var(--zs-tint)',
                        color: 'var(--zs-tint-ink)',
                        borderRadius: '8px',
                      }}
                      className="grid h-8 w-8 shrink-0 place-items-center"
                    >
                      <ItemIcon className="h-4 w-4" />
                    </span>
                    <span
                      style={{ fontFamily: 'var(--zs-fd)', color: 'var(--zs-accent-text)' }}
                      className="text-xl font-extrabold tabular-nums"
                    >
                      {item.year}
                    </span>
                  </div>
                  <PlaceholderSlot
                    slotId={`L25-m-${idx}`}
                    label={item.imgLabel}
                    customImage={customImages[`L25-m-${idx}`]}
                    onImageChange={onImageChange}
                    className="!h-[72px] !min-h-0"
                    roundedClass="rounded-[max(8px,calc(var(--zs-radius)-10px))]"
                  />
                  <div>
                    <h3 className="mb-1">{item.title}</h3>
                    <p className="!m-0 text-sm">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  const horizProgressPct = (activeStep / (MILESTONES.length - 1)) * 100;
  const vertProgressPct = ((activeStep + 0.5) / MILESTONES.length) * 100;

  return (
    <StageSection alt>
      <StageContainer>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-[540px]">
            <h2>How we got here</h2>
            <p className="mt-2 text-[15px] leading-relaxed">
              Every chapter built toward calmer defaults, sharper contrast, and faster launches.
            </p>
          </div>

          <div
            role="group"
            aria-label="Timeline layout orientation"
            style={{
              backgroundColor: 'var(--zs-bg)',
              borderColor: 'var(--zs-border)',
            }}
            className="inline-flex shrink-0 items-center gap-0.5 rounded-full border p-1 shadow-2xs"
          >
            {(['horizontal', 'vertical'] as const).map((mode) => {
              const active = orientation === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setOrientation(mode)}
                  style={{
                    backgroundColor: active ? 'var(--zs-safe-accent)' : 'transparent',
                    color: active ? 'var(--zs-on-accent)' : 'var(--zs-muted)',
                  }}
                  className="rounded-full px-3.5 py-1.5 text-xs font-semibold capitalize transition-colors"
                >
                  {mode}
                </button>
              );
            })}
          </div>
        </div>

        {orientation === 'horizontal' ? (
          <div className="relative">
            <div className="relative hidden @2xl:block">
              <div
                style={{ backgroundColor: 'var(--zs-border)' }}
                className="pointer-events-none absolute top-[17px] right-[12.5%] left-[12.5%] h-[2px] rounded-full"
              >
                <div
                  style={{
                    backgroundColor: 'var(--zs-safe-accent)',
                    width: `${horizProgressPct}%`,
                  }}
                  className="h-full rounded-full transition-[width] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]"
                />
              </div>
            </div>

            <div className="no-scrollbar flex snap-x snap-mandatory items-stretch gap-4 overflow-x-auto pb-2 @2xl:grid @2xl:grid-cols-4 @2xl:overflow-visible @2xl:pb-0">
              {MILESTONES.map((item, idx) => {
                const isReached = idx <= activeStep;
                const isCurrent = idx === activeStep;
                const ItemIcon = item.icon;
                return (
                  <div
                    key={item.year}
                    data-icon-trigger
                    className="relative flex w-[264px] shrink-0 snap-start flex-col @2xl:w-auto"
                  >
                    {idx < MILESTONES.length - 1 && (
                      <div
                        style={{
                          backgroundColor:
                            idx < activeStep ? 'var(--zs-safe-accent)' : 'var(--zs-border)',
                        }}
                        className="pointer-events-none absolute top-[17px] left-1/2 h-[2px] w-[calc(100%+16px)] @2xl:hidden"
                      />
                    )}

                    <div className="relative z-10 mb-5 flex flex-col items-center">
                      <button
                        type="button"
                        aria-label={`Select ${item.year}: ${item.title}`}
                        onClick={() => setActiveStep(idx)}
                        style={{
                          backgroundColor: isReached ? 'var(--zs-safe-accent)' : 'var(--zs-bg)',
                          borderColor: isReached ? 'var(--zs-safe-accent)' : 'var(--zs-border)',
                          color: isReached ? 'var(--zs-on-accent)' : 'var(--zs-muted)',
                          boxShadow: isCurrent ? '0 0 0 6px var(--zs-tint)' : undefined,
                        }}
                        className="grid h-9 w-9 place-items-center rounded-full border-2 transition-all duration-300"
                      >
                        <ItemIcon active={isCurrent} className="h-4 w-4" />
                      </button>
                    </div>

                    <div
                      onClick={() => setActiveStep(idx)}
                      style={{
                        backgroundColor: 'var(--zs-bg)',
                        borderColor: isCurrent
                          ? 'color-mix(in srgb, var(--zs-safe-accent) 60%, var(--zs-border))'
                          : 'var(--zs-border)',
                        borderRadius: 'var(--zs-radius)',
                        boxShadow: isCurrent
                          ? '0 12px 32px color-mix(in srgb, var(--zs-safe-accent) 12%, rgba(0, 0, 0, 0.05))'
                          : '0 1px 4px rgba(0, 0, 0, 0.025)',
                      }}
                      className="flex flex-1 cursor-pointer flex-col border p-3.5 text-left transition-all duration-300 hover:-translate-y-0.5"
                    >
                      <PlaceholderSlot
                        slotId={`L25-m-${idx}`}
                        label={item.imgLabel}
                        customImage={customImages[`L25-m-${idx}`]}
                        onImageChange={onImageChange}
                        className="mb-3 !min-h-[116px]"
                        roundedClass="rounded-[max(8px,calc(var(--zs-radius)-8px))]"
                      />
                      <div className="mb-1.5 flex items-center justify-between gap-2">
                        <span
                          style={{
                            color: 'var(--zs-accent-text)',
                          }}
                          className="text-xs font-bold tracking-wide tabular-nums"
                        >
                          {item.year}
                        </span>
                        <span
                          style={{
                            backgroundColor: 'var(--zs-tint)',
                            color: 'var(--zs-tint-ink)',
                          }}
                          className="rounded-full px-2 py-0.5 text-[10px] font-semibold"
                        >
                          {item.tag}
                        </span>
                      </div>
                      <h3 className="mb-1.5 text-base">{item.title}</h3>
                      <p className="!m-0 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div ref={tlRef} className="relative mx-auto max-w-[960px]">
            <div
              style={{ backgroundColor: 'var(--zs-border)' }}
              className="pointer-events-none absolute top-9 bottom-9 left-[17px] w-[2px] @2xl:left-1/2 @2xl:-translate-x-1/2"
            />
            <div
              style={{
                backgroundColor: 'var(--zs-safe-accent)',
                height: `${Math.min(100, vertProgressPct)}%`,
              }}
              className="pointer-events-none absolute top-9 left-[17px] max-h-[calc(100%-72px)] w-[2px] transition-[height] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] @2xl:left-1/2 @2xl:-translate-x-1/2"
            />

            <div className="space-y-6">
              {MILESTONES.map((item, idx) => {
                const isReached = idx <= activeStep;
                const isCurrent = idx === activeStep;
                const isRight = idx % 2 === 1;
                const ItemIcon = item.icon;

                const cardNode = (
                  <div
                    onClick={() => setActiveStep(idx)}
                    data-icon-trigger
                    style={{
                      backgroundColor: 'var(--zs-bg)',
                      borderColor: isCurrent
                        ? 'color-mix(in srgb, var(--zs-safe-accent) 60%, var(--zs-border))'
                        : 'var(--zs-border)',
                      borderRadius: 'var(--zs-radius)',
                      padding: 'var(--zs-pad)',
                      boxShadow: isCurrent
                        ? '0 12px 32px color-mix(in srgb, var(--zs-safe-accent) 12%, rgba(0, 0, 0, 0.05))'
                        : '0 1px 4px rgba(0, 0, 0, 0.025)',
                    }}
                    className="w-full cursor-pointer border text-left transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <div className="mb-2.5 flex items-center justify-between gap-2">
                      <span
                        style={{
                          backgroundColor: 'var(--zs-tint)',
                          color: 'var(--zs-tint-ink)',
                        }}
                        className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-bold tabular-nums"
                      >
                        <ItemIcon active={isCurrent} className="h-3.5 w-3.5" />
                        <span>{item.year}</span>
                      </span>
                      <span style={{ color: 'var(--zs-muted)' }} className="text-xs font-semibold">
                        {item.tag}
                      </span>
                    </div>
                    <h3 className="mb-1.5">{item.title}</h3>
                    <p className="!m-0 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                );

                const counterpartMediaNode = (
                  <div
                    onClick={() => setActiveStep(idx)}
                    className={`hidden h-full cursor-pointer items-center @2xl:flex ${
                      isRight ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    <div
                      style={{
                        borderColor: isCurrent
                          ? 'color-mix(in srgb, var(--zs-safe-accent) 45%, var(--zs-border))'
                          : 'var(--zs-border)',
                        borderRadius: 'var(--zs-radius)',
                        backgroundColor: 'var(--zs-bg)',
                      }}
                      className="w-full max-w-[340px] border p-2.5 transition-all duration-300 hover:-translate-y-0.5"
                    >
                      <PlaceholderSlot
                        slotId={`L25-m-${idx}`}
                        label={item.imgLabel}
                        customImage={customImages[`L25-m-${idx}`]}
                        onImageChange={onImageChange}
                        className="!min-h-[126px]"
                        roundedClass="rounded-[max(8px,calc(var(--zs-radius)-8px))]"
                      />
                    </div>
                  </div>
                );

                return (
                  <div
                    key={item.year}
                    className="grid grid-cols-[36px_1fr] items-center gap-y-3 @2xl:grid-cols-[1fr_56px_1fr]"
                  >
                    <div className="hidden @2xl:block">
                      {!isRight ? cardNode : counterpartMediaNode}
                    </div>

                    <div className="relative flex justify-center">
                      <span
                        aria-hidden="true"
                        style={{
                          backgroundColor: isReached ? 'var(--zs-safe-accent)' : 'var(--zs-border)',
                        }}
                        className={`pointer-events-none absolute top-1/2 hidden h-[2px] w-4 -translate-y-1/2 transition-colors @2xl:block ${
                          isRight ? 'right-0' : 'left-0'
                        }`}
                      />
                      <button
                        type="button"
                        aria-label={`Select ${item.year}: ${item.title}`}
                        onClick={() => setActiveStep(idx)}
                        style={{
                          backgroundColor: isReached ? 'var(--zs-safe-accent)' : 'var(--zs-bg)',
                          borderColor: isReached ? 'var(--zs-safe-accent)' : 'var(--zs-border)',
                          color: isReached ? 'var(--zs-on-accent)' : 'var(--zs-muted)',
                          boxShadow: isCurrent ? '0 0 0 5px var(--zs-tint)' : undefined,
                        }}
                        className="relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 transition-all duration-300"
                      >
                        <ItemIcon active={isCurrent} className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="pl-2 @2xl:pl-0">
                      <div className="space-y-3 @2xl:hidden">
                        {cardNode}
                        <PlaceholderSlot
                          slotId={`L25-m-${idx}`}
                          label={item.imgLabel}
                          customImage={customImages[`L25-m-${idx}`]}
                          onImageChange={onImageChange}
                          className="!min-h-[120px]"
                        />
                      </div>
                      <div className="hidden @2xl:block">
                        {isRight ? cardNode : counterpartMediaNode}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </StageContainer>
    </StageSection>
  );
};

/* L29: Products (V0 4-Col Grid | V1 2-Col Showcase | V2 List Catalog) */
const PRODUCTS = Array.from({ length: 8 }, (_, i) => ({
  id: i + 1,
  name: `Studio Item ${i + 1}`,
  cat: i % 2 === 0 ? ('a' as const) : ('b' as const),
  price: 17 + i * 7,
}));

export const LayoutL29Products: React.FC<LayoutStageProps> = ({
  variant = 0,
  customImages,
  onImageChange,
  onToast,
}) => {
  const [filter, setFilter] = useState<'all' | 'a' | 'b'>('all');
  const [liked, setLiked] = useState<Set<number>>(() => new Set());
  const [cartCount, setCartCount] = useState(0);

  const visibleProducts = PRODUCTS.filter((p) => filter === 'all' || p.cat === filter);

  const toggleLike = (id: number) => {
    setLiked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const controlsBar = (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <div className="flex flex-wrap gap-2">
        {(
          [
            ['all', 'All'],
            ['a', 'Category A'],
            ['b', 'Category B'],
          ] as const
        ).map(([key, label]) => {
          const active = filter === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              style={{
                backgroundColor: active ? 'var(--zs-safe-accent)' : 'var(--zs-bg)',
                color: active ? 'var(--zs-on-accent)' : 'var(--zs-fg)',
                borderColor: active ? 'var(--zs-safe-accent)' : 'var(--zs-border)',
              }}
              className="min-h-[36px] rounded-full border px-4 text-xs font-semibold transition-colors"
            >
              {label}
            </button>
          );
        })}
      </div>

      <div
        style={{
          backgroundColor: 'var(--zs-bg)',
          borderColor: 'var(--zs-border)',
        }}
        className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold"
      >
        <ShoppingBag className="h-3.5 w-3.5" style={{ color: 'var(--zs-accent-text)' }} />
        <span className="tabular-nums">Bag ({cartCount})</span>
      </div>
    </div>
  );

  if (variant === 2) {
    return (
      <StageSection alt title="Shop the new collection">
        <StageContainer>
          {controlsBar}
          <div className="space-y-3">
            {visibleProducts.slice(0, 5).map((product) => {
              const isLiked = liked.has(product.id);
              return (
                <div
                  key={product.id}
                  style={{
                    backgroundColor: 'var(--zs-bg)',
                    borderColor: 'var(--zs-border)',
                    borderRadius: 'var(--zs-radius)',
                  }}
                  className="flex items-center gap-4 border p-3"
                >
                  <PlaceholderSlot
                    slotId={`L29-p-${product.id}`}
                    label={`P${product.id}`}
                    customImage={customImages[`L29-p-${product.id}`]}
                    onImageChange={onImageChange}
                    className="!h-16 !min-h-0 !w-16 shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-sm">{product.name}</h3>
                    <strong className="text-sm font-bold tabular-nums">${product.price}</strong>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      aria-label={isLiked ? `Remove ${product.name} from favorites` : `Favorite ${product.name}`}
                      aria-pressed={isLiked}
                      onClick={() => toggleLike(product.id)}
                      style={{
                        borderColor: isLiked ? 'var(--zs-safe-accent)' : 'var(--zs-border)',
                        color: isLiked ? 'var(--zs-accent-text)' : 'var(--zs-fg)',
                      }}
                      className="grid h-8.5 w-8.5 place-items-center rounded-full border"
                    >
                      <Heart className={`h-4 w-4 ${isLiked ? 'fill-current' : ''}`} />
                    </button>
                    <StageButton
                      size="sm"
                      variant="primary"
                      onClick={() => {
                        setCartCount((c) => c + 1);
                        onToast(`Added ${product.name} to bag`);
                      }}
                    >
                      Add
                    </StageButton>
                  </div>
                </div>
              );
            })}
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  return (
    <StageSection alt title="Shop the new collection">
      <StageContainer>
        {controlsBar}
        <div
          className={
            variant === 1
              ? 'grid grid-cols-1 @xl:grid-cols-2'
              : 'grid grid-cols-1 @sm:grid-cols-2 @xl:grid-cols-3 @3xl:grid-cols-4'
          }
          style={{ gap: 'var(--zs-gap)' }}
        >
          {(variant === 1 ? visibleProducts.slice(0, 4) : visibleProducts).map((product) => {
            const isLiked = liked.has(product.id);
            return (
              <StageCard key={product.id} className="h-full !p-3.5">
                <PlaceholderSlot
                  slotId={`L29-p-${product.id}`}
                  label={`Product ${product.id}`}
                  customImage={customImages[`L29-p-${product.id}`]}
                  onImageChange={onImageChange}
                  className={variant === 1 ? 'mb-3 min-h-[210px]' : 'mb-3 min-h-[152px]'}
                  roundedClass="rounded-[max(6px,calc(var(--zs-radius)-10px))]"
                />
                <div className="mb-2 flex items-center justify-between gap-2">
                  <h3 className="text-sm @2xl:text-base">{product.name}</h3>
                  <span style={{ color: 'var(--zs-muted)' }} className="text-[11px] font-medium">
                    {product.cat === 'a' ? 'Category A' : 'Category B'}
                  </span>
                </div>
                <div className="mt-auto flex items-center justify-between gap-2 pt-1">
                  <strong className="text-sm font-bold tabular-nums">${product.price}</strong>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      aria-label={isLiked ? `Remove ${product.name} from favorites` : `Favorite ${product.name}`}
                      aria-pressed={isLiked}
                      onClick={() => toggleLike(product.id)}
                      style={{
                        borderColor: isLiked ? 'var(--zs-safe-accent)' : 'var(--zs-border)',
                        color: isLiked ? 'var(--zs-accent-text)' : 'var(--zs-fg)',
                      }}
                      className="grid h-8.5 w-8.5 place-items-center rounded-full border transition-transform active:scale-90"
                    >
                      <Heart className={`h-4 w-4 ${isLiked ? 'fill-current' : ''}`} />
                    </button>
                    <StageButton
                      size="sm"
                      variant="primary"
                      onClick={() => {
                        setCartCount((c) => c + 1);
                        onToast(`Added ${product.name} to bag`);
                      }}
                      className="!min-h-[34px] !px-3"
                    >
                      Add
                    </StageButton>
                  </div>
                </div>
              </StageCard>
            );
          })}
        </div>
      </StageContainer>
    </StageSection>
  );
};

/* L30: Contact Form (V0 Split Form | V1 Centered Card | V2 2-Col Fields) */
export const LayoutL30ContactForm: React.FC<LayoutStageProps> = ({ variant = 0, onToast }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [callDate, setCallDate] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: typeof errors = {};
    if (!name.trim()) nextErrors.name = 'Please enter your name';
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) nextErrors.email = 'Enter a valid email address';
    if (message.trim().length < 10) nextErrors.message = 'Message needs at least 10 characters';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      onToast('Message sent ✓');
      setName('');
      setEmail('');
      setCallDate('');
      setMessage('');
    }
  };

  const inputStyle: React.CSSProperties = {
    borderColor: 'var(--zs-border)',
    backgroundColor: 'var(--zs-bg)',
    color: 'var(--zs-fg)',
    borderRadius: 'var(--zs-control-r)',
  };

  const formNode = (
    <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
      <div className={variant === 2 ? 'grid gap-3.5 @sm:grid-cols-2' : 'space-y-3.5'}>
        <div>
          <label className="mb-1 block text-xs font-semibold">
            Name
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={inputStyle}
              className="mt-1.5 w-full border px-3.5 py-2.5 text-sm font-normal focus:outline-2 focus:outline-[var(--zs-safe-accent)]"
            />
          </label>
          {errors.name && (
            <p
              role="alert"
              style={{ color: 'var(--zs-accent-text)' }}
              className="!m-0 flex items-center gap-1 text-xs font-medium"
            >
              <AlertCircle className="h-3.5 w-3.5" />
              <span>{errors.name}</span>
            </p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold">
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={inputStyle}
              className="mt-1.5 w-full border px-3.5 py-2.5 text-sm font-normal focus:outline-2 focus:outline-[var(--zs-safe-accent)]"
            />
          </label>
          {errors.email && (
            <p
              role="alert"
              style={{ color: 'var(--zs-accent-text)' }}
              className="!m-0 flex items-center gap-1 text-xs font-medium"
            >
              <AlertCircle className="h-3.5 w-3.5" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>
      </div>

      <div>
        <span className="mb-1.5 block text-xs font-semibold">Preferred call date</span>
        <AppleDatePicker value={callDate} onChange={setCallDate} />
      </div>

      <div>
        <label className="mb-1 block text-xs font-semibold">
          Message
          <textarea
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            style={inputStyle}
            className="mt-1.5 w-full border px-3.5 py-2.5 text-sm font-normal focus:outline-2 focus:outline-[var(--zs-safe-accent)]"
          />
        </label>
        {errors.message && (
          <p
            role="alert"
            style={{ color: 'var(--zs-accent-text)' }}
            className="!m-0 flex items-center gap-1 text-xs font-medium"
          >
            <AlertCircle className="h-3.5 w-3.5" />
            <span>{errors.message}</span>
          </p>
        )}
      </div>

      <StageButton type="submit" variant="primary" className="w-full @sm:w-auto">
        Send message
      </StageButton>
    </form>
  );

  if (variant === 1 || variant === 2) {
    return (
      <StageSection
        title="Let’s talk"
        subtitle="Reach our design systems team directly. Tell us what you are building and pick a preferred call window."
        centered
      >
        <StageContainer>
          <div
            style={{
              backgroundColor: 'var(--zs-soft)',
              borderColor: 'var(--zs-border)',
              borderRadius: 'var(--zs-radius)',
              padding: 'var(--zs-pad)',
            }}
            className="mx-auto max-w-2xl border text-left"
          >
            {formNode}
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  return (
    <StageSection title="Let’s talk">
      <StageContainer>
        <div
          className="grid items-start @2xl:grid-cols-2"
          style={{ gap: 'clamp(24px, 4cqw, 56px)' }}
        >
          <div>
            <p className="mb-5">
              Reach our design systems team directly. Tell us what you are building and pick a
              preferred call window.
            </p>
            <ul className="space-y-2.5 text-sm">
              {['hello@brand.com', '+1 (415) 555-0192', 'One Market St, San Francisco'].map(
                (info) => (
                  <li key={info} className="flex items-center gap-2.5">
                    <Check
                      style={{ color: 'var(--zs-accent-text)' }}
                      className="h-4 w-4 shrink-0"
                    />
                    <span style={{ color: 'var(--zs-muted)' }}>{info}</span>
                  </li>
                )
              )}
            </ul>
          </div>
          {formNode}
        </div>
      </StageContainer>
    </StageSection>
  );
};

/* L31: Map + Location Info (V0 Map + Details | V1 Overlay Card | V2 Multi-Studio) */
export const LayoutL31MapLocation: React.FC<LayoutStageProps> = ({
  variant = 0,
  customImages,
  onImageChange,
  onToast,
}) => {
  if (variant === 1) {
    return (
      <StageSection alt title="Come say hello">
        <StageContainer>
          <div className="relative overflow-hidden" style={{ borderRadius: 'var(--zs-radius)' }}>
            <PlaceholderSlot
              slotId="L31-map"
              label="Map 1160×360"
              customImage={customImages['L31-map']}
              onImageChange={onImageChange}
              className="min-h-[300px] !rounded-none @2xl:min-h-[360px]"
            />
            <div
              style={{
                backgroundColor: 'var(--zs-bg)',
                borderColor: 'var(--zs-border)',
                borderRadius: 'var(--zs-radius)',
              }}
              className="mt-3 border p-5 shadow-lg @2xl:absolute @2xl:bottom-5 @2xl:left-5 @2xl:mt-0 @2xl:max-w-sm"
            >
              <h3 className="mb-1">Head office · San Francisco</h3>
              <p className="mb-3 text-xs">One Market Street, Suite 400 · Mon–Fri 9:00–18:00 PT</p>
              <StageButton size="sm" onClick={() => onToast('Opening directions')}>
                Get directions
              </StageButton>
            </div>
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  if (variant === 2) {
    return (
      <StageSection alt title="Our studios">
        <StageContainer>
          <div className="grid @2xl:grid-cols-3" style={{ gap: 'var(--zs-gap)' }}>
            {[
              { city: 'San Francisco', addr: 'One Market St, Suite 400', hrs: '9:00–18:00 PT' },
              { city: 'London', addr: '18 Finsbury Square, EC2A', hrs: '9:00–18:00 GMT' },
              { city: 'Tokyo', addr: 'Roppongi Hills 16F', hrs: '9:30–18:30 JST' },
            ].map((loc, idx) => (
              <StageCard key={loc.city} style={{ '--k': idx } as React.CSSProperties}>
                <MapPin style={{ color: 'var(--zs-accent-text)' }} className="mb-3 h-5 w-5" />
                <h3 className="mb-1">{loc.city}</h3>
                <p className="mb-2 text-sm">{loc.addr}</p>
                <span style={{ color: 'var(--zs-muted)' }} className="mt-auto text-xs font-medium">
                  {loc.hrs}
                </span>
              </StageCard>
            ))}
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  return (
    <StageSection alt title="Come say hello">
      <StageContainer>
        <div className="grid items-center @2xl:grid-cols-2" style={{ gap: 'var(--zs-gap)' }}>
          <PlaceholderSlot
            slotId="L31-map"
            label="Map 560×320"
            customImage={customImages['L31-map']}
            onImageChange={onImageChange}
            className="min-h-[250px] @2xl:min-h-[320px]"
          />
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <MapPin style={{ color: 'var(--zs-accent-text)' }} className="mt-1 h-5 w-5 shrink-0" />
              <div>
                <h3 className="mb-1">Head office</h3>
                <p className="text-sm">
                  One Market Street, Suite 400
                  <br />
                  San Francisco, CA 94105
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock style={{ color: 'var(--zs-accent-text)' }} className="mt-1 h-5 w-5 shrink-0" />
              <div>
                <h3 className="mb-1">Hours</h3>
                <p className="text-sm">Mon–Fri · 9:00–18:00 PT</p>
              </div>
            </div>
            <StageButton onClick={() => onToast('Opening directions')}>Get directions</StageButton>
          </div>
        </div>
      </StageContainer>
    </StageSection>
  );
};

/* L32: App Download (V0 Split Left | V1 Centered Frame | V2 High-Contrast Card) */
export const LayoutL32AppDownload: React.FC<LayoutStageProps> = ({
  variant = 0,
  customImages,
  onImageChange,
  onToast,
}) => {
  const buttons = (
    <div className="flex flex-wrap gap-3">
      <StageButton variant="primary" onClick={() => onToast('Opening App Store')}>
        <LogoApple className="h-4 w-4" />
        <span>App Store</span>
      </StageButton>
      <StageButton onClick={() => onToast('Opening Google Play')}>
        <LogoGooglePlay className="h-4 w-4" />
        <span>Google Play</span>
      </StageButton>
    </div>
  );

  if (variant === 1) {
    return (
      <StageSection
        title="Take it everywhere"
        subtitle="Review layout specs, adjust design tokens, and inspect mobile proportions straight from your pocket."
        centered
      >
        <StageContainer>
          <div className="mb-7 flex justify-center">{buttons}</div>
          <PlaceholderSlot
            slotId="L32-phone"
            label="Mobile showcase"
            customImage={customImages['L32-phone']}
            onImageChange={onImageChange}
            className="mx-auto min-h-[260px] max-w-2xl"
          />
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
              padding: 'clamp(24px, 4cqw, 48px)',
            }}
            className="grid items-center gap-6 border @2xl:grid-cols-2"
          >
            <div>
              <h2 className="mb-3">Take it everywhere</h2>
              <p className="mb-6">
                Review layout specs, adjust design tokens, and inspect mobile proportions straight
                from your pocket.
              </p>
              {buttons}
            </div>
            <PlaceholderSlot
              slotId="L32-phone"
              label="Phone mockup"
              customImage={customImages['L32-phone']}
              onImageChange={onImageChange}
              className="min-h-[240px]"
            />
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  return (
    <StageSection title="Take it everywhere">
      <StageContainer>
        <div
          className="grid items-center @2xl:grid-cols-2"
          style={{ gap: 'clamp(24px, 4cqw, 56px)' }}
        >
          <div>
            <p className="mb-6">
              Review layout specs, adjust design tokens, and inspect mobile proportions straight from
              your pocket.
            </p>
            {buttons}
          </div>
          <PlaceholderSlot
            slotId="L32-phone"
            label="Phone mockup"
            customImage={customImages['L32-phone']}
            onImageChange={onImageChange}
            className="min-h-[260px]"
          />
        </div>
      </StageContainer>
    </StageSection>
  );
};

/* L35: Event List (V0 Divided List | V1 3-Col Cards | V2 Featured + List) */
export const LayoutL35Events: React.FC<LayoutStageProps> = ({ variant = 0, onToast }) => {
  if (variant === 1) {
    return (
      <StageSection alt title="Save the date">
        <StageContainer>
          <div className="grid items-stretch @2xl:grid-cols-3" style={{ gap: 'var(--zs-gap)' }}>
            {[1, 2, 3].map((i) => (
              <StageCard key={i} className="h-full" style={{ '--k': i - 1 } as React.CSSProperties}>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span
                    style={{ fontFamily: 'var(--zs-fd)', color: 'var(--zs-accent-text)' }}
                    className="text-2xl font-extrabold tabular-nums"
                  >
                    DEC 1{i}
                  </span>
                  <span
                    style={{ backgroundColor: 'var(--zs-tint)', color: 'var(--zs-tint-ink)' }}
                    className="grid h-8 w-8 place-items-center rounded-lg"
                  >
                    <Clock className="h-4 w-4" />
                  </span>
                </div>
                <h3 className="mb-1">Design Systems Live Session {i}</h3>
                <p className="mb-5 text-sm">10:00 AM · San Francisco & Online</p>
                <StageButton
                  size="sm"
                  className="mt-auto"
                  onClick={() => onToast(`Registered for Event ${i}`)}
                >
                  Register
                </StageButton>
              </StageCard>
            ))}
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  if (variant === 2) {
    return (
      <StageSection alt title="Save the date">
        <StageContainer>
          <div className="grid @2xl:grid-cols-[1fr_1.4fr]" style={{ gap: 'var(--zs-gap)' }}>
            <StageCard highlighted>
              <span style={{ color: 'var(--zs-accent-text)' }} className="mb-2 text-xs font-bold uppercase">
                Keynote · DEC 11
              </span>
              <h3 className="mb-2 text-lg">Design Systems Flagship Summit</h3>
              <p className="mb-6 text-sm">
                A deep dive into dark surface calibration, fluid grids, and modern React exports.
              </p>
              <StageButton variant="primary" className="mt-auto" onClick={() => onToast('Registered for Keynote')}>
                Reserve seat
              </StageButton>
            </StageCard>
            <div className="divide-y" style={{ borderColor: 'var(--zs-border)' }}>
              {[2, 3].map((i) => (
                <div
                  key={i}
                  style={{ borderColor: 'var(--zs-border)' }}
                  className="flex items-center justify-between gap-4 py-4"
                >
                  <div>
                    <span style={{ color: 'var(--zs-accent-text)' }} className="text-xs font-bold">
                      DEC 1{i}
                    </span>
                    <h3 className="mb-0.5">Live Session {i}</h3>
                    <p className="!m-0 text-xs">10:00 AM · Online</p>
                  </div>
                  <StageButton size="sm" onClick={() => onToast(`Registered for Event ${i}`)}>
                    Register
                  </StageButton>
                </div>
              ))}
            </div>
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  return (
    <StageSection alt title="Save the date">
      <StageContainer>
        <div className="divide-y" style={{ borderColor: 'var(--zs-border)' }}>
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              style={{ borderColor: 'var(--zs-border)' }}
              className="grid grid-cols-[64px_1fr] items-center gap-4 py-4 @xl:grid-cols-[80px_1fr_auto]"
            >
              <div className="text-center">
                <span
                  style={{ fontFamily: 'var(--zs-fd)', color: 'var(--zs-accent-text)' }}
                  className="block text-2xl leading-none font-extrabold tabular-nums"
                >
                  1{i}
                </span>
                <span style={{ color: 'var(--zs-muted)' }} className="text-[11px] font-semibold">
                  DEC
                </span>
              </div>
              <div>
                <h3 className="mb-0.5">Design Systems Live Session {i}</h3>
                <p className="!m-0 text-xs @xl:text-sm">10:00 AM · San Francisco & Online</p>
              </div>
              <StageButton
                size="sm"
                className="col-span-2 justify-self-start @xl:col-span-1 @xl:justify-self-end"
                onClick={() => onToast(`Registered for Event ${i}`)}
              >
                Register
              </StageButton>
            </div>
          ))}
        </div>
      </StageContainer>
    </StageSection>
  );
};

/* L36: Downloads (V0 Split List | V1 3-Col Cards | V2 Compact Rows) */
const DOCS = [
  { title: 'Typography Scale & Rhythm Guide', meta: 'PDF · 2.4 MB' },
  { title: 'WCAG Contrast Token Worksheet', meta: 'PDF · 1.8 MB' },
  { title: 'Homepage Conversion Checklist', meta: 'PDF · 3.1 MB' },
];

export const LayoutL36Downloads: React.FC<LayoutStageProps> = ({ variant = 0, onToast }) => {
  if (variant === 1) {
    return (
      <StageSection title="Free tools and guides">
        <StageContainer>
          <div className="grid items-stretch @2xl:grid-cols-3" style={{ gap: 'var(--zs-gap)' }}>
            {DOCS.map((doc, idx) => (
              <StageCard key={doc.title} className="h-full" style={{ '--k': idx } as React.CSSProperties}>
                <div
                  style={{ backgroundColor: 'var(--zs-tint)', color: 'var(--zs-tint-ink)' }}
                  className="mb-3 grid h-9 w-9 place-items-center rounded-lg"
                >
                  <Download className="h-4 w-4" />
                </div>
                <h3 className="mb-1.5">{doc.title}</h3>
                <p className="mb-5 text-xs">{doc.meta}</p>
                <StageButton
                  size="sm"
                  className="mt-auto"
                  onClick={() => onToast(`Downloading ${doc.title}`)}
                >
                  Download
                </StageButton>
              </StageCard>
            ))}
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  if (variant === 2) {
    return (
      <StageSection title="Free tools and guides">
        <StageContainer>
          <div
            style={{ borderColor: 'var(--zs-border)', borderRadius: 'var(--zs-radius)' }}
            className="divide-y border px-5"
          >
            {DOCS.map((doc) => (
              <div
                key={doc.title}
                style={{ borderColor: 'var(--zs-border)' }}
                className="flex items-center justify-between gap-4 py-4"
              >
                <div>
                  <strong className="block text-sm font-semibold">{doc.title}</strong>
                  <span style={{ color: 'var(--zs-muted)' }} className="text-xs">
                    {doc.meta}
                  </span>
                </div>
                <StageButton size="sm" onClick={() => onToast(`Downloading ${doc.title}`)}>
                  Download
                </StageButton>
              </div>
            ))}
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  return (
    <StageSection>
      <StageContainer>
        <div
          className="grid items-start @2xl:grid-cols-[320px_1fr]"
          style={{ gap: 'clamp(24px, 4cqw, 56px)' }}
        >
          <div>
            <h2 className="mb-3">Free tools and guides</h2>
            <p className="text-[15px] leading-relaxed">
              Practical checklists and calibration worksheets ready for your design and engineering
              reviews.
            </p>
          </div>

          <div className="space-y-3">
            {DOCS.map((doc) => (
              <div
                key={doc.title}
                style={{
                  borderColor: 'var(--zs-border)',
                  borderRadius: 'var(--zs-radius)',
                  backgroundColor: 'var(--zs-bg)',
                }}
                className="flex items-center justify-between gap-4 border px-5 py-4 shadow-[0_1px_4px_rgba(0,0,0,0.025)] transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_22px_rgba(0,0,0,0.05)]"
              >
                <div>
                  <strong className="block text-sm font-semibold">{doc.title}</strong>
                  <span style={{ color: 'var(--zs-muted)' }} className="text-xs">
                    {doc.meta}
                  </span>
                </div>
                <StageButton size="sm" onClick={() => onToast(`Downloading ${doc.title}`)}>
                  Download
                </StageButton>
              </div>
            ))}
          </div>
        </div>
      </StageContainer>
    </StageSection>
  );
};

/* L38: CTA Banner + Newsletter (V0 Contrast Banner | V1 Tinted Split | V2 Minimal Center) */
export const LayoutL38NewsletterCta: React.FC<LayoutStageProps> = ({ variant = 0, onToast }) => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    onToast('Subscribed 🎉');
    setEmail('');
  };

  if (variant === 1) {
    return (
      <StageSection>
        <StageContainer>
          <div
            style={{
              backgroundColor: 'var(--zs-tint)',
              borderColor: 'var(--zs-border)',
              borderRadius: 'var(--zs-radius)',
              padding: 'clamp(24px, 4cqw, 44px)',
            }}
            className="grid items-center gap-6 border @2xl:grid-cols-[1.2fr_1fr]"
          >
            <div>
              <h2 className="mb-2">Ready when you are</h2>
              <p className="!m-0 text-sm">
                Get new component releases, layout notes, and contrast tools straight in your inbox.
              </p>
            </div>
            <form onSubmit={handleSubmit} className="flex flex-col gap-2.5 @sm:flex-row">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                aria-label="Email address"
                style={{
                  backgroundColor: 'var(--zs-bg)',
                  borderColor: 'var(--zs-border)',
                  color: 'var(--zs-fg)',
                }}
                className="h-11 min-w-0 flex-1 rounded-full border px-4 text-sm focus:outline-2 focus:outline-[var(--zs-safe-accent)]"
              />
              <StageButton type="submit" variant="primary" className="!rounded-full">
                Subscribe
              </StageButton>
            </form>
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  if (variant === 2) {
    return (
      <StageSection alt centered title="Ready when you are" subtitle="Get new component releases, layout notes, and contrast tools straight in your inbox.">
        <StageContainer>
          <form
            onSubmit={handleSubmit}
            className="mx-auto flex max-w-[440px] flex-col gap-2.5 @xl:flex-row"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              aria-label="Email address"
              style={{
                backgroundColor: 'var(--zs-bg)',
                borderColor: 'var(--zs-border)',
                color: 'var(--zs-fg)',
              }}
              className="h-11 min-w-0 flex-1 rounded-full border px-4 text-sm focus:outline-2 focus:outline-[var(--zs-safe-accent)]"
            />
            <StageButton type="submit" variant="primary" className="!rounded-full">
              Subscribe
            </StageButton>
          </form>
        </StageContainer>
      </StageSection>
    );
  }

  return (
    <StageSection>
      <StageContainer>
        <div
          style={{
            borderRadius: 'var(--zs-radius)',
            borderColor: 'var(--zs-border)',
          }}
          className="relative overflow-hidden border bg-[#141416] px-6 py-12 text-center text-white @2xl:px-10"
        >
          <h2 className="mb-2 !text-white">Ready when you are</h2>
          <p className="mx-auto mb-6 max-w-md !text-white/75">
            Get new component releases, layout notes, and contrast tools straight in your inbox.
          </p>
          <form
            onSubmit={handleSubmit}
            className="mx-auto flex max-w-[440px] flex-col gap-2.5 @xl:flex-row"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              aria-label="Email address"
              className="h-11 min-w-0 flex-1 rounded-full border-0 bg-white px-4 text-sm text-[#111111] placeholder:text-[#6e6e73] focus:ring-2 focus:ring-[#fc8019] focus:outline-none"
            />
            <button
              type="submit"
              style={{
                backgroundColor: 'var(--zs-safe-accent)',
                color: 'var(--zs-on-accent)',
              }}
              className="h-11 shrink-0 rounded-full px-6 text-sm font-semibold transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              Subscribe
            </button>
          </form>
        </div>
      </StageContainer>
    </StageSection>
  );
};

/* L39: UI Components Showcase (V0 Full Showcase | V1 Action Toolbar | V2 Alert Stack) */
export const LayoutL39Components: React.FC<LayoutStageProps> = ({
  variant = 0,
  onOpenModal,
  onToast,
  onShowCookie,
}) => {
  const [showInfo, setShowInfo] = useState(true);
  const [showSuccess, setShowSuccess] = useState(true);
  const [tipOpen, setTipOpen] = useState(false);

  const actionRow = (
    <div className="flex flex-wrap items-center gap-2.5">
      <StageButton variant="primary" size="sm" onClick={() => onOpenModal('login')}>
        Open modal
      </StageButton>
      <StageButton size="sm" onClick={() => onToast('This is a toast')}>
        Show toast
      </StageButton>

      <div className="relative inline-block">
        <StageButton
          size="sm"
          onMouseEnter={() => setTipOpen(true)}
          onMouseLeave={() => setTipOpen(false)}
          onFocus={() => setTipOpen(true)}
          onBlur={() => setTipOpen(false)}
        >
          Hover or focus me
        </StageButton>
        {tipOpen && (
          <div
            role="tooltip"
            className="absolute bottom-full left-1/2 z-20 mb-2 -translate-x-1/2 rounded-lg bg-[#1d1d1f] px-3 py-1.5 text-xs font-medium whitespace-nowrap text-white shadow-lg"
          >
            Press ⌘K anywhere to search
          </div>
        )}
      </div>

      <StageButton size="sm" onClick={onShowCookie}>
        Cookie banner
      </StageButton>

      <span
        style={{
          backgroundColor: 'var(--zs-tint)',
          color: 'var(--zs-tint-ink)',
        }}
        className="rounded-full px-2.5 py-1 text-xs font-semibold"
      >
        Badge
      </span>
      <span className="rounded-full bg-[#e6f7ec] px-2.5 py-1 text-xs font-semibold text-[#14532d]">
        Success
      </span>
      <span className="rounded-full bg-[#fdeaea] px-2.5 py-1 text-xs font-semibold text-[#9b1425]">
        Error
      </span>
    </div>
  );

  const alertsBlock = (
    <div className="space-y-2.5">
      {showInfo && (
        <div
          role="status"
          style={{ borderRadius: 'var(--zs-control-r)' }}
          className="flex items-center justify-between gap-3 bg-[#e8f1ff] px-4 py-3 text-sm font-medium text-[#153e75]"
        >
          <span className="flex items-center gap-2.5">
            <Info className="h-4 w-4 shrink-0" />
            <span>Your changes sync across every device.</span>
          </span>
          <button
            type="button"
            aria-label="Dismiss info alert"
            onClick={() => setShowInfo(false)}
            className="grid h-7 w-7 place-items-center rounded-full hover:bg-black/5"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {showSuccess && (
        <div
          role="status"
          style={{ borderRadius: 'var(--zs-control-r)' }}
          className="flex items-center justify-between gap-3 bg-[#e6f7ec] px-4 py-3 text-sm font-medium text-[#14532d]"
        >
          <span className="flex items-center gap-2.5">
            <CircleCheck className="h-4 w-4 shrink-0" />
            <span>Saved. You’re all set.</span>
          </span>
          <button
            type="button"
            aria-label="Dismiss success alert"
            onClick={() => setShowSuccess(false)}
            className="grid h-7 w-7 place-items-center rounded-full hover:bg-black/5"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {(!showInfo || !showSuccess) && (
        <button
          type="button"
          onClick={() => {
            setShowInfo(true);
            setShowSuccess(true);
          }}
          style={{ color: 'var(--zs-accent-text)' }}
          className="text-xs font-semibold underline underline-offset-2"
        >
          Restore dismissed alerts
        </button>
      )}
    </div>
  );

  if (variant === 1) {
    return (
      <StageSection alt title="UI components">
        <StageContainer>
          <div
            style={{
              backgroundColor: 'var(--zs-bg)',
              borderColor: 'var(--zs-border)',
              borderRadius: 'var(--zs-radius)',
              padding: 'var(--zs-pad)',
            }}
            className="border"
          >
            {actionRow}
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  if (variant === 2) {
    return (
      <StageSection alt title="Status notifications">
        <StageContainer>{alertsBlock}</StageContainer>
      </StageSection>
    );
  }

  return (
    <StageSection alt title="UI components">
      <StageContainer>
        <div className="mb-5">{actionRow}</div>
        {alertsBlock}
      </StageContainer>
    </StageSection>
  );
};
