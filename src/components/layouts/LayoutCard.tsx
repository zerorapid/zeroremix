import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Code2, Info, Plus } from '../icons/AnimatedIcons';
import { LAYOUT_VARIANTS } from '../../data/variants';
import type {
  AnimationType,
  LayoutMeta,
  VariantIndex,
  ViewportWidth,
} from '../../types/studio';
import {
  LayoutL19Pricing,
  LayoutL20TeamGrid,
  LayoutL21Articles,
  LayoutL23Faq,
  LayoutL25Timeline,
  LayoutL29Products,
  LayoutL30ContactForm,
  LayoutL31MapLocation,
  LayoutL32AppDownload,
  LayoutL35Events,
  LayoutL36Downloads,
  LayoutL38NewsletterCta,
  LayoutL39Components,
} from './CommerceAndSupportLayouts';
import {
  LayoutL12StatCounters,
  LayoutL14TestimonialSlider,
  LayoutL24ComparisonTable,
  LayoutL27TestimonialGrid,
  LayoutL33SkillBars,
  LayoutL37PullQuote,
} from './DataAndSocialLayouts';
import {
  LayoutL41CommandPalette,
  LayoutL42RoiCalculator,
  LayoutL43Changelog,
  LayoutL44Integrations,
  LayoutL45CaseStudy,
  LayoutL46SpecMatrix,
  LayoutL47OnboardingWizard,
  LayoutL48ActivityFeed,
  LayoutL49FeatureSpotlight,
  LayoutL50TrustStrip,
} from './ExtendedLayouts';
import {
  LayoutL7LogoMarquee,
  LayoutL8FeatureGrid,
  LayoutL9FeatureList,
  LayoutL10ImageLeft,
  LayoutL11ImageRight,
  LayoutL15BentoGrid,
  LayoutL16HorizontalTabs,
  LayoutL17VerticalTabs,
  LayoutL18NumberedSteps,
} from './FeatureLayouts';
import type { LayoutStageProps } from './LayoutShared';
import {
  LayoutL1Nav,
  LayoutL2HeroSplit,
  LayoutL3HeroSearch,
  LayoutL4HeroOverlay,
  LayoutL5KineticHeadline,
  LayoutL6KineticMarquee,
  LayoutL40Footer,
} from './NavAndHeroLayouts';
import {
  LayoutL13Carousel,
  LayoutL22Gallery,
  LayoutL26Video,
  LayoutL28BeforeAfter,
  LayoutL34CategoryStrip,
} from './MediaLayouts';

export const LAYOUT_COMPONENTS: Record<string, React.FC<LayoutStageProps>> = {
  L1: LayoutL1Nav,
  L2: LayoutL2HeroSplit,
  L3: LayoutL3HeroSearch,
  L4: LayoutL4HeroOverlay,
  L5: LayoutL5KineticHeadline,
  L6: LayoutL6KineticMarquee,
  L7: LayoutL7LogoMarquee,
  L8: LayoutL8FeatureGrid,
  L9: LayoutL9FeatureList,
  L10: LayoutL10ImageLeft,
  L11: LayoutL11ImageRight,
  L12: LayoutL12StatCounters,
  L13: LayoutL13Carousel,
  L14: LayoutL14TestimonialSlider,
  L15: LayoutL15BentoGrid,
  L16: LayoutL16HorizontalTabs,
  L17: LayoutL17VerticalTabs,
  L18: LayoutL18NumberedSteps,
  L19: LayoutL19Pricing,
  L20: LayoutL20TeamGrid,
  L21: LayoutL21Articles,
  L22: LayoutL22Gallery,
  L23: LayoutL23Faq,
  L24: LayoutL24ComparisonTable,
  L25: LayoutL25Timeline,
  L26: LayoutL26Video,
  L27: LayoutL27TestimonialGrid,
  L28: LayoutL28BeforeAfter,
  L29: LayoutL29Products,
  L30: LayoutL30ContactForm,
  L31: LayoutL31MapLocation,
  L32: LayoutL32AppDownload,
  L33: LayoutL33SkillBars,
  L34: LayoutL34CategoryStrip,
  L35: LayoutL35Events,
  L36: LayoutL36Downloads,
  L37: LayoutL37PullQuote,
  L38: LayoutL38NewsletterCta,
  L39: LayoutL39Components,
  L40: LayoutL40Footer,
  L41: LayoutL41CommandPalette,
  L42: LayoutL42RoiCalculator,
  L43: LayoutL43Changelog,
  L44: LayoutL44Integrations,
  L45: LayoutL45CaseStudy,
  L46: LayoutL46SpecMatrix,
  L47: LayoutL47OnboardingWizard,
  L48: LayoutL48ActivityFeed,
  L49: LayoutL49FeatureSpotlight,
  L50: LayoutL50TrustStrip,
};

