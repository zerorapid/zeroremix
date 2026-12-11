import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Code2,
  Copy,
  Layers,
  Plus,
  Search,
  Sparkles,
  Trash2,
} from '../icons/AnimatedIcons';
import { LAYOUTS } from '../../data/layouts';
import { COMPOSER_RECIPES, LAYOUT_VARIANTS } from '../../data/variants';
import type {
  ActiveModalType,
  ComposerItem,
  LightboxState,
  VariantIndex,
  ViewportWidth,
} from '../../types/studio';
import { LAYOUT_COMPONENTS } from '../layouts/LayoutCard';

interface PageComposerProps {
  items: ComposerItem[];
  onAddItem: (layoutId: string, variant?: VariantIndex) => void;
  onRemoveItem: (uid: string) => void;
  onMoveItem: (uid: string, direction: -1 | 1) => void;
  onDuplicateItem: (uid: string) => void;
  onVariantChange: (uid: string, variant: VariantIndex) => void;
  onApplyRecipe: (recipeId: string) => void;
  onClearAll: () => void;
  onExportFullPage: (stageEl: HTMLDivElement | null) => void;
  previewViewport: ViewportWidth;
  isDarkStage: boolean;
  isEditing: boolean;
  kineticEnabled: boolean;
  motionEnabled: boolean;
  customImages: Record<string, string>;
  universalImage: string | null;
  onImageChange: (slotId: string, dataUrl: string) => void;
  onToast: (msg: string) => void;
  onOpenModal: (modal: ActiveModalType, lb?: LightboxState) => void;
  onShowCookie: () => void;
}

const LAYOUT_BY_ID = new Map(LAYOUTS.map((l) => [l.id, l]));

