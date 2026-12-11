import React, { createContext, useContext, useEffect, useRef } from 'react';
import { motion, useAnimation, useReducedMotion, type Variants } from 'motion/react';
import type { IconHandle } from '@animateicons/react';
import {
  ActivityIcon,
  ArrowDownIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpIcon,
  ArrowUpLeftIcon,
  ArrowUpRightIcon,
  BellIcon,
  BoldIcon,
  CalendarIcon,
  CheckCheckIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronsUpDownIcon,
  ChevronUpIcon,
  CircleAlertIcon,
  CircleCheckBigIcon,
  CircleCheckIcon,
  ClockIcon,
  CodeXmlIcon,
  CommandIcon,
  CompassIcon,
  CopyIcon,
  CreditCardIcon,
  DownloadIcon,
  EyeIcon,
  FeatherIcon,
  FileCodeIcon,
  FilmIcon,
  FlameIcon,
  GaugeIcon,
  GitBranchIcon,
  GlobeIcon,
  Grid3x3Icon,
  HeartIcon,
  HexagonIcon,
  HighlighterIcon,
  ImageIcon,
  ImagePlusIcon,
  InfoIcon,
  ItalicIcon,
  LaptopIcon,
  LayersIcon,
  LayoutGridIcon,
  LockIcon,
  MapPinIcon,
  Maximize2Icon,
  MenuIcon,
  MilestoneIcon,
  MinusIcon,
  MoonIcon,
  MousePointerClickIcon,
  MoveHorizontalIcon,
  PauseIcon,
  PencilIcon,
  PlayIcon,
  PlusIcon,
  RocketIcon,
  RotateCcwIcon,
  SearchIcon,
  ShieldCheckIcon,
  ShoppingBagIcon,
  SlidersHorizontalIcon,
  SmartphoneIcon,
  SparklesIcon,
  SquarePenIcon,
  StarIcon,
  SunIcon,
  TabletIcon,
  TargetIcon,
  TerminalIcon,
  Trash2Icon,
  TrendingUpIcon,
  TriangleAlertIcon,
  TrophyIcon,
  UnderlineIcon,
  WandSparklesIcon,
  WebhookIcon,
  ZapIcon,
} from '@animateicons/react/lucide';
import type { IconMotionType } from '../../types/studio';

export interface AnimatedIconProps extends Omit<React.HTMLAttributes<HTMLElement>, 'color' | 'children'> {
  size?: number | string;
  strokeWidth?: number;
  color?: string;
  /** Optional active pulse trigger (e.g. when a tab or chapter switches to active) */
  active?: boolean;
}

interface IconMotionContextValue {
  enabled: boolean;
  mode: IconMotionType;
}

export const IconMotionContext = createContext<IconMotionContextValue>({
  enabled: true,
  mode: 'pop',
});

function inferPixelSize(sizeProp?: number | string, className?: string, fallback = 20): number {
  if (typeof sizeProp === 'number' && Number.isFinite(sizeProp)) return sizeProp;
  if (typeof sizeProp === 'string') {
    const parsed = parseFloat(sizeProp);
    if (Number.isFinite(parsed) && parsed > 0) return parsed;
  }
  if (className) {
    const bracketMatch = className.match(/\b(?:h|w)-\[(\d+(?:\.\d+)?)px\]/);
    if (bracketMatch) return Number(bracketMatch[1]);
    const scaleMatch = className.match(/\b(?:h|w)-(\d+(?:\.\d+)?)\b/);
    if (scaleMatch) return Math.round(Number(scaleMatch[1]) * 4);
  }
  return fallback;
}

type AnimateIconComponent = React.ForwardRefExoticComponent<
  {
    size?: number;
    duration?: number;
    isAnimated?: boolean;
    color?: string;
    className?: string;
    style?: React.CSSProperties;
  } & React.RefAttributes<IconHandle>
>;