interface LayoutCardProps extends Omit<LayoutStageProps, 'layoutId'> {
  layout: LayoutMeta;
  onVariantChange: (layoutId: string, variant: VariantIndex) => void;
  inComposer: boolean;
  onAddToComposer: (layoutId: string, variant: VariantIndex) => void;
  effectiveAnimation: AnimationType;
  replayNonce: number;
  layeredMotion: boolean;
  textMotion: 'rise' | 'fade' | 'none';
  iconMotion: 'pop' | 'turn' | 'none';
  imageMotion: 'zoom' | 'rise' | 'none';
  motionDuration: number;
  universalImage: string | null;
  previewViewport: ViewportWidth;
  isDarkStage: boolean;
  onOpenExport: (layoutId: string) => void;
  registerStageRef: (layoutId: string, el: HTMLDivElement | null) => void;
  registerCardRef: (layoutId: string, el: HTMLElement | null) => void;
}

export const LayoutCard: React.FC<LayoutCardProps> = ({
  layout,
  variant,
  onVariantChange,
  inComposer,
  onAddToComposer,
  effectiveAnimation,
  replayNonce,
  layeredMotion,
  textMotion,
  iconMotion,
  imageMotion,
  motionDuration,
  isEditing,
  kineticEnabled,
  motionEnabled,
  customImages,
  universalImage,
  previewViewport,
  isDarkStage,
  onImageChange,
  onToast,
  onOpenModal,
  onShowCookie,
  onOpenExport,
  registerStageRef,
  registerCardRef,
}) => {
  const cardRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);

  useEffect(() => {
    registerCardRef(layout.id, cardRef.current);
    registerStageRef(layout.id, stageRef.current);
    return () => {
      registerCardRef(layout.id, null);
      registerStageRef(layout.id, null);
    };
  }, [layout.id, registerCardRef, registerStageRef]);

  useEffect(() => {
    if (!infoOpen) return;
    const onDown = (e: PointerEvent) => {
      if (!infoRef.current?.contains(e.target as Node)) setInfoOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setInfoOpen(false);
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [infoOpen]);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    setIsVisible(false);

    if (!motionEnabled || effectiveAnimation === 'none') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    observer.observe(el);

    const fallbackTimer = window.setTimeout(() => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        setIsVisible(true);
      }
    }, 120);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallbackTimer);
    };
  }, [effectiveAnimation, motionEnabled, replayNonce]);

  useEffect(() => {
    if (!isVisible || !motionEnabled || !layeredMotion) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const stage = stageRef.current;
    if (!stage) return;

    const ease = 'cubic-bezier(0.22, 1, 0.36, 1)';
    const groups: Array<[string, string, number]> = [
      ['h1, h2, h3, p', kineticEnabled ? textMotion : 'none', 0],
      ['svg', iconMotion, 80],
      ['[title*="upload image"]', imageMotion, 120],
    ];

    const keyframesMap: Record<string, Keyframe[]> = {
      rise: [
        { opacity: 0, transform: 'translateY(10px)' },
        { opacity: 1, transform: 'none' },
      ],
      fade: [{ opacity: 0 }, { opacity: 1 }],
      pop: [
        { opacity: 0, transform: 'scale(0.86)' },
        { opacity: 1, transform: 'scale(1)' },
      ],
      turn: [
        { opacity: 0, transform: 'rotate(-8deg)' },
        { opacity: 1, transform: 'rotate(0deg)' },
      ],
      zoom: [
        { opacity: 0, transform: 'scale(0.97)' },
        { opacity: 1, transform: 'scale(1)' },
      ],
    };

    groups.forEach(([selector, mode, baseDelay]) => {
      const frames = keyframesMap[mode];
      if (!frames) return;
      stage.querySelectorAll<HTMLElement>(selector).forEach((el, idx) => {
        if (el.closest('.zs-marquee')) return;
        el.getAnimations().forEach((anim) => {
          if (anim.id === 'zs-layer') anim.cancel();
        });
        const anim = el.animate(frames, {
          duration: motionDuration,
          delay: baseDelay + Math.min(idx, 6) * 30,
          easing: ease,
          fill: 'backwards',
        });
        anim.id = 'zs-layer';
      });
    });
  }, [
    isVisible,
    motionEnabled,
    layeredMotion,
    kineticEnabled,
    textMotion,
    iconMotion,
    imageMotion,
    motionDuration,
    replayNonce,
    variant,
  ]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const selector = 'h1, h2, h3, h4, p, blockquote, td, th, summary';
    stage.querySelectorAll<HTMLElement>(selector).forEach((el) => {
      if (isEditing) {
        el.setAttribute('contenteditable', 'true');
      } else {
        el.removeAttribute('contenteditable');
      }
    });
  }, [isEditing, variant]);

  const resolvedImages = useMemo(() => {
    if (!universalImage) return customImages;
    return new Proxy(customImages, {
      get(target, prop) {
        if (typeof prop === 'string') {
          if (Object.prototype.hasOwnProperty.call(target, prop)) {
            return target[prop] || undefined;
          }
          return universalImage;
        }
        return Reflect.get(target, prop);
      },
    });
  }, [customImages, universalImage]);

  const Component = LAYOUT_COMPONENTS[layout.id];
  if (!Component) return null;

  const isFramedViewport = previewViewport !== '100%';
  const variantNames = LAYOUT_VARIANTS[layout.id] ?? ['Standard', 'Alternate', 'Compact'];

  return (
    <article
      ref={cardRef}
      id={layout.id}
      data-anim={effectiveAnimation}
      className={`zs-spec scroll-mt-[156px] overflow-hidden rounded-[20px] border border-black/[0.08] bg-white transition-shadow duration-300 hover:shadow-[0_12px_36px_rgba(0,0,0,0.055)] sm:scroll-mt-[126px] ${
        isVisible ? 'is-visible' : ''
      } ${isEditing ? 'zs-editing' : ''}`}
    >
      {/* Apple-restraint card header with 3-Variant Selector + Composer + TSX/HTML Export */}
      <header className="relative flex flex-wrap items-center justify-between gap-2.5 border-b border-black/[0.06] bg-[#fbfbfd] px-3.5 py-2.5 sm:px-5 sm:py-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="inline-grid h-6 min-w-6 shrink-0 place-items-center rounded-[6px] bg-black/[0.06] px-1.5 text-[11px] font-semibold text-[#1d1d1f] tabular-nums">
            {layout.numberLabel}
          </span>
          <h2 className="truncate text-[14px] font-semibold tracking-tight text-[#1d1d1f]">
            {layout.name}
          </h2>
          <span className="hidden text-xs text-[#6e6e73] md:inline" aria-hidden="true">
            ·
          </span>
          <span className="hidden text-xs font-medium text-[#6e6e73] md:inline">
            {variantNames[variant]}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-1.5" ref={infoRef}>
          {/* 3-Variant Switcher */}
          <div
            role="group"
            aria-label={`Select variation for ${layout.name}`}
            className="inline-flex items-center gap-0.5 rounded-[8px] bg-black/[0.055] p-0.5"
          >
            {([0, 1, 2] as const).map((vIdx) => {
              const active = variant === vIdx;
              return (
                <button
                  key={vIdx}
                  type="button"
                  title={variantNames[vIdx]}
                  aria-label={`${variantNames[vIdx]} variation`}
                  aria-pressed={active}
                  onClick={() => onVariantChange(layout.id, vIdx)}
                  className={`h-6.5 rounded-[6px] px-2 text-[11px] font-semibold tabular-nums transition-all ${
                    active
                      ? 'bg-[#fc8019] text-[#111111] shadow-2xs'
                      : 'text-[#6e6e73] hover:text-[#1d1d1f]'
                  }`}
                >
                  V{vIdx + 1}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => onAddToComposer(layout.id, variant)}
            title={`Add ${layout.name} (${variantNames[variant]}) to Page Composer`}
            className={`inline-flex h-7.5 items-center gap-1 rounded-[8px] px-2.5 text-[11.5px] font-semibold transition-colors ${
              inComposer
                ? 'bg-[#fff5ec] text-[#fc8019] ring-1 ring-[#fc8019]/35 hover:bg-[#ffebd6]'
                : 'bg-black/[0.055] text-[#1d1d1f] hover:bg-black/10'
            }`}
          >
            {inComposer ? <Check className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
            <span className="hidden sm:inline">{inComposer ? 'In page' : 'Add'}</span>
          </button>

          <button
            type="button"
            aria-expanded={infoOpen}
            aria-label={`Usage notes for ${layout.name}`}
            title="Layout guidance"
            onClick={() => setInfoOpen((v) => !v)}
            className={`grid h-7.5 w-7.5 place-items-center rounded-[8px] transition-colors ${
              infoOpen
                ? 'bg-[#fc8019] text-[#111111]'
                : 'text-[#6e6e73] hover:bg-black/[0.05] hover:text-[#1d1d1f]'
            }`}
          >
            <Info className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => onOpenExport(layout.id)}
            title="Export React TSX or Standalone HTML"
            aria-label={`Export code for ${layout.name}`}
            className="grid h-7.5 w-7.5 place-items-center rounded-[8px] text-[#6e6e73] transition-colors hover:bg-black/[0.05] hover:text-[#1d1d1f]"
          >
            <Code2 className="h-4 w-4" />
          </button>

          {infoOpen && (
            <div
              role="dialog"
              aria-label="Layout notes"
              className="absolute top-12 right-4 z-30 w-72 max-w-[calc(100vw-48px)] rounded-2xl border border-black/10 bg-white/95 p-3.5 text-left shadow-xl backdrop-blur-xl"
            >
              <p className="text-xs leading-relaxed text-[#1d1d1f]">{layout.description}</p>
              {layout.interactions && (
                <p className="mt-1.5 text-[11px] font-medium text-[#6e6e73]">
                  Interactions: {layout.interactions}
                </p>
              )}
            </div>
          )}
        </div>
      </header>

      {/* Container-responsive Live Preview Stage */}
      <div className={isFramedViewport ? 'bg-[#ececef]/80' : ''}>
        <div
          ref={stageRef}
          className={`zs-stage @container mx-auto transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isDarkStage ? 'zs-stage-dark dark' : ''
          } ${
            isFramedViewport ? 'border-x border-black/10 shadow-[0_0_24px_rgba(0,0,0,0.04)]' : ''
          }`}
          style={{ width: 'min(100%, var(--zs-preview-w, 100%))' }}
        >
          <div className="zs-stage-inner">
            <Component
              layoutId={layout.id}
              variant={variant}
              isEditing={isEditing}
              kineticEnabled={kineticEnabled}
              motionEnabled={motionEnabled}
              customImages={resolvedImages}
              onImageChange={onImageChange}
              onToast={onToast}
              onOpenModal={onOpenModal}
              onShowCookie={onShowCookie}
            />
          </div>
        </div>
      </div>
    </article>
  );
};