export const PageComposer: React.FC<PageComposerProps> = ({
  items,
  onAddItem,
  onRemoveItem,
  onMoveItem,
  onDuplicateItem,
  onVariantChange,
  onApplyRecipe,
  onClearAll,
  onExportFullPage,
  previewViewport,
  isDarkStage,
  isEditing,
  kineticEnabled,
  motionEnabled,
  customImages,
  universalImage,
  onImageChange,
  onToast,
  onOpenModal,
  onShowCookie,
}) => {
  const composerStageRef = useRef<HTMLDivElement>(null);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [pickerQuery, setPickerQuery] = useState('');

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

  useEffect(() => {
    const stage = composerStageRef.current;
    if (!stage) return;
    const selector = 'h1, h2, h3, h4, p, blockquote, td, th, summary';
    stage.querySelectorAll<HTMLElement>(selector).forEach((el) => {
      if (isEditing) el.setAttribute('contenteditable', 'true');
      else el.removeAttribute('contenteditable');
    });
  }, [isEditing, items]);

  const filteredLayouts = useMemo(() => {
    const q = pickerQuery.trim().toLowerCase();
    if (!q) return LAYOUTS;
    return LAYOUTS.filter((l) =>
      `${l.numberLabel} ${l.name} ${l.category}`.toLowerCase().includes(q)
    );
  }, [pickerQuery]);

  const isFramedViewport = previewViewport !== '100%';

  return (
    <div className="space-y-5 px-3 pt-4 sm:px-4 lg:px-7">
      {/* Top Composer Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[18px] border border-black/[0.08] bg-white p-4 shadow-[0_2px_10px_rgba(0,0,0,0.03)]">
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[10px] bg-[#fc8019] text-[#111111]">
            <Layers className="h-4.5 w-4.5" />
          </span>
          <div>
            <h1 className="text-[17px] font-bold tracking-tight text-[#1d1d1f]">
              Page Composer
            </h1>
            <p className="text-xs text-[#6e6e73] tabular-nums">
              {items.length} section{items.length === 1 ? '' : 's'} stacked · Live preview
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Starter Recipes */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="hidden items-center gap-1 text-[11px] font-semibold text-[#6e6e73] sm:inline-flex">
              <Sparkles className="h-3 w-3 text-[#fc8019]" />
              Presets:
            </span>
            {COMPOSER_RECIPES.map((rec) => (
              <button
                key={rec.id}
                type="button"
                title={rec.description}
                onClick={() => onApplyRecipe(rec.id)}
                className="h-8 rounded-full border border-black/10 bg-[#f5f5f7] px-3 text-xs font-medium text-[#1d1d1f] transition-colors hover:border-[#fc8019] hover:bg-[#fff5ec]"
              >
                {rec.name}
              </button>
            ))}
          </div>

          <button
            type="button"
            disabled={items.length === 0}
            onClick={() => onExportFullPage(composerStageRef.current)}
            className="inline-flex h-8.5 items-center gap-1.5 rounded-[10px] bg-[#fc8019] px-3.5 text-xs font-bold text-[#111111] shadow-2xs transition-all hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Code2 className="h-3.5 w-3.5" />
            <span>Export Full Page</span>
          </button>
        </div>
      </div>

      {/* Main Two-Column Composer Workspace */}
      <div className="grid items-start gap-5 xl:grid-cols-[316px_1fr]">
        {/* Left Section Stack Panel */}
        <aside
          aria-label="Page section stack"
          className="rounded-[18px] border border-black/[0.08] bg-white p-3.5 shadow-[0_2px_10px_rgba(0,0,0,0.03)] xl:sticky xl:top-[126px] xl:max-h-[calc(100vh-146px)] xl:overflow-y-auto"
        >
          <div className="mb-3 flex items-center justify-between gap-2 px-1">
            <span className="text-[11px] font-semibold tracking-wider text-[#6e6e73] uppercase">
              Page Stack ({items.length})
            </span>
            <div className="flex items-center gap-1.5">
              {items.length > 0 && (
                <button
                  type="button"
                  onClick={onClearAll}
                  className="rounded-md px-2 py-1 text-[11px] font-medium text-[#6e6e73] hover:bg-black/[0.05] hover:text-[#1d1d1f]"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={() => setPickerOpen((v) => !v)}
                className="inline-flex h-7 items-center gap-1 rounded-[7px] bg-[#1d1d1f] px-2.5 text-[11px] font-semibold text-white hover:bg-black"
              >
                <Plus className="h-3 w-3" />
                <span>{pickerOpen ? 'Close' : 'Add section'}</span>
              </button>
            </div>
          </div>

          {/* Inline Add Section Picker */}
          {pickerOpen && (
            <div className="mb-3 rounded-xl border border-black/10 bg-[#f5f5f7] p-2.5">
              <div className="relative mb-2">
                <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#6e6e73]" />
                <input
                  type="text"
                  value={pickerQuery}
                  onChange={(e) => setPickerQuery(e.target.value)}
                  placeholder="Find layout (L1–L50)..."
                  aria-label="Find layout to add"
                  className="h-8 w-full rounded-lg border border-black/10 bg-white pr-2.5 pl-8 text-xs text-[#1d1d1f] focus:ring-2 focus:ring-[#fc8019]/50 focus:outline-none"
                />
              </div>
              <div className="max-h-52 space-y-1 overflow-y-auto pr-0.5">
                {filteredLayouts.map((l) => (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => onAddItem(l.id, 0)}
                    className="flex w-full items-center justify-between gap-2 rounded-lg bg-white px-2.5 py-1.5 text-left text-xs transition-colors hover:bg-[#fff5ec]"
                  >
                    <span className="truncate font-medium text-[#1d1d1f]">{l.name}</span>
                    <span className="shrink-0 text-[10.5px] font-semibold text-[#6e6e73] tabular-nums">
                      {l.numberLabel}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {items.length === 0 ? (
            <div className="rounded-xl border border-dashed border-black/15 px-4 py-8 text-center">
              <p className="mb-3 text-xs text-[#6e6e73]">
                No sections stacked yet. Pick a preset above or add any section from the catalog.
              </p>
              <button
                type="button"
                onClick={() => onApplyRecipe(COMPOSER_RECIPES[0].id)}
                className="rounded-full bg-[#fc8019] px-4 py-1.5 text-xs font-semibold text-[#111111]"
              >
                Load SaaS Launch preset
              </button>
            </div>
          ) : (
            <div className="space-y-2">
              {items.map((item, idx) => {
                const meta = LAYOUT_BY_ID.get(item.layoutId);
                if (!meta) return null;
                const variantNames = LAYOUT_VARIANTS[meta.id] ?? ['V1', 'V2', 'V3'];

                return (
                  <div
                    key={item.uid}
                    className="rounded-[12px] border border-black/[0.08] bg-[#fbfbfd] p-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-2">
                        <span className="inline-grid h-5 min-w-5 shrink-0 place-items-center rounded bg-black/[0.07] px-1 text-[10px] font-bold text-[#1d1d1f] tabular-nums">
                          {meta.numberLabel}
                        </span>
                        <span className="truncate text-xs font-semibold text-[#1d1d1f]">
                          {meta.name}
                        </span>
                      </div>

                      <div className="flex shrink-0 items-center gap-0.5">
                        <button
                          type="button"
                          disabled={idx === 0}
                          aria-label={`Move ${meta.name} up`}
                          onClick={() => onMoveItem(item.uid, -1)}
                          className="grid h-6 w-6 place-items-center rounded text-[#6e6e73] hover:bg-black/[0.06] hover:text-[#1d1d1f] disabled:opacity-25"
                        >
                          <ChevronUp className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          disabled={idx === items.length - 1}
                          aria-label={`Move ${meta.name} down`}
                          onClick={() => onMoveItem(item.uid, 1)}
                          className="grid h-6 w-6 place-items-center rounded text-[#6e6e73] hover:bg-black/[0.06] hover:text-[#1d1d1f] disabled:opacity-25"
                        >
                          <ChevronDown className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          aria-label={`Duplicate ${meta.name}`}
                          title="Duplicate section"
                          onClick={() => onDuplicateItem(item.uid)}
                          className="grid h-6 w-6 place-items-center rounded text-[#6e6e73] hover:bg-black/[0.06] hover:text-[#1d1d1f]"
                        >
                          <Copy className="h-3 w-3" />
                        </button>
                        <button
                          type="button"
                          aria-label={`Remove ${meta.name}`}
                          title="Remove section"
                          onClick={() => onRemoveItem(item.uid)}
                          className="grid h-6 w-6 place-items-center rounded text-[#6e6e73] hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </div>
                    </div>

                    {/* Variant Selector row inside composer */}
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <span className="truncate text-[11px] text-[#6e6e73]">
                        {variantNames[item.variant]}
                      </span>
                      <div className="inline-flex items-center gap-0.5 rounded-[7px] bg-black/[0.055] p-0.5">
                        {([0, 1, 2] as const).map((vIdx) => {
                          const active = item.variant === vIdx;
                          return (
                            <button
                              key={vIdx}
                              type="button"
                              title={variantNames[vIdx]}
                              onClick={() => onVariantChange(item.uid, vIdx)}
                              className={`h-5 rounded-[5px] px-1.5 text-[10px] font-semibold tabular-nums transition-colors ${
                                active
                                  ? 'bg-[#fc8019] text-[#111111]'
                                  : 'text-[#6e6e73] hover:text-[#1d1d1f]'
                              }`}
                            >
                              V{vIdx + 1}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </aside>

        {/* Right Live Edge-to-Edge Landing Page Preview */}
        <section
          aria-label="Composed landing page preview"
          className="overflow-hidden rounded-[20px] border border-black/[0.08] bg-white shadow-[0_8px_32px_rgba(0,0,0,0.05)]"
        >
          <div className={isFramedViewport ? 'bg-[#ececef]/80' : ''}>
            <div
              ref={composerStageRef}
              className={`zs-stage zs-spec is-visible @container mx-auto transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isDarkStage ? 'zs-stage-dark dark' : ''
              } ${isEditing ? 'zs-editing' : ''} ${
                isFramedViewport ? 'border-x border-black/10 shadow-[0_0_24px_rgba(0,0,0,0.04)]' : ''
              }`}
              style={{ width: 'min(100%, var(--zs-preview-w, 100%))' }}
            >
              {items.length === 0 ? (
                <div className="px-6 py-24 text-center">
                  <h2 className="mb-2 text-lg font-bold">Empty landing page</h2>
                  <p className="mx-auto max-w-md text-sm">
                    Add sections from the left panel or apply a curated recipe to assemble a
                    complete multi-section page.
                  </p>
                </div>
              ) : (
                items.map((item) => {
                  const Component = LAYOUT_COMPONENTS[item.layoutId];
                  if (!Component) return null;
                  return (
                    <div key={item.uid} className="zs-stage-inner">
                      <Component
                        layoutId={item.layoutId}
                        variant={item.variant}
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
                  );
                })
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