/**
 * Wraps `@animateicons/react/lucide` icons (`https://animateicons.in/`) so they:
 * 1. Respect studio `IconMotionContext` and OS `prefers-reduced-motion`.
 * 2. Automatically size `<svg>` pixels from Tailwind `h-*`/`w-*` utility tokens.
 * 3. Trigger animation when hovering parent buttons, links, tabs, or `.zs-stagger-item` cards.
 * 4. Pulse cleanly when `active` transitions to `true`.
 */
function wrapAnimateIcon(
  AnimateIconComp: AnimateIconComponent,
  displayName: string,
  defaultSize = 20
): React.FC<AnimatedIconProps> {
  const Wrapped: React.FC<AnimatedIconProps> = ({
    size,
    className = '',
    style,
    active,
    color,
    strokeWidth: _strokeWidth,
    ...rest
  }) => {
    const hostRef = useRef<HTMLSpanElement>(null);
    const handleRef = useRef<IconHandle | null>(null);
    const prefersReduced = useReducedMotion();
    const { enabled, mode } = useContext(IconMotionContext);
    const canAnimate = enabled && mode !== 'none' && !prefersReduced;
    const prevActiveRef = useRef<boolean | undefined>(active);
    const px = inferPixelSize(size, className, defaultSize);

    useEffect(() => {
      const host = hostRef.current;
      if (!host || !canAnimate) {
        handleRef.current?.stopAnimation();
        return;
      }

      const triggerEl = host.closest(
        'button, a, [role="button"], [role="tab"], .zs-stagger-item, [data-icon-trigger]'
      );
      if (!triggerEl) return;

      const onEnter = () => handleRef.current?.startAnimation();
      const onLeave = () => handleRef.current?.stopAnimation();

      triggerEl.addEventListener('pointerenter', onEnter);
      triggerEl.addEventListener('pointerleave', onLeave);
      return () => {
        triggerEl.removeEventListener('pointerenter', onEnter);
        triggerEl.removeEventListener('pointerleave', onLeave);
      };
    }, [canAnimate, mode]);

    useEffect(() => {
      if (!canAnimate) return;
      let timer: number | undefined;
      if (active && !prevActiveRef.current) {
        handleRef.current?.startAnimation();
        timer = window.setTimeout(() => {
          handleRef.current?.stopAnimation();
        }, 680);
      }
      prevActiveRef.current = active;
      return () => {
        if (timer) window.clearTimeout(timer);
      };
    }, [active, canAnimate]);

    return (
      <span
        ref={hostRef}
        style={color ? { color, ...style } : style}
        className={`inline-flex shrink-0 items-center justify-center [&.fill-current_svg]:fill-current [&_svg]:shrink-0 ${className}`}
        {...rest}
      >
        <AnimateIconComp
          ref={handleRef}
          size={px}
          duration={mode === 'turn' ? 1.1 : 0.85}
          isAnimated={canAnimate}
        />
      </span>
    );
  };

  Wrapped.displayName = displayName;
  return Wrapped;
}

/* ---------- Motion hook & bespoke frame for custom-calibrated X (Cancel) & multi-frame icons ---------- */
function useMotionIcon(active?: boolean) {
  const controls = useAnimation();
  const svgRef = useRef<SVGSVGElement>(null);
  const prefersReduced = useReducedMotion();
  const { enabled, mode } = useContext(IconMotionContext);
  const canAnimate = enabled && mode !== 'none' && !prefersReduced;
  const prevActiveRef = useRef<boolean | undefined>(active);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    if (!canAnimate) {
      controls.set('normal');
      return;
    }

    const triggerEl =
      svg.closest('button, a, [role="button"], [role="tab"], .zs-stagger-item, [data-icon-trigger]') ??
      svg;

    const onEnter = () => controls.start('animate');
    const onLeave = () => controls.start('normal');

    triggerEl.addEventListener('pointerenter', onEnter);
    triggerEl.addEventListener('pointerleave', onLeave);
    return () => {
      triggerEl.removeEventListener('pointerenter', onEnter);
      triggerEl.removeEventListener('pointerleave', onLeave);
    };
  }, [canAnimate, controls, mode]);

  useEffect(() => {
    if (!canAnimate) return;
    if (active && !prevActiveRef.current) {
      controls.start('animate').then(() => {
        controls.start('normal');
      });
    }
    prevActiveRef.current = active;
  }, [active, canAnimate, controls]);

  return { svgRef, controls };
}

