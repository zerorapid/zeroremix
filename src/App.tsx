import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { IconMotionContext } from './components/icons/AnimatedIcons';
import { LayoutCard } from './components/layouts/LayoutCard';
import { ActiveDock } from './components/studio/ActiveDock';
import { ExportModal, type ExportTarget } from './components/studio/ExportModal';
import { InlineEditToolbar } from './components/studio/InlineEditToolbar';
import { InspectorDrawer } from './components/studio/InspectorDrawer';
import { PageComposer } from './components/studio/PageComposer';
import { Sidebar } from './components/studio/Sidebar';
import { StudioOverlays } from './components/studio/StudioOverlays';
import { TopToolbar } from './components/studio/TopToolbar';
import { LAYOUTS } from './data/layouts';
import { COMPOSER_RECIPES, LAYOUT_VARIANTS } from './data/variants';
import type {
  ActiveModalType,
  AnimationType,
  AuditIssue,
  ComposerItem,
  DesignTokens,
  GoalKey,
  LightboxState,
  VariantIndex,
  ViewportWidth,
} from './types/studio';
import { computeAccessiblePalette, DEFAULT_TOKENS } from './utils/color';
import {
  buildReactTsx,
  buildTokenCssBlock,
  toPascalCaseComponentName,
} from './utils/exporter';

