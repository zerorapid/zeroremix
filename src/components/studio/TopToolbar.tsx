import React from 'react';
import {
  Eye,
  Laptop,
  Layers,
  Menu,
  Moon,
  Pencil,
  SlidersHorizontal,
  Smartphone,
  Sun,
  Tablet,
} from '../icons/AnimatedIcons';
import { GOAL_LABELS } from '../../data/layouts';
import type { GoalKey, ViewportWidth } from '../../types/studio';
import { SURFACE_MODES } from '../../utils/color';

interface TopToolbarProps {
  studioMode: 'catalog' | 'composer';
  onStudioModeChange: (mode: 'catalog' | 'composer') => void;
  composerCount: number;
  activeGoal: GoalKey;
  onGoalChange: (goal: GoalKey) => void;
  visibleCount: number;
  totalCount: number;
  viewportWidth: ViewportWidth;
  onViewportWidthChange: (w: ViewportWidth) => void;
  currentBgHex: string;
  onSelectSurfaceMode: (bg: string, text: string, label: string) => void;
  focusMode: boolean;
  onToggleFocus: () => void;
  editAll: boolean;
  onToggleEditAll: () => void;
  inspectorOpen: boolean;
  onToggleInspector: () => void;
  onOpenMobileNav: () => void;
}

const GOALS = Object.keys(GOAL_LABELS) as GoalKey[];