interface FrameProps extends AnimatedIconProps {
  children: (controls: ReturnType<typeof useAnimation>) => React.ReactNode;
}

const IconFrame: React.FC<FrameProps> = ({
  size,
  strokeWidth = 2,
  className = '',
  style,
  color,
  active,
  children,
  ...rest
}) => {
  const { svgRef, controls } = useMotionIcon(active);
  const px = inferPixelSize(size, className, 20);
  return (
    <svg
      ref={svgRef}
      xmlns="http://www.w3.org/2000/svg"
      width={px}
      height={px}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={color ? { color, ...style } : style}
      className={`shrink-0 ${className}`}
      {...(rest as React.SVGProps<SVGSVGElement>)}
    >
      {children(controls)}
    </svg>
  );
};

const APPLE_EASE = [0.22, 1, 0.36, 1] as const;

const DRAW_PATH: Variants = {
  normal: { pathLength: 1, opacity: 1 },
  animate: {
    pathLength: [0, 1],
    opacity: [0.45, 1],
    transition: { duration: 0.38, ease: APPLE_EASE },
  },
};

const nudge = (x: number, y: number): Variants => ({
  normal: { x: 0, y: 0 },
  animate: {
    x: [0, x, 0],
    y: [0, y, 0],
    transition: { duration: 0.32, ease: APPLE_EASE },
  },
});

/**
 * Refined Apple-grade Cancel / Close (X) icon:
 * Crisp staggered dual-stroke redraw with subtle tactile scale — zero awkward spin or overshoot.
 */
export const X: React.FC<AnimatedIconProps> = (props) => (
  <IconFrame {...props}>
    {(c) => (
      <motion.g
        initial="normal"
        animate={c}
        style={{ originX: '12px', originY: '12px' }}
        variants={{
          normal: { scale: 1 },
          animate: { scale: [1, 1.06, 1], transition: { duration: 0.26, ease: APPLE_EASE } },
        }}
      >
        <motion.path
          d="M18 6 6 18"
          initial="normal"
          animate={c}
          variants={{
            normal: { pathLength: 1, opacity: 1 },
            animate: {
              pathLength: [0.3, 1],
              opacity: [0.6, 1],
              transition: { duration: 0.24, ease: APPLE_EASE },
            },
          }}
        />
        <motion.path
          d="m6 6 12 12"
          initial="normal"
          animate={c}
          variants={{
            normal: { pathLength: 1, opacity: 1 },
            animate: {
              pathLength: [0.3, 1],
              opacity: [0.6, 1],
              transition: { duration: 0.24, delay: 0.055, ease: APPLE_EASE },
            },
          }}
        />
      </motion.g>
    )}
  </IconFrame>
);

export const Images: React.FC<AnimatedIconProps> = (props) => (
  <IconFrame {...props}>
    {(c) => (
      <g>
        <motion.path
          d="M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2"
          initial="normal"
          animate={c}
          variants={nudge(-1.2, 1.2)}
        />
        <motion.g initial="normal" animate={c} variants={nudge(1, -1)}>
          <rect x="8" y="2" width="14" height="14" rx="2" />
          <circle cx="13" cy="7" r="1" fill="currentColor" />
          <path d="m22 11-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16" />
        </motion.g>
      </g>
    )}
  </IconFrame>
);