function makeUid(): string {
  return `sec-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

export default function App() {
  const [tokens, setTokens] = useState<DesignTokens>(DEFAULT_TOKENS);
  const [studioMode, setStudioMode] = useState<'catalog' | 'composer'>('catalog');
  const [activeGoal, setActiveGoal] = useState<GoalKey>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewportWidth, setViewportWidth] = useState<ViewportWidth>('100%');
  const [focusMode, setFocusMode] = useState(false);
  const [inspectorOpen, setInspectorOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const [editAll, setEditAll] = useState(false);
  const [editingIds, setEditingIds] = useState<Set<string>>(() => new Set());
  const [globalAnimation, setGlobalAnimation] = useState<'' | AnimationType>('');
  const [replayNonces, setReplayNonces] = useState<Record<string, number>>({});
  const [customImages, setCustomImages] = useState<Record<string, string>>({});
  const [universalImage, setUniversalImage] = useState<string | null>(null);

  const [layoutVariants, setLayoutVariants] = useState<Record<string, VariantIndex>>({});
  const [composerItems, setComposerItems] = useState<ComposerItem[]>(() =>
    COMPOSER_RECIPES[0].items.map((item) => ({
      uid: makeUid(),
      layoutId: item.layoutId,
      variant: item.variant,
    }))
  );

  const [activeLayoutId, setActiveLayoutId] = useState<string>(LAYOUTS[0].id);
  const [activeModal, setActiveModal] = useState<ActiveModalType>(null);
  const [exportTarget, setExportTarget] = useState<ExportTarget | null>(null);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const [showCookieBanner, setShowCookieBanner] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [auditResults, setAuditResults] = useState<AuditIssue[] | null>(null);

  const toastTimerRef = useRef<number | null>(null);
  const stageRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const cardRefs = useRef<Record<string, HTMLElement | null>>({});
  const multiFileInputRef = useRef<HTMLInputElement>(null);
  const universalFileInputRef = useRef<HTMLInputElement>(null);

  const palette = useMemo(() => computeAccessiblePalette(tokens), [tokens]);

  // Sync live CSS variables onto :root so stages, Page Composer, dark surfaces & modals stay unified
  useEffect(() => {
    const root = document.documentElement.style;
    root.setProperty('--zs-fd', `'${tokens.headingFont}'`);
    root.setProperty('--zs-fb', `'${tokens.bodyFont}'`);
    root.setProperty('--zs-accent', tokens.accentColor);
    root.setProperty('--zs-safe-accent', palette.safeAccent);
    root.setProperty('--zs-accent-text', palette.safeAccentText);
    root.setProperty('--zs-on-accent', palette.onAccent);
    root.setProperty('--zs-fg', palette.fg);
    root.setProperty('--zs-bg', palette.bg);
    root.setProperty('--zs-muted', palette.muted);
    root.setProperty('--zs-border', palette.border);
    root.setProperty('--zs-soft', palette.soft);
    root.setProperty('--zs-tint', palette.tint);
    root.setProperty('--zs-tint-ink', palette.tintInk);
    root.setProperty('--zs-ph', palette.placeholder);
    root.setProperty('--zs-space', `${tokens.sectionSpacing}px`);
    root.setProperty('--zs-radius', `${tokens.cornerRadius}px`);
    root.setProperty('--zs-control-r', `${Math.max(6, Math.round(tokens.cornerRadius * 0.5))}px`);
    root.setProperty('--zs-pad', `${tokens.cardPadding}px`);
    root.setProperty('--zs-gap', `${tokens.gridGap}px`);
    root.setProperty('--zs-dur', `${tokens.motionDuration}ms`);
    root.setProperty('--zs-preview-w', viewportWidth);
  }, [tokens, palette, viewportWidth]);

  useEffect(() => {
    document.body.classList.toggle('zs-nomo', !tokens.sectionAnimations);
  }, [tokens.sectionAnimations]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMessage(null), 2200);
  }, []);

  const visibleLayouts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return LAYOUTS.filter((layout) => {
      const goalMatch = activeGoal === 'all' || layout.goal === activeGoal;
      const queryMatch =
        !q ||
        `${layout.name} ${layout.category} ${layout.description} ${layout.numberLabel}`
          .toLowerCase()
          .includes(q);
      return goalMatch && queryMatch;
    });
  }, [activeGoal, searchQuery]);

  const visibleIds = useMemo(() => new Set(visibleLayouts.map((l) => l.id)), [visibleLayouts]);
  const composerLayoutIds = useMemo(
    () => new Set(composerItems.map((c) => c.layoutId)),
    [composerItems]
  );

  useEffect(() => {
    if (studioMode !== 'catalog' || !visibleLayouts.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target.id) {
            setActiveLayoutId(entry.target.id);
          }
        });
      },
      { rootMargin: '-32% 0px -55% 0px' }
    );
    visibleLayouts.forEach((l) => {
      const el = cardRefs.current[l.id];
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [visibleLayouts, studioMode]);

  const activeLayout = useMemo(
    () =>
      visibleLayouts.find((l) => l.id === activeLayoutId) ??
      visibleLayouts[0] ??
      LAYOUTS[0],
    [visibleLayouts, activeLayoutId]
  );

  const registerStageRef = useCallback((id: string, el: HTMLDivElement | null) => {
    stageRefs.current[id] = el;
  }, []);

  const registerCardRef = useCallback((id: string, el: HTMLElement | null) => {
    cardRefs.current[id] = el;
  }, []);

  const handleVariantChange = useCallback((layoutId: string, variant: VariantIndex) => {
    setLayoutVariants((prev) => ({ ...prev, [layoutId]: variant }));
  }, []);

  const handleAddToComposer = useCallback(
    (layoutId: string, variant?: VariantIndex) => {
      const resolvedVar = variant ?? layoutVariants[layoutId] ?? 0;
      const meta = LAYOUTS.find((l) => l.id === layoutId);
      const varName = (LAYOUT_VARIANTS[layoutId] ?? [])[resolvedVar] ?? `V${resolvedVar + 1}`;
      setComposerItems((prev) => [
        ...prev,
        { uid: makeUid(), layoutId, variant: resolvedVar },
      ]);
      showToast(`Added ${meta?.name ?? layoutId} (${varName}) to Page Composer`);
    },
    [layoutVariants, showToast]
  );

  const handleRemoveComposerItem = useCallback((uid: string) => {
    setComposerItems((prev) => prev.filter((item) => item.uid !== uid));
  }, []);

  const handleMoveComposerItem = useCallback((uid: string, direction: -1 | 1) => {
    setComposerItems((prev) => {
      const idx = prev.findIndex((x) => x.uid === uid);
      if (idx === -1) return prev;
      const targetIdx = idx + direction;
      if (targetIdx < 0 || targetIdx >= prev.length) return prev;
      const next = [...prev];
      const [moved] = next.splice(idx, 1);
      next.splice(targetIdx, 0, moved);
      return next;
    });
  }, []);

  const handleDuplicateComposerItem = useCallback(
    (uid: string) => {
      setComposerItems((prev) => {
        const idx = prev.findIndex((x) => x.uid === uid);
        if (idx === -1) return prev;
        const copy: ComposerItem = { ...prev[idx], uid: makeUid() };
        const next = [...prev];
        next.splice(idx + 1, 0, copy);
        return next;
      });
      showToast('Section duplicated');
    },
    [showToast]
  );

  const handleComposerVariantChange = useCallback((uid: string, variant: VariantIndex) => {
    setComposerItems((prev) =>
      prev.map((item) => (item.uid === uid ? { ...item, variant } : item))
    );
  }, []);

  const handleApplyRecipe = useCallback(
    (recipeId: string) => {
      const recipe = COMPOSER_RECIPES.find((r) => r.id === recipeId);
      if (!recipe) return;
      setComposerItems(
        recipe.items.map((it) => ({
          uid: makeUid(),
          layoutId: it.layoutId,
          variant: it.variant,
        }))
      );
      showToast(`Loaded "${recipe.name}" recipe`);
    },
    [showToast]
  );

  const handleImageChange = useCallback(
    (slotId: string, dataUrl: string) => {
      setCustomImages((prev) => {
        if (!dataUrl) {
          if (universalImage) {
            return { ...prev, [slotId]: '' };
          }
          const next = { ...prev };
          delete next[slotId];
          return next;
        }
        return { ...prev, [slotId]: dataUrl };
      });
      showToast(dataUrl ? 'Image updated' : 'Image cleared');
    },
    [showToast, universalImage]
  );

  const handleUniversalImageSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setUniversalImage(reader.result);
        setCustomImages({});
        showToast('Applied single image across all 50 layouts');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleClearAllImages = useCallback(() => {
    setUniversalImage(null);
    setCustomImages({});
    showToast('All uploaded images cleared');
  }, [showToast]);

  const handleBatchImagesSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    e.target.value = '';
    if (!files.length || !activeLayout) return;

    const stage = stageRefs.current[activeLayout.id];
    const slotPrefixMap: Record<string, string[]> = {
      L2: ['L2-hero'],
      L4: ['L4-overlay'],
      L10: ['L10-img'],
      L11: ['L11-img'],
      L13: ['L13-s-1', 'L13-s-2', 'L13-s-3', 'L13-s-4', 'L13-s-5', 'L13-s-6', 'L13-s-7'],
      L14: ['L14-av-0', 'L14-av-1', 'L14-av-2'],
      L15: ['L15-b1', 'L15-b2', 'L15-b3', 'L15-b4', 'L15-b5', 'L15-b6'],
      L16: ['L16-tab-0', 'L16-tab-1', 'L16-tab-2'],
      L17: ['L17-vt-0', 'L17-vt-1', 'L17-vt-2'],
      L20: ['L20-t-0', 'L20-t-1', 'L20-t-2', 'L20-t-3'],
      L21: ['L21-a-0', 'L21-a-1', 'L21-a-2'],
      L22: ['L22-g-1', 'L22-g-2', 'L22-g-3', 'L22-g-4', 'L22-g-5', 'L22-g-6', 'L22-g-7', 'L22-g-8'],
      L26: ['L26-vid'],
      L27: ['L27-av-0', 'L27-av-1', 'L27-av-2'],
      L28: ['L28-after', 'L28-before'],
      L29: ['L29-p-1', 'L29-p-2', 'L29-p-3', 'L29-p-4', 'L29-p-5', 'L29-p-6', 'L29-p-7', 'L29-p-8'],
      L31: ['L31-map'],
      L32: ['L32-phone'],
      L34: ['L34-c-1', 'L34-c-2', 'L34-c-3', 'L34-c-4', 'L34-c-5', 'L34-c-6', 'L34-c-7', 'L34-c-8', 'L34-c-9'],
      L45: ['L45-case'],
      L49: ['L49-sp-0', 'L49-sp-1', 'L49-sp-2'],
    };

    const targetSlots = slotPrefixMap[activeLayout.id];
    if (!targetSlots || !stage) {
      showToast('No image slots in this layout');
      return;
    }

    files.slice(0, targetSlots.length).forEach((file, idx) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setCustomImages((prev) => ({ ...prev, [targetSlots[idx]]: reader.result as string }));
        }
      };
      reader.readAsDataURL(file);
    });
    showToast(`Applied ${Math.min(files.length, targetSlots.length)} image(s)`);
  };

  const copyText = async (text: string, successLabel: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successLabel);
    } catch {
      showToast('Clipboard access unavailable');
    }
  };

  const handleOpenLayoutExport = useCallback((layoutId: string) => {
    const layout = LAYOUTS.find((l) => l.id === layoutId);
    const stage = stageRefs.current[layoutId];
    if (!layout || !stage) return;
    setExportTarget({
      title: `${layout.numberLabel} · ${layout.name}`,
      subtitle: 'Single-section typed React TSX component & standalone HTML bundle',
      slug: `${layout.id.toLowerCase()}-section`,
      componentBaseName: toPascalCaseComponentName(layout.name),
      elements: [stage],
    });
  }, []);

  const handleCopyActiveTsx = () => {
    if (!activeLayout) return;
    const stage = stageRefs.current[activeLayout.id] ?? null;
    if (!stage) return;
    const tsx = buildReactTsx(
      toPascalCaseComponentName(activeLayout.name),
      stage,
      tokens,
      palette
    );
    copyText(tsx, `React TSX copied (${activeLayout.numberLabel})`);
  };

  const handleExportComposedPage = useCallback(
    (stageEl: HTMLDivElement | null) => {
      if (!stageEl) return;
      setExportTarget({
        title: `Composed Landing Page (${composerItems.length} sections)`,
        subtitle: 'Full multi-section page with calibrated design tokens and responsive containers',
        slug: 'landing-page',
        componentBaseName: 'ComposedLandingPage',
        elements: [stageEl],
      });
    },
    [composerItems.length]
  );

  const handleJumpToLayout = (id: string) => {
    setStudioMode('catalog');
    setActiveLayoutId(id);
    window.setTimeout(() => {
      const el = cardRefs.current[id];
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 30);
  };

  const handleRunAudit = () => {
    const results: AuditIssue[] = [];
    visibleLayouts.forEach((layout) => {
      const stage = stageRefs.current[layout.id];
      if (!stage) return;

      let hasIssue = false;
      if (stage.scrollWidth > stage.clientWidth + 2) {
        hasIssue = true;
        results.push({
          layoutId: layout.id,
          layoutNumber: layout.numberLabel,
          layoutName: layout.name,
          severity: 'warn',
          message: `Horizontal overflow (${stage.scrollWidth}px > ${stage.clientWidth}px)`,
        });
      }

      const controls = stage.querySelectorAll<HTMLElement>('button, input, select, textarea');
      controls.forEach((ctrl) => {
        const r = ctrl.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) return;
        if (ctrl.getAttribute('type') === 'range') return;
        if ((r.width < 24 || r.height < 24) && r.width > 10) {
          hasIssue = true;
          results.push({
            layoutId: layout.id,
            layoutNumber: layout.numberLabel,
            layoutName: layout.name,
            severity: 'warn',
            message: `Small control target (${Math.round(r.width)}×${Math.round(r.height)}px)`,
          });
        }
      });

      if (!hasIssue) {
        results.push({
          layoutId: layout.id,
          layoutNumber: layout.numberLabel,
          layoutName: layout.name,
          severity: 'pass',
          message: 'Passed overflow & target checks',
        });
      }
    });
    setAuditResults(results);
  };

  const isEditingActive = activeLayout ? editAll || editingIds.has(activeLayout.id) : false;
  const anyEditing = editAll || editingIds.size > 0;
  const hasAnyImages =
    Boolean(universalImage) || Object.values(customImages).some((val) => Boolean(val));

  return (
    <MotionConfig reducedMotion={tokens.sectionAnimations ? 'user' : 'always'}>
      <IconMotionContext.Provider
        value={{ enabled: tokens.sectionAnimations, mode: tokens.iconMotion }}
      >
        <div
          className={`min-h-screen bg-[#f5f5f7] text-[#1d1d1f] lg:flex ${
            inspectorOpen ? 'lg:pr-[344px]' : ''
          }`}
        >
          <input
            ref={multiFileInputRef}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={handleBatchImagesSelected}
          />
          <input
            ref={universalFileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleUniversalImageSelected}
          />

          <InlineEditToolbar
            active={anyEditing}
            onFinishEditing={() => {
              setEditAll(false);
              setEditingIds(new Set());
              showToast('Finished editing copy');
            }}
          />

          {studioMode === 'catalog' && (
            <Sidebar
              layouts={LAYOUTS}
              visibleIds={visibleIds}
              activeId={activeLayout?.id ?? 'L1'}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              mobileOpen={mobileNavOpen}
              onCloseMobile={() => setMobileNavOpen(false)}
              onSelectLayout={handleJumpToLayout}
              hidden={focusMode}
            />
          )}

          <div className="min-w-0 flex-1 pb-16">
            <TopToolbar
              studioMode={studioMode}
              onStudioModeChange={setStudioMode}
              composerCount={composerItems.length}
              activeGoal={activeGoal}
              onGoalChange={setActiveGoal}
              visibleCount={visibleLayouts.length}
              totalCount={LAYOUTS.length}
              viewportWidth={viewportWidth}
              onViewportWidthChange={setViewportWidth}
              currentBgHex={tokens.backgroundColor}
              onSelectSurfaceMode={(bg, text, label) => {
                setTokens((prev) => ({ ...prev, backgroundColor: bg, textColor: text }));
                showToast(`${label} surface active`);
              }}
              focusMode={focusMode}
              onToggleFocus={() => setFocusMode((f) => !f)}
              editAll={editAll}
              onToggleEditAll={() => setEditAll((e) => !e)}
              inspectorOpen={inspectorOpen}
              onToggleInspector={() => setInspectorOpen((o) => !o)}
              onOpenMobileNav={() => setMobileNavOpen(true)}
            />

            {studioMode === 'catalog' ? (
              <>
                <ActiveDock
                  activeLayout={activeLayout}
                  inComposer={Boolean(activeLayout && composerLayoutIds.has(activeLayout.id))}
                  onAddToComposer={() => {
                    if (activeLayout) handleAddToComposer(activeLayout.id);
                  }}
                  globalAnimation={globalAnimation}
                  onGlobalAnimationChange={(anim) => {
                    setGlobalAnimation(anim);
                    if (activeLayout) {
                      setReplayNonces((prev) => ({
                        ...prev,
                        [activeLayout.id]: (prev[activeLayout.id] ?? 0) + 1,
                      }));
                    }
                    showToast(
                      anim ? `All layouts: ${anim}` : 'Using each layout’s default animation'
                    );
                  }}
                  cornerRadius={tokens.cornerRadius}
                  onCornerRadiusChange={(r) => setTokens((t) => ({ ...t, cornerRadius: r }))}
                  isEditingActive={isEditingActive}
                  hasUniversalImage={Boolean(universalImage)}
                  onTriggerUniversalImage={() => universalFileInputRef.current?.click()}
                  onTriggerImages={() => multiFileInputRef.current?.click()}
                  onToggleEdit={() => {
                    if (!activeLayout) return;
                    setEditingIds((prev) => {
                      const next = new Set(prev);
                      if (next.has(activeLayout.id)) next.delete(activeLayout.id);
                      else next.add(activeLayout.id);
                      return next;
                    });
                  }}
                  onReplay={() => {
                    if (!activeLayout) return;
                    setReplayNonces((prev) => ({
                      ...prev,
                      [activeLayout.id]: (prev[activeLayout.id] ?? 0) + 1,
                    }));
                  }}
                  onCopyTsx={handleCopyActiveTsx}
                  onOpenExport={() => {
                    if (activeLayout) handleOpenLayoutExport(activeLayout.id);
                  }}
                />

                {!focusMode && (
                  <section className="px-3 pt-5 pb-4 sm:px-4 sm:pt-6 sm:pb-5 lg:px-7">
                    <h1 className="mb-1.5 text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.08] font-bold tracking-tight text-[#1d1d1f]">
                      Homepage Layout System
                    </h1>
                    <p className="max-w-2xl text-[14.5px] text-[#6e6e73] sm:text-[15px]">
                      Fifty precision sections with three curated variations each, calibrated for
                      Light, OLED Black, and Apple Slate surfaces. Stack sections in Page Composer
                      or export typed React TSX and standalone HTML.
                    </p>
                  </section>
                )}

                <main className="space-y-5 px-3 pt-2 sm:space-y-6 sm:px-4 lg:px-7">
                  {visibleLayouts.length === 0 ? (
                    <div className="rounded-[20px] border border-black/[0.08] bg-white px-6 py-16 text-center">
                      <h2 className="mb-2 text-lg font-bold text-[#1d1d1f]">
                        No layouts match your filter
                      </h2>
                      <p className="mx-auto mb-5 max-w-md text-sm text-[#6e6e73]">
                        Try clearing your search term or switching back to all layout categories.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveGoal('all');
                          setSearchQuery('');
                        }}
                        className="rounded-full bg-[#1d1d1f] px-5 py-2 text-xs font-semibold text-white hover:bg-black"
                      >
                        Reset filters
                      </button>
                    </div>
                  ) : (
                    visibleLayouts.map((layout) => (
                      <LayoutCard
                        key={layout.id}
                        layout={layout}
                        variant={layoutVariants[layout.id] ?? 0}
                        onVariantChange={handleVariantChange}
                        inComposer={composerLayoutIds.has(layout.id)}
                        onAddToComposer={handleAddToComposer}
                        effectiveAnimation={globalAnimation || layout.defaultAnimation}
                        replayNonce={replayNonces[layout.id] ?? 0}
                        layeredMotion={tokens.layeredMotion}
                        textMotion={tokens.textMotion}
                        iconMotion={tokens.iconMotion}
                        imageMotion={tokens.imageMotion}
                        motionDuration={tokens.motionDuration}
                        isEditing={editAll || editingIds.has(layout.id)}
                        kineticEnabled={tokens.kineticTypography}
                        motionEnabled={tokens.sectionAnimations}
                        customImages={customImages}
                        universalImage={universalImage}
                        previewViewport={viewportWidth}
                        isDarkStage={palette.isDark}
                        onImageChange={handleImageChange}
                        onToast={showToast}
                        onOpenModal={(modal, lb) => {
                          setActiveModal(modal);
                          if (lb) setLightbox(lb);
                        }}
                        onShowCookie={() => setShowCookieBanner(true)}
                        onOpenExport={handleOpenLayoutExport}
                        registerStageRef={registerStageRef}
                        registerCardRef={registerCardRef}
                      />
                    ))
                  )}
                </main>
              </>
            ) : (
              <PageComposer
                items={composerItems}
                onAddItem={handleAddToComposer}
                onRemoveItem={handleRemoveComposerItem}
                onMoveItem={handleMoveComposerItem}
                onDuplicateItem={handleDuplicateComposerItem}
                onVariantChange={handleComposerVariantChange}
                onApplyRecipe={handleApplyRecipe}
                onClearAll={() => {
                  setComposerItems([]);
                  showToast('Cleared Page Composer');
                }}
                onExportFullPage={handleExportComposedPage}
                previewViewport={viewportWidth}
                isDarkStage={palette.isDark}
                isEditing={editAll}
                kineticEnabled={tokens.kineticTypography}
                motionEnabled={tokens.sectionAnimations}
                customImages={customImages}
                universalImage={universalImage}
                onImageChange={handleImageChange}
                onToast={showToast}
                onOpenModal={(modal, lb) => {
                  setActiveModal(modal);
                  if (lb) setLightbox(lb);
                }}
                onShowCookie={() => setShowCookieBanner(true)}
              />
            )}
          </div>

          <InspectorDrawer
            open={inspectorOpen}
            onClose={() => setInspectorOpen(false)}
            tokens={tokens}
            palette={palette}
            onUpdateTokens={(patch) => setTokens((prev) => ({ ...prev, ...patch }))}
            universalImage={universalImage}
            hasAnyImages={hasAnyImages}
            onTriggerUniversalImage={() => universalFileInputRef.current?.click()}
            onClearAllImages={handleClearAllImages}
            onReset={() => {
              setTokens(DEFAULT_TOKENS);
              setGlobalAnimation('');
              setAuditResults(null);
              showToast('Tokens reset to defaults');
            }}
            onCopyTokens={() => copyText(buildTokenCssBlock(tokens, palette), 'CSS tokens copied')}
            onRunAudit={handleRunAudit}
            auditResults={auditResults}
            onJumpToLayout={(id) => {
              handleJumpToLayout(id);
            }}
          />

          <ExportModal
            target={exportTarget}
            onClose={() => setExportTarget(null)}
            tokens={tokens}
            palette={palette}
            onToast={showToast}
          />

          <StudioOverlays
            activeModal={activeModal}
            lightbox={lightbox}
            onCloseModal={() => setActiveModal(null)}
            onLightboxChange={(nextIdx) =>
              setLightbox((prev) => (prev ? { ...prev, index: nextIdx } : null))
            }
            toastMessage={toastMessage}
            showCookieBanner={showCookieBanner}
            onCloseCookieBanner={() => setShowCookieBanner(false)}
            onToast={showToast}
          />
        </div>
      </IconMotionContext.Provider>
    </MotionConfig>
  );
}
