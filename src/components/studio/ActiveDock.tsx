import React from 'react';
import {
  Check,
  Code2,
  Copy,
  ImagePlus,
  Images,
  Pencil,
  Plus,
  RotateCcw,
  SquareRoundCorner,
} from '../icons/AnimatedIcons';
import { ANIMATION_OPTIONS } from '../../data/layouts';
import type { AnimationType, LayoutMeta } from '../../types/studio';
import { AppleSelect } from './AppleControls';

interface ActiveDockProps {
  activeLayout: LayoutMeta | undefined;
  inComposer: boolean;
  onAddToComposer: () => void;
  globalAnimation: '' | AnimationType;
  onGlobalAnimationChange: (anim: '' | AnimationType) => void;
  cornerRadius: number;
  onCornerRadiusChange: (r: number) => void;
  isEditingActive: boolean;
  hasUniversalImage: boolean;
  onTriggerUniversalImage: () => void;
  onTriggerImages: () => void;
  onToggleEdit: () => void;
  onReplay: () => void;
  onCopyTsx: () => void;
  onOpenExport: () => void;
}

export const ActiveDock: React.FC<ActiveDockProps> = ({
  activeLayout,
  inComposer,
  onAddToComposer,
  globalAnimation,
  onGlobalAnimationChange,
  cornerRadius,
  onCornerRadiusChange,
  isEditingActive,
  hasUniversalImage,
  onTriggerUniversalImage,
  onTriggerImages,
  onToggleEdit,
  onReplay,
  onCopyTsx,
  onOpenExport,
}) => {
  if (!activeLayout) return null;

  const animOptions = [
    { value: '', label: 'Default motion' },
    ...ANIMATION_OPTIONS.map((a) => ({ value: a, label: a.charAt(0).toUpperCase() + a.slice(1) })),
  ];

  return (
    <div
      role="toolbar"
      aria-label="Active layout controls"
      className="no-scrollbar sticky top-[92px] z-20 mx-3 mt-3 flex items-center gap-1.5 overflow-x-auto rounded-[14px] border border-black/[0.08] bg-white/90 px-2.5 py-1.5 shadow-[0_4px_20px_rgba(0,0,0,0.05)] backdrop-blur-2xl sm:top-[57px] sm:mx-4 sm:gap-2 sm:px-3 lg:mx-7"
    >
      {/* Active layout badge */}
      <div className="flex min-w-0 shrink-0 items-center gap-2 pr-1" aria-live="polite">
        <span className="inline-grid h-6 min-w-6 shrink-0 place-items-center rounded-[7px] bg-[#fc8019] px-1.5 text-[11px] font-bold text-[#111111] tabular-nums">
          {activeLayout.numberLabel}
        </span>
        <span className="hidden max-w-[150px] truncate text-xs font-semibold text-[#1d1d1f] md:inline">
          {activeLayout.name}
        </span>
      </div>

      <div className="h-4.5 w-px shrink-0 bg-black/10" aria-hidden="true" />

      {/* Global animation override */}
      <div className="w-[128px] shrink-0 sm:w-[134px]">
        <AppleSelect
          compact
          value={globalAnimation}
          options={animOptions}
          onChange={(val) => onGlobalAnimationChange(val as '' | AnimationType)}
          ariaLabel="Animation override for all layouts"
        />
      </div>

      {/* Radius scrubber */}
      <label className="hidden shrink-0 items-center gap-2 px-1.5 md:flex" title="Corner radius">
        <SquareRoundCorner className="h-3.5 w-3.5 text-[#6e6e73]" />
        <input
          type="range"
          min={0}
          max={32}
          value={cornerRadius}
          onChange={(e) => onCornerRadiusChange(Number(e.target.value))}
          aria-label="Corner radius"
          className="zs-range w-20"
        />
        <span className="w-8 text-[11px] font-medium text-[#6e6e73] tabular-nums">{cornerRadius}px</span>
      </label>

      <div className="h-4.5 w-px shrink-0 bg-black/10" aria-hidden="true" />

      {/* Layout & Universal Image actions */}
      <div className="ml-auto flex shrink-0 items-center gap-1">
        <button
          type="button"
          onClick={onAddToComposer}
          title="Add active section to Page Composer"
          className={`inline-flex h-8 items-center gap-1 rounded-[9px] px-2.5 text-xs font-semibold whitespace-nowrap transition-colors ${
            inComposer
              ? 'bg-[#fff5ec] text-[#fc8019] ring-1 ring-[#fc8019]/35'
              : 'text-[#1d1d1f] hover:bg-black/[0.05]'
          }`}
        >
          {inComposer ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
          <span className="hidden xl:inline">{inComposer ? 'In page' : 'Add to page'}</span>
        </button>

        <button
          type="button"
          onClick={onTriggerUniversalImage}
          title="Apply one image across all 50 layouts"
          className={`relative inline-flex h-8 items-center gap-1.5 rounded-[9px] px-2.5 text-xs font-medium whitespace-nowrap transition-colors ${
            hasUniversalImage
              ? 'bg-[#fff5ec] text-[#fc8019] ring-1 ring-[#fc8019]/35'
              : 'text-[#1d1d1f] hover:bg-black/[0.05]'
          }`}
        >
          <Images className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">All images</span>
          {hasUniversalImage && (
            <span className="h-1.5 w-1.5 rounded-full bg-[#fc8019]" aria-hidden="true" />
          )}
        </button>

        <button
          type="button"
          onClick={onTriggerImages}
          title="Upload images for active layout"
          className="inline-flex h-8 items-center gap-1.5 rounded-[9px] px-2 text-xs font-medium text-[#1d1d1f] transition-colors hover:bg-black/[0.05] sm:px-2.5"
        >
          <ImagePlus className="h-3.5 w-3.5" />
          <span className="hidden xl:inline">Slot images</span>
        </button>

        <button
          type="button"
          onClick={onToggleEdit}
          aria-pressed={isEditingActive}
          title="Edit active layout copy"
          className={`inline-flex h-8 items-center gap-1.5 rounded-[9px] px-2 text-xs font-semibold transition-colors sm:px-2.5 ${
            isEditingActive
              ? 'bg-[#fc8019] text-[#111111]'
              : 'font-medium text-[#1d1d1f] hover:bg-black/[0.05]'
          }`}
        >
          <Pencil className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">{isEditingActive ? 'Done' : 'Edit'}</span>
        </button>

        <button
          type="button"
          onClick={onReplay}
          title="Replay motion"
          className="inline-flex h-8 items-center gap-1.5 rounded-[9px] px-2 text-xs font-medium text-[#1d1d1f] transition-colors hover:bg-black/[0.05] sm:px-2.5"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span className="hidden 2xl:inline">Replay</span>
        </button>

        <button
          type="button"
          onClick={onCopyTsx}
          className="inline-flex h-8 items-center gap-1.5 rounded-[9px] bg-[#1d1d1f] px-2.5 text-xs font-medium whitespace-nowrap text-white transition-colors hover:bg-black sm:px-3"
        >
          <Copy className="h-3.5 w-3.5" />
          <span>Copy TSX</span>
        </button>

        <button
          type="button"
          onClick={onOpenExport}
          title="Open React TSX & HTML Exporter"
          className="inline-flex h-8 items-center gap-1.5 rounded-[9px] border border-black/10 bg-white px-2 text-xs font-semibold whitespace-nowrap text-[#1d1d1f] transition-colors hover:bg-black/[0.04] sm:px-2.5"
        >
          <Code2 className="h-3.5 w-3.5" />
          <span className="hidden md:inline">Export</span>
        </button>
      </div>
    </div>
  );
};