export const SquareRoundCorner: React.FC<AnimatedIconProps> = (props) => (
  <IconFrame {...props}>
    {(c) => (
      <g>
        <motion.path d="M21 11a8 8 0 0 0-8-8" initial="normal" animate={c} variants={DRAW_PATH} />
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      </g>
    )}
  </IconFrame>
);

/* ============================================================================
   @animateicons/react/lucide — Curated Studio & Layout Animated Icons
   ============================================================================ */

export const Search = wrapAnimateIcon(SearchIcon, 'Search');
export const Menu = wrapAnimateIcon(MenuIcon, 'Menu');
export const Plus = wrapAnimateIcon(PlusIcon, 'Plus');
export const Minus = wrapAnimateIcon(MinusIcon, 'Minus');
export const Check = wrapAnimateIcon(CheckIcon, 'Check');
export const CheckCheck = wrapAnimateIcon(CheckCheckIcon, 'CheckCheck');
export const CircleCheck = wrapAnimateIcon(CircleCheckIcon, 'CircleCheck');
export const CheckCircle2 = wrapAnimateIcon(CircleCheckBigIcon, 'CheckCircle2');
export const ChevronLeft = wrapAnimateIcon(ChevronLeftIcon, 'ChevronLeft');
export const ChevronRight = wrapAnimateIcon(ChevronRightIcon, 'ChevronRight');
export const ChevronDown = wrapAnimateIcon(ChevronDownIcon, 'ChevronDown');
export const ChevronUp = wrapAnimateIcon(ChevronUpIcon, 'ChevronUp');
export const ChevronsUpDown = wrapAnimateIcon(ChevronsUpDownIcon, 'ChevronsUpDown');
export const ArrowLeft = wrapAnimateIcon(ArrowLeftIcon, 'ArrowLeft');
export const ArrowRight = wrapAnimateIcon(ArrowRightIcon, 'ArrowRight');
export const ArrowUp = wrapAnimateIcon(ArrowUpIcon, 'ArrowUp');
export const ArrowDown = wrapAnimateIcon(ArrowDownIcon, 'ArrowDown');
export const ArrowUpLeft = wrapAnimateIcon(ArrowUpLeftIcon, 'ArrowUpLeft');
export const ArrowUpRight = wrapAnimateIcon(ArrowUpRightIcon, 'ArrowUpRight');
export const Sun = wrapAnimateIcon(SunIcon, 'Sun');
export const Moon = wrapAnimateIcon(MoonIcon, 'Moon');
export const SlidersHorizontal = wrapAnimateIcon(SlidersHorizontalIcon, 'SlidersHorizontal');
export const Copy = wrapAnimateIcon(CopyIcon, 'Copy');
export const Download = wrapAnimateIcon(DownloadIcon, 'Download');
export const RotateCcw = wrapAnimateIcon(RotateCcwIcon, 'RotateCcw');
export const Pencil = wrapAnimateIcon(PencilIcon, 'Pencil');
export const Trash2 = wrapAnimateIcon(Trash2Icon, 'Trash2');
export const Image = wrapAnimateIcon(ImageIcon, 'Image');
export const ImagePlus = wrapAnimateIcon(ImagePlusIcon, 'ImagePlus');
export const Info = wrapAnimateIcon(InfoIcon, 'Info');
export const Code2 = wrapAnimateIcon(CodeXmlIcon, 'Code2');
export const Eye = wrapAnimateIcon(EyeIcon, 'Eye');
export const Laptop = wrapAnimateIcon(LaptopIcon, 'Laptop');
export const Tablet = wrapAnimateIcon(TabletIcon, 'Tablet');
export const Smartphone = wrapAnimateIcon(SmartphoneIcon, 'Smartphone');
export const Maximize2 = wrapAnimateIcon(Maximize2Icon, 'Maximize2');
export const Calendar = wrapAnimateIcon(CalendarIcon, 'Calendar');
export const ShieldCheck = wrapAnimateIcon(ShieldCheckIcon, 'ShieldCheck');
export const TriangleAlert = wrapAnimateIcon(TriangleAlertIcon, 'TriangleAlert');
export const AlertCircle = wrapAnimateIcon(CircleAlertIcon, 'AlertCircle');
export const Play = wrapAnimateIcon(PlayIcon, 'Play');
export const Pause = wrapAnimateIcon(PauseIcon, 'Pause');
export const MoveHorizontal = wrapAnimateIcon(MoveHorizontalIcon, 'MoveHorizontal');
export const Bold = wrapAnimateIcon(BoldIcon, 'Bold');
export const Italic = wrapAnimateIcon(ItalicIcon, 'Italic');
export const Underline = wrapAnimateIcon(UnderlineIcon, 'Underline');
export const Highlighter = wrapAnimateIcon(HighlighterIcon, 'Highlighter');
export const Zap = wrapAnimateIcon(ZapIcon, 'Zap');
export const Layers = wrapAnimateIcon(LayersIcon, 'Layers');
export const Sparkles = wrapAnimateIcon(SparklesIcon, 'Sparkles');
export const Gauge = wrapAnimateIcon(GaugeIcon, 'Gauge');
export const Globe = wrapAnimateIcon(GlobeIcon, 'Globe');
export const Compass = wrapAnimateIcon(CompassIcon, 'Compass');
export const Cpu = wrapAnimateIcon(GaugeIcon, 'Cpu');
export const Hexagon = wrapAnimateIcon(HexagonIcon, 'Hexagon');
export const Feather = wrapAnimateIcon(FeatherIcon, 'Feather');
export const Heart = wrapAnimateIcon(HeartIcon, 'Heart');
export const ShoppingBag = wrapAnimateIcon(ShoppingBagIcon, 'ShoppingBag');
export const MapPin = wrapAnimateIcon(MapPinIcon, 'MapPin');
export const Clock = wrapAnimateIcon(ClockIcon, 'Clock');
export const Bell = wrapAnimateIcon(BellIcon, 'Bell');
export const Activity = wrapAnimateIcon(ActivityIcon, 'Activity');
export const Command = wrapAnimateIcon(CommandIcon, 'Command');
export const Terminal = wrapAnimateIcon(TerminalIcon, 'Terminal');
export const CreditCard = wrapAnimateIcon(CreditCardIcon, 'CreditCard');
export const FileCode2 = wrapAnimateIcon(FileCodeIcon, 'FileCode2');
export const FolderGit2 = wrapAnimateIcon(GitBranchIcon, 'FolderGit2');
export const Lock = wrapAnimateIcon(LockIcon, 'Lock');
export const Server = wrapAnimateIcon(TerminalIcon, 'Server');
export const Webhook = wrapAnimateIcon(WebhookIcon, 'Webhook');
export const WandSparkles = wrapAnimateIcon(WandSparklesIcon, 'WandSparkles');
export const TrendingUp = wrapAnimateIcon(TrendingUpIcon, 'TrendingUp');
export const Star = wrapAnimateIcon(StarIcon, 'Star');
export const LayoutGrid = wrapAnimateIcon(LayoutGridIcon, 'LayoutGrid');
export const MousePointerClick = wrapAnimateIcon(MousePointerClickIcon, 'MousePointerClick');
export const Rocket = wrapAnimateIcon(RocketIcon, 'Rocket');
export const Milestone = wrapAnimateIcon(MilestoneIcon, 'Milestone');
export const Trophy = wrapAnimateIcon(TrophyIcon, 'Trophy');
export const Film = wrapAnimateIcon(FilmIcon, 'Film');
export const Target = wrapAnimateIcon(TargetIcon, 'Target');
export const Flame = wrapAnimateIcon(FlameIcon, 'Flame');
export const Grid3x3 = wrapAnimateIcon(Grid3x3Icon, 'Grid3x3');
export const SquarePen = wrapAnimateIcon(SquarePenIcon, 'SquarePen');