export const TopToolbar: React.FC<TopToolbarProps> = ({
  studioMode,
  onStudioModeChange,
  composerCount,
  activeGoal,
  onGoalChange,
  visibleCount,
  totalCount,
  viewportWidth,
  onViewportWidthChange,
  currentBgHex,
  onSelectSurfaceMode,
  focusMode,
  onToggleFocus,
  editAll,
  onToggleEditAll,
  inspectorOpen,
  onToggleInspector,
  onOpenMobileNav,
}) => {
  return (
    <header className="sticky top-0 z-30 border-b border-black/[0.08] bg-[#f5f5f7]/88 px-3 py-2 backdrop-blur-2xl sm:px-4 sm:py-2.5 lg:px-7">
      <div className="flex flex-wrap items-center gap-2 sm:flex-nowrap sm:gap-2.5">
        {/* Left: Mobile drawer trigger + Studio Mode Switcher + Goal Filter Pills */}
        <div className="flex min-w-0 flex-1 items-center gap-2">
          {studioMode === 'catalog' && (
            <button
              type="button"
              onClick={onOpenMobileNav}
              aria-label="Open layout navigation"
              className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-black/[0.06] text-[#1d1d1f] transition-colors hover:bg-black/10 lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
          )}

          {/* Catalog vs Page Composer Switcher */}
          <div
            role="tablist"
            aria-label="Workspace view"
            className="inline-flex shrink-0 items-center gap-0.5 rounded-[10px] bg-black/[0.065] p-0.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={studioMode === 'catalog'}
              onClick={() => onStudioModeChange('catalog')}
              className={`h-7 rounded-[8px] px-2.5 text-xs font-semibold whitespace-nowrap transition-all ${
                studioMode === 'catalog'
                  ? 'bg-white text-[#1d1d1f] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                  : 'text-[#6e6e73] hover:text-[#1d1d1f]'
              }`}
            >
              Catalog
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={studioMode === 'composer'}
              onClick={() => onStudioModeChange('composer')}
              className={`inline-flex h-7 items-center gap-1.5 rounded-[8px] px-2.5 text-xs font-semibold whitespace-nowrap transition-all ${
                studioMode === 'composer'
                  ? 'bg-[#fc8019] text-[#111111] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                  : 'text-[#6e6e73] hover:text-[#1d1d1f]'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              <span>Composer</span>
              <span
                className={`rounded-full px-1.5 py-0.2 text-[10px] font-bold tabular-nums ${
                  studioMode === 'composer'
                    ? 'bg-black/15 text-[#111111]'
                    : 'bg-black/[0.07] text-[#1d1d1f]'
                }`}
              >
                {composerCount}
              </span>
            </button>
          </div>

          {studioMode === 'catalog' && (
            <div
              role="tablist"
              aria-label="Filter layouts by goal"
              className="no-scrollbar flex min-w-0 flex-1 items-center gap-1 overflow-x-auto [mask-image:linear-gradient(90deg,#000_92%,transparent)] pr-3"
            >
              {GOALS.map((goalKey) => {
                const active = activeGoal === goalKey;
                return (
                  <button
                    key={goalKey}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => onGoalChange(goalKey)}
                    className={`h-8 shrink-0 rounded-full px-3.5 text-xs font-semibold whitespace-nowrap transition-all ${
                      active
                        ? 'bg-[#fc8019] text-[#111111] shadow-2xs'
                        : 'bg-black/[0.05] font-medium text-[#1d1d1f] hover:bg-black/[0.09]'
                    }`}
                  >
                    {GOAL_LABELS[goalKey]}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Right: Counter + Surface Mode + Responsive Viewport + Focus + Edit + Customize */}
        <div className="flex w-full shrink-0 items-center justify-between gap-1.5 sm:w-auto sm:justify-end">
          {studioMode === 'catalog' && (
            <span className="shrink-0 text-[11px] font-semibold text-[#6e6e73] tabular-nums">
              {visibleCount}/{totalCount}
            </span>
          )}

          <div className="flex items-center gap-1.5">
            {/* Light / OLED / Slate Surface Switcher */}
            <div
              role="group"
              aria-label="Surface theme mode"
              className="hidden shrink-0 items-center gap-0.5 rounded-[10px] bg-black/[0.055] p-0.5 md:flex"
            >
              {SURFACE_MODES.map((mode) => {
                const active = currentBgHex.toLowerCase() === mode.bg.toLowerCase();
                const isLight = mode.id === 'light';
                return (
                  <button
                    key={mode.id}
                    type="button"
                    aria-pressed={active}
                    title={`${mode.label} surface (${mode.bg})`}
                    onClick={() => onSelectSurfaceMode(mode.bg, mode.text, mode.label)}
                    className={`inline-flex h-7 items-center gap-1 rounded-[8px] px-2 text-[11px] font-semibold whitespace-nowrap transition-all ${
                      active
                        ? isLight
                          ? 'bg-white text-[#1d1d1f] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                          : 'bg-[#1d1d1f] text-white shadow-[0_1px_2px_rgba(0,0,0,0.18)]'
                        : 'text-[#6e6e73] hover:text-[#1d1d1f]'
                    }`}
                  >
                    {isLight ? <Sun className="h-3 w-3" /> : <Moon className="h-3 w-3" />}
                    <span>{mode.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Viewport Segmented Control (Mobile / Tablet / Desktop) */}
            <div
              role="group"
              aria-label="Preview viewport width"
              className="flex shrink-0 items-center gap-0.5 rounded-[10px] bg-black/[0.055] p-0.5"
            >
              {(
                [
                  { width: '100%', label: 'Desktop', icon: Laptop },
                  { width: '768px', label: 'Tablet', icon: Tablet },
                  { width: '390px', label: 'Mobile', icon: Smartphone },
                ] as const
              ).map(({ width, label, icon: Icon }) => {
                const active = viewportWidth === width;
                return (
                  <button
                    key={width}
                    type="button"
                    aria-label={label}
                    aria-pressed={active}
                    title={`${label} (${width})`}
                    onClick={() => onViewportWidthChange(width)}
                    className={`inline-flex h-7 items-center gap-1.5 rounded-[8px] px-2 text-[11.5px] font-medium whitespace-nowrap transition-all sm:px-2.5 ${
                      active
                        ? 'bg-white text-[#1d1d1f] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                        : 'text-[#6e6e73] hover:text-[#1d1d1f]'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span className="hidden 2xl:inline">{label}</span>
                  </button>
                );
              })}
            </div>

            {/* Focus mode */}
            {studioMode === 'catalog' && (
              <button
                type="button"
                aria-pressed={focusMode}
                onClick={onToggleFocus}
                title="Focus canvas"
                className={`hidden h-8 shrink-0 items-center gap-1.5 rounded-[9px] px-2.5 text-xs font-medium whitespace-nowrap transition-colors xl:inline-flex ${
                  focusMode
                    ? 'bg-[#1d1d1f] text-white'
                    : 'bg-black/[0.055] text-[#1d1d1f] hover:bg-black/10'
                }`}
              >
                <Eye className="h-3.5 w-3.5" />
              </button>
            )}

            {/* Edit all text */}
            <button
              type="button"
              aria-pressed={editAll}
              onClick={onToggleEditAll}
              aria-label={editAll ? 'Done editing copy' : 'Edit copy'}
              className={`inline-flex h-8 shrink-0 items-center gap-1.5 rounded-[9px] px-2.5 text-xs font-semibold whitespace-nowrap transition-colors sm:px-3 ${
                editAll
                  ? 'bg-[#fc8019] text-[#111111]'
                  : 'bg-black/[0.055] text-[#1d1d1f] hover:bg-black/10'
              }`}
            >
              <Pencil className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{editAll ? 'Done editing' : 'Edit copy'}</span>
            </button>

            {/* Inspector toggle */}
            <button
              type="button"
              aria-pressed={inspectorOpen}
              onClick={onToggleInspector}
              className={`inline-flex h-8 shrink-0 items-center gap-1.5 rounded-[9px] px-2.5 text-xs font-semibold whitespace-nowrap transition-all sm:px-3 ${
                inspectorOpen
                  ? 'bg-[#1d1d1f] text-white'
                  : 'bg-[#fc8019] text-[#111111] hover:brightness-95'
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>Customize</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
