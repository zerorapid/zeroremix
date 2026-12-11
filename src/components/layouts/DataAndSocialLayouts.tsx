import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Minus } from '../icons/AnimatedIcons';
import { PlaceholderSlot } from '../studio/PlaceholderSlot';
import {
  StageCard,
  StageContainer,
  StageSection,
  type LayoutStageProps,
} from './LayoutShared';

/* L12: Stat Counters (V0 Open Metrics | V1 Divided Strip | V2 Elevated Tiles) */
const STATS = [
  { target: 10000, suffix: '+', label: 'Active teams' },
  { target: 99, suffix: '%', label: 'Satisfaction score' },
  { target: 24, suffix: '/7', label: 'Global support' },
  { target: 50, suffix: '+', label: 'Countries served' },
];

export const LayoutL12StatCounters: React.FC<LayoutStageProps> = ({
  variant = 0,
  motionEnabled,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [counts, setCounts] = useState<number[]>(STATS.map(() => 0));
  const [triggered, setTriggered] = useState(false);

  useEffect(() => {
    if (!motionEnabled || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCounts(STATS.map((s) => s.target));
      setTriggered(true);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setTriggered(true);
          obs.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [motionEnabled]);

  useEffect(() => {
    if (!triggered) return;
    let frame = 0;
    const totalFrames = 36;
    const timer = window.setInterval(() => {
      frame++;
      const progress = Math.min(1, frame / totalFrames);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCounts(STATS.map((s) => Math.round(s.target * eased)));
      if (frame >= totalFrames) window.clearInterval(timer);
    }, 22);
    return () => window.clearInterval(timer);
  }, [triggered]);

  if (variant === 1) {
    return (
      <StageSection alt>
        <StageContainer>
          <div
            ref={ref}
            style={{
              backgroundColor: 'var(--zs-border)',
              borderColor: 'var(--zs-border)',
              borderRadius: 'var(--zs-radius)',
            }}
            className="grid grid-cols-2 gap-px overflow-hidden border @3xl:grid-cols-4"
          >
            {STATS.map((stat, idx) => (
              <div
                key={stat.label}
                style={{ backgroundColor: 'var(--zs-bg)' }}
                className="px-6 py-7 text-center"
              >
                <h3
                  style={{ fontFamily: 'var(--zs-fd)', color: 'var(--zs-accent-text)' }}
                  className="mb-1 text-3xl font-extrabold tabular-nums @2xl:text-[2.4rem]"
                >
                  {counts[idx].toLocaleString()}
                  {stat.suffix}
                </h3>
                <p className="!m-0 text-xs font-medium">{stat.label}</p>
              </div>
            ))}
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
            ref={ref}
            className="grid grid-cols-2 @3xl:grid-cols-4"
            style={{ gap: 'var(--zs-gap)' }}
          >
            {STATS.map((stat, idx) => (
              <StageCard key={stat.label} style={{ '--k': idx } as React.CSSProperties}>
                <h3
                  style={{ fontFamily: 'var(--zs-fd)', color: 'var(--zs-accent-text)' }}
                  className="mb-1 text-3xl font-extrabold tabular-nums @2xl:text-[2.4rem]"
                >
                  {counts[idx].toLocaleString()}
                  {stat.suffix}
                </h3>
                <p className="!m-0 text-sm">{stat.label}</p>
              </StageCard>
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
          ref={ref}
          className="grid grid-cols-2 @3xl:grid-cols-4"
          style={{ gap: 'var(--zs-gap)' }}
        >
          {STATS.map((stat, idx) => (
            <div
              key={stat.label}
              style={{ '--k': idx } as React.CSSProperties}
              className="zs-stagger-item text-center"
            >
              <h3
                style={{ fontFamily: 'var(--zs-fd)', color: 'var(--zs-accent-text)' }}
                className="mb-1 text-3xl font-extrabold tabular-nums @2xl:text-[2.6rem]"
              >
                {counts[idx].toLocaleString()}
                {stat.suffix}
              </h3>
              <p className="text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </StageContainer>
    </StageSection>
  );
};

/* L14: Testimonial Slider (V0 Centered Quote | V1 Framed Card | V2 Split Portrait) */
const SLIDES = [
  {
    quote:
      'Switching our homepage system cut launch time from three weeks to two afternoons, with measurably higher conversion.',
    author: 'Elena Rostova',
    role: 'Head of Design, LinearCraft',
  },
  {
    quote:
      'Every component enforces proper contrast and spacing right out of the box—our engineers ship without guesswork.',
    author: 'Marcus Vance',
    role: 'VP Engineering, Northstar',
  },
  {
    quote:
      'The interactive preview and instant token calibration gave our marketing and product teams one shared language.',
    author: 'Sora Takahashi',
    role: 'Product Director, Kanso',
  },
];

export const LayoutL14TestimonialSlider: React.FC<LayoutStageProps> = ({
  variant = 0,
  customImages,
  onImageChange,
  motionEnabled,
}) => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef(0);

  const step = (delta: number) => {
    setIndex((prev) => (prev + delta + SLIDES.length) % SLIDES.length);
  };

  useEffect(() => {
    if (paused || !motionEnabled) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) step(1);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [paused, motionEnabled]);

  const controls = (
    <div className="mt-6 flex items-center justify-center gap-4">
      <button
        type="button"
        aria-label="Previous testimonial"
        onClick={() => step(-1)}
        style={{
          borderColor: 'var(--zs-border)',
          backgroundColor: 'var(--zs-bg)',
          color: 'var(--zs-fg)',
        }}
        className="grid h-10 w-10 place-items-center rounded-full border shadow-2xs transition-colors hover:bg-[var(--zs-soft)]"
      >
        <ArrowLeft className="h-4 w-4" />
      </button>

      <div className="flex items-center gap-2">
        {SLIDES.map((s, idx) => (
          <button
            key={s.author}
            type="button"
            aria-label={`Show testimonial ${idx + 1}`}
            onClick={() => setIndex(idx)}
            style={{
              backgroundColor: idx === index ? 'var(--zs-safe-accent)' : 'var(--zs-border)',
            }}
            className={`h-2 rounded-full transition-all duration-300 ${
              idx === index ? 'w-6' : 'w-2'
            }`}
          />
        ))}
      </div>

      <button
        type="button"
        aria-label="Next testimonial"
        onClick={() => step(1)}
        style={{
          borderColor: 'var(--zs-border)',
          backgroundColor: 'var(--zs-bg)',
          color: 'var(--zs-fg)',
        }}
        className="grid h-10 w-10 place-items-center rounded-full border shadow-2xs transition-colors hover:bg-[var(--zs-soft)]"
      >
        <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  );

  if (variant === 1) {
    const activeSlide = SLIDES[index];
    return (
      <StageSection alt title="Don’t take our word for it" centered>
        <StageContainer>
          <div
            style={{
              backgroundColor: 'var(--zs-bg)',
              borderColor: 'var(--zs-border)',
              borderRadius: 'var(--zs-radius)',
              padding: 'clamp(24px, 4cqw, 48px)',
            }}
            className="mx-auto max-w-3xl border text-center"
          >
            <blockquote
              style={{ fontFamily: 'var(--zs-fd)', color: 'var(--zs-fg)' }}
              className="mx-auto mb-6 max-w-2xl text-lg leading-snug font-semibold @2xl:text-2xl"
            >
              “{activeSlide.quote}”
            </blockquote>
            <div className="mx-auto mb-2.5 w-12">
              <PlaceholderSlot
                slotId={`L14-av-${index}`}
                label="Avatar"
                customImage={customImages[`L14-av-${index}`]}
                onImageChange={onImageChange}
                className="!h-12 !min-h-0 !w-12 !rounded-full"
                roundedClass="rounded-full"
              />
            </div>
            <strong className="block text-sm font-semibold">{activeSlide.author}</strong>
            <p className="!mt-0.5 text-xs">{activeSlide.role}</p>
            {controls}
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  if (variant === 2) {
    const activeSlide = SLIDES[index];
    return (
      <StageSection alt>
        <StageContainer>
          <div className="grid items-center gap-8 @2xl:grid-cols-[240px_1fr]">
            <PlaceholderSlot
              slotId={`L14-av-${index}`}
              label="Portrait"
              customImage={customImages[`L14-av-${index}`]}
              onImageChange={onImageChange}
              className="aspect-square !min-h-[200px]"
            />
            <div>
              <blockquote
                style={{ fontFamily: 'var(--zs-fd)', color: 'var(--zs-fg)' }}
                className="mb-5 text-xl leading-snug font-semibold @2xl:text-2xl"
              >
                “{activeSlide.quote}”
              </blockquote>
              <strong className="block text-sm font-semibold">{activeSlide.author}</strong>
              <p className="!mt-0.5 mb-4 text-xs">{activeSlide.role}</p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous testimonial"
                  onClick={() => step(-1)}
                  style={{
                    borderColor: 'var(--zs-border)',
                    backgroundColor: 'var(--zs-bg)',
                    color: 'var(--zs-fg)',
                  }}
                  className="grid h-9 w-9 place-items-center rounded-full border hover:bg-[var(--zs-soft)]"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next testimonial"
                  onClick={() => step(1)}
                  style={{
                    borderColor: 'var(--zs-border)',
                    backgroundColor: 'var(--zs-bg)',
                    color: 'var(--zs-fg)',
                  }}
                  className="grid h-9 w-9 place-items-center rounded-full border hover:bg-[var(--zs-soft)]"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  return (
    <StageSection title="Don’t take our word for it" centered>
      <StageContainer>
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            const delta = e.changedTouches[0].clientX - touchStartX.current;
            if (Math.abs(delta) > 40) step(delta < 0 ? 1 : -1);
          }}
          className="overflow-hidden"
        >
          <div
            style={{ transform: `translateX(-${index * 100}%)` }}
            className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          >
            {SLIDES.map((slide, idx) => (
              <div key={slide.author} className="w-full shrink-0 px-2 text-center">
                <blockquote
                  style={{ fontFamily: 'var(--zs-fd)', color: 'var(--zs-fg)' }}
                  className="mx-auto mb-6 max-w-2xl text-lg leading-snug font-semibold @2xl:text-2xl"
                >
                  “{slide.quote}”
                </blockquote>
                <div className="mx-auto mb-2.5 w-13">
                  <PlaceholderSlot
                    slotId={`L14-av-${idx}`}
                    label="Avatar"
                    customImage={customImages[`L14-av-${idx}`]}
                    onImageChange={onImageChange}
                    className="!h-13 !min-h-0 !w-13 !rounded-full"
                    roundedClass="rounded-full"
                  />
                </div>
                <strong className="block text-sm font-semibold">{slide.author}</strong>
                <p className="!mt-0.5 text-xs">{slide.role}</p>
              </div>
            ))}
          </div>
        </div>
        {controls}
      </StageContainer>
    </StageSection>
  );
};

/* L24: Comparison Table (V0 Full Matrix | V1 Pro Spotlight | V2 Compact Cards) */
const COMPARISON_ROWS = [
  { feature: 'Unlimited projects', starter: true, pro: true, biz: true },
  { feature: 'Team workspaces', starter: false, pro: true, biz: true },
  { feature: 'Advanced analytics', starter: false, pro: true, biz: true },
  { feature: 'Priority support', starter: false, pro: true, biz: true },
  { feature: 'Custom domain', starter: false, pro: false, biz: true },
  { feature: 'Single sign-on (SSO)', starter: false, pro: false, biz: true },
];

export const LayoutL24ComparisonTable: React.FC<LayoutStageProps> = ({ variant = 0 }) => {
  if (variant === 2) {
    const tiers = [
      { name: 'Starter', rows: COMPARISON_ROWS.map((r) => ({ label: r.feature, ok: r.starter })) },
      { name: 'Pro', rows: COMPARISON_ROWS.map((r) => ({ label: r.feature, ok: r.pro })), hot: true },
      { name: 'Business', rows: COMPARISON_ROWS.map((r) => ({ label: r.feature, ok: r.biz })) },
    ];
    return (
      <StageSection title="Compare plans side by side">
        <StageContainer>
          <div className="grid @2xl:grid-cols-3" style={{ gap: 'var(--zs-gap)' }}>
            {tiers.map((tier, idx) => (
              <StageCard
                key={tier.name}
                highlighted={tier.hot}
                style={{ '--k': idx } as React.CSSProperties}
              >
                <h3 className="mb-4">{tier.name}</h3>
                <ul className="space-y-2.5 text-sm">
                  {tier.rows.map((r) => (
                    <li key={r.label} className="flex items-center gap-2.5">
                      {r.ok ? (
                        <Check style={{ color: 'var(--zs-accent-text)' }} className="h-4 w-4 shrink-0" />
                      ) : (
                        <Minus style={{ color: 'var(--zs-muted)' }} className="h-4 w-4 shrink-0 opacity-45" />
                      )}
                      <span style={{ color: r.ok ? 'var(--zs-fg)' : 'var(--zs-muted)' }}>
                        {r.label}
                      </span>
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
    <StageSection title="Compare plans side by side">
      <StageContainer>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[500px] border-collapse text-left text-sm">
            <thead>
              <tr style={{ borderColor: 'var(--zs-border)' }} className="border-b">
                <th style={{ fontFamily: 'var(--zs-fd)' }} className="py-3.5 pr-4 font-semibold">
                  Feature
                </th>
                <th style={{ fontFamily: 'var(--zs-fd)' }} className="px-4 py-3.5 text-center font-semibold">
                  Starter
                </th>
                <th
                  style={{
                    fontFamily: 'var(--zs-fd)',
                    backgroundColor: variant === 1 ? 'var(--zs-tint)' : undefined,
                    color: variant === 1 ? 'var(--zs-tint-ink)' : undefined,
                  }}
                  className="rounded-t-xl px-4 py-3.5 text-center font-semibold"
                >
                  Pro
                </th>
                <th style={{ fontFamily: 'var(--zs-fd)' }} className="px-4 py-3.5 text-center font-semibold">
                  Business
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON_ROWS.map((row) => (
                <tr
                  key={row.feature}
                  style={{ borderColor: 'var(--zs-border)' }}
                  className="border-b transition-colors hover:bg-[var(--zs-soft)]"
                >
                  <td className="py-3.5 pr-4 font-medium">{row.feature}</td>
                  {[row.starter, row.pro, row.biz].map((included, i) => (
                    <td
                      key={i}
                      style={{
                        backgroundColor: variant === 1 && i === 1 ? 'var(--zs-tint)' : undefined,
                      }}
                      className="px-4 py-3.5 text-center"
                    >
                      {included ? (
                        <Check
                          aria-label="Included"
                          style={{ color: 'var(--zs-accent-text)' }}
                          className="mx-auto h-4.5 w-4.5"
                        />
                      ) : (
                        <Minus
                          aria-label="Not included"
                          style={{ color: 'var(--zs-muted)' }}
                          className="mx-auto h-4.5 w-4.5 opacity-50"
                        />
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </StageContainer>
    </StageSection>
  );
};

/* L27: Testimonial Grid (V0 3-Col Cards | V1 2-Col Wide | V2 Minimal Strip) */
const TESTIMONIAL_CARDS = [
  {
    quote: 'Every block feels deliberate. Our product pages finally look cohesive from top to bottom.',
    name: 'Clara Jensen',
    company: 'Atelier Nord',
  },
  {
    quote: 'The accessibility contrast checker caught three legibility bugs before we ever hit production.',
    name: 'Devon Brooks',
    company: 'Veloce Cloud',
  },
  {
    quote: 'Fastest way we have found to align designers and front-end engineers around one token set.',
    name: 'Amir Patel',
    company: 'MetricLabs',
  },
];

export const LayoutL27TestimonialGrid: React.FC<LayoutStageProps> = ({
  variant = 0,
  customImages,
  onImageChange,
}) => {
  if (variant === 1) {
    return (
      <StageSection alt title="Loved by teams worldwide">
        <StageContainer>
          <div className="grid @2xl:grid-cols-2" style={{ gap: 'var(--zs-gap)' }}>
            {TESTIMONIAL_CARDS.slice(0, 2).map((card, i) => (
              <StageCard key={card.name} style={{ '--k': i } as React.CSSProperties}>
                <p style={{ color: 'var(--zs-fg)' }} className="mb-6 text-base leading-relaxed">
                  “{card.quote}”
                </p>
                <div className="mt-auto flex items-center gap-3">
                  <PlaceholderSlot
                    slotId={`L27-av-${i}`}
                    label="Av"
                    customImage={customImages[`L27-av-${i}`]}
                    onImageChange={onImageChange}
                    className="!h-11 !min-h-0 !w-11 !shrink-0 !rounded-full"
                    roundedClass="rounded-full"
                  />
                  <div>
                    <strong className="block text-sm font-semibold">{card.name}</strong>
                    <span style={{ color: 'var(--zs-muted)' }} className="text-xs">
                      {card.company}
                    </span>
                  </div>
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
      <StageSection title="Loved by teams worldwide">
        <StageContainer>
          <div
            style={{ borderColor: 'var(--zs-border)' }}
            className="grid divide-y border-y @2xl:grid-cols-3 @2xl:divide-x @2xl:divide-y-0"
          >
            {TESTIMONIAL_CARDS.map((card, i) => (
              <div
                key={card.name}
                style={{ borderColor: 'var(--zs-border)' }}
                className="flex flex-col justify-between py-6 @2xl:px-6 first:@2xl:pl-0 last:@2xl:pr-0"
              >
                <p style={{ color: 'var(--zs-fg)' }} className="mb-5 text-[15px]">
                  “{card.quote}”
                </p>
                <div className="flex items-center gap-3">
                  <PlaceholderSlot
                    slotId={`L27-av-${i}`}
                    label="Av"
                    customImage={customImages[`L27-av-${i}`]}
                    onImageChange={onImageChange}
                    className="!h-9 !min-h-0 !w-9 !shrink-0 !rounded-full"
                    roundedClass="rounded-full"
                  />
                  <div>
                    <strong className="block text-xs font-semibold">{card.name}</strong>
                    <span style={{ color: 'var(--zs-muted)' }} className="text-xs">
                      {card.company}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  return (
    <StageSection alt title="Loved by teams worldwide">
      <StageContainer>
        <div className="grid @2xl:grid-cols-3" style={{ gap: 'var(--zs-gap)' }}>
          {TESTIMONIAL_CARDS.map((card, i) => (
            <StageCard key={card.name} style={{ '--k': i } as React.CSSProperties}>
              <p style={{ color: 'var(--zs-fg)' }} className="mb-5 text-[15px]">
                “{card.quote}”
              </p>
              <div className="mt-auto flex items-center gap-3">
                <PlaceholderSlot
                  slotId={`L27-av-${i}`}
                  label="Av"
                  customImage={customImages[`L27-av-${i}`]}
                  onImageChange={onImageChange}
                  className="!h-11 !min-h-0 !w-11 !shrink-0 !rounded-full"
                  roundedClass="rounded-full"
                />
                <div>
                  <strong className="block text-sm font-semibold">{card.name}</strong>
                  <span style={{ color: 'var(--zs-muted)' }} className="text-xs">
                    {card.company}
                  </span>
                </div>
              </div>
            </StageCard>
          ))}
        </div>
      </StageContainer>
    </StageSection>
  );
};

/* L33: Skill / Progress Bars (V0 Split Bars | V1 Centered Stack | V2 3-Col Tiles) */
const SKILLS = [
  { label: 'Design system coverage', pct: 90 },
  { label: 'Accessibility compliance', pct: 75 },
  { label: 'Automated test readiness', pct: 60 },
];

export const LayoutL33SkillBars: React.FC<LayoutStageProps> = ({
  variant = 0,
  motionEnabled,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!motionEnabled || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [motionEnabled]);

  const barsPanel = (
    <div
      ref={ref}
      style={{
        backgroundColor: 'var(--zs-bg)',
        borderColor: 'var(--zs-border)',
        borderRadius: 'var(--zs-radius)',
        padding: 'var(--zs-pad)',
      }}
      className="space-y-5 border shadow-[0_1px_4px_rgba(0,0,0,0.025)]"
    >
      {SKILLS.map((skill) => (
        <div key={skill.label}>
          <div className="mb-1.5 flex items-center justify-between text-sm font-semibold">
            <span>{skill.label}</span>
            <span className="tabular-nums" style={{ color: 'var(--zs-accent-text)' }}>
              {skill.pct}%
            </span>
          </div>
          <div style={{ backgroundColor: 'var(--zs-soft)' }} className="h-2.5 overflow-hidden rounded-full">
            <div
              style={{
                width: visible ? `${skill.pct}%` : '0%',
                backgroundColor: 'var(--zs-safe-accent)',
              }}
              className="h-full rounded-full transition-[width] duration-1000 ease-[cubic-bezier(0.32,0.72,0,1)]"
            />
          </div>
        </div>
      ))}
    </div>
  );

  if (variant === 1) {
    return (
      <StageSection
        alt
        centered
        title="Where we shine"
        subtitle="Measured quality benchmarks across component coverage, WCAG calibration, and automated checks."
      >
        <StageContainer>
          <div className="mx-auto max-w-2xl">{barsPanel}</div>
        </StageContainer>
      </StageSection>
    );
  }

  if (variant === 2) {
    return (
      <StageSection alt title="Where we shine">
        <StageContainer>
          <div ref={ref} className="grid @2xl:grid-cols-3" style={{ gap: 'var(--zs-gap)' }}>
            {SKILLS.map((skill, idx) => (
              <StageCard key={skill.label} style={{ '--k': idx } as React.CSSProperties}>
                <strong
                  style={{ fontFamily: 'var(--zs-fd)', color: 'var(--zs-accent-text)' }}
                  className="mb-2 text-3xl font-extrabold tabular-nums"
                >
                  {skill.pct}%
                </strong>
                <h3 className="mb-3">{skill.label}</h3>
                <div style={{ backgroundColor: 'var(--zs-soft)' }} className="mt-auto h-2 overflow-hidden rounded-full">
                  <div
                    style={{
                      width: visible ? `${skill.pct}%` : '0%',
                      backgroundColor: 'var(--zs-safe-accent)',
                    }}
                    className="h-full rounded-full transition-[width] duration-1000 ease-[cubic-bezier(0.32,0.72,0,1)]"
                  />
                </div>
              </StageCard>
            ))}
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  return (
    <StageSection alt>
      <StageContainer>
        <div
          className="grid items-center @2xl:grid-cols-[320px_1fr]"
          style={{ gap: 'clamp(24px, 4cqw, 56px)' }}
        >
          <div>
            <h2 className="mb-3">Where we shine</h2>
            <p className="text-[15px] leading-relaxed">
              Measured quality benchmarks across component coverage, WCAG calibration, and automated
              checks.
            </p>
          </div>
          {barsPanel}
        </div>
      </StageContainer>
    </StageSection>
  );
};

/* L37: Pull Quote (V0 Centered Quote | V1 Framed Card | V2 Split Editorial) */
export const LayoutL37PullQuote: React.FC<LayoutStageProps> = ({ variant = 0 }) => {
  if (variant === 1) {
    return (
      <StageSection alt>
        <StageContainer>
          <div
            style={{
              backgroundColor: 'var(--zs-bg)',
              borderColor: 'var(--zs-border)',
              borderRadius: 'var(--zs-radius)',
              padding: 'clamp(28px, 5cqw, 56px)',
            }}
            className="mx-auto max-w-4xl border text-center"
          >
            <blockquote
              style={{ fontFamily: 'var(--zs-fd)', color: 'var(--zs-fg)' }}
              className="text-[clamp(1.35rem,3cqw,2.2rem)] leading-tight font-bold tracking-tight"
            >
              “Good design is as little design as possible —{' '}
              <span style={{ color: 'var(--zs-accent-text)' }}>precision clarity</span> without
              visual noise.”
            </blockquote>
            <p className="mt-4 text-xs font-semibold tracking-wider uppercase">
              Dieter Rams Principle
            </p>
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  if (variant === 2) {
    return (
      <StageSection>
        <StageContainer>
          <blockquote
            style={{
              fontFamily: 'var(--zs-fd)',
              color: 'var(--zs-fg)',
              borderColor: 'var(--zs-border)',
            }}
            className="mx-auto max-w-4xl border-y py-8 text-[clamp(1.35rem,3cqw,2.15rem)] leading-snug font-bold tracking-tight"
          >
            <span
              style={{ backgroundColor: 'var(--zs-safe-accent)' }}
              className="mb-4 block h-0.5 w-10 rounded-full"
            />
            “Good design is as little design as possible —{' '}
            <span style={{ color: 'var(--zs-accent-text)' }}>precision clarity</span> without visual
            noise.”
            <footer
              style={{ color: 'var(--zs-muted)' }}
              className="mt-4 text-xs font-semibold tracking-wider uppercase"
            >
              Product Philosophy · Principle 04
            </footer>
          </blockquote>
        </StageContainer>
      </StageSection>
    );
  }

  return (
    <StageSection alt>
      <StageContainer>
        <blockquote
          style={{ fontFamily: 'var(--zs-fd)', color: 'var(--zs-fg)' }}
          className="mx-auto max-w-4xl text-center text-[clamp(1.5rem,3.4cqw,2.5rem)] leading-tight font-bold tracking-tight"
        >
          “Good design is as little design as possible —{' '}
          <span style={{ color: 'var(--zs-accent-text)' }}>precision clarity</span> without visual
          noise.”
        </blockquote>
      </StageContainer>
    </StageSection>
  );
};
