import React, { useEffect } from 'react';
import {
  CheckCircle2,
  Copy,
  Image,
  Images,
  RotateCcw,
  ShieldCheck,
  Trash2,
  TriangleAlert,
  X,
} from '../icons/AnimatedIcons';
import type {
  AuditIssue,
  ComputedPalette,
  DesignTokens,
  IconMotionType,
  ImageMotionType,
  TextMotionType,
} from '../../types/studio';
import { COLOR_PRESETS, FONT_OPTIONS } from '../../utils/color';
import { AppleColorPicker, AppleSelect, AppleSwitch } from './AppleControls';

interface InspectorDrawerProps {
  open: boolean;
  onClose: () => void;
  tokens: DesignTokens;
  palette: ComputedPalette;
  onUpdateTokens: (patch: Partial<DesignTokens>) => void;
  universalImage: string | null;
  hasAnyImages: boolean;
  onTriggerUniversalImage: () => void;
  onClearAllImages: () => void;
  onReset: () => void;
  onCopyTokens: () => void;
  onRunAudit: () => void;
  auditResults: AuditIssue[] | null;
  onJumpToLayout: (layoutId: string) => void;
}

export const InspectorDrawer: React.FC<InspectorDrawerProps> = ({
  open,
  onClose,
  tokens,
  palette,
  onUpdateTokens,
  universalImage,
  hasAnyImages,
  onTriggerUniversalImage,
  onClearAllImages,
  onReset,
  onCopyTokens,
  onRunAudit,
  auditResults,
  onJumpToLayout,
}) => {
  const fontOptions = FONT_OPTIONS.map((f) => ({ value: f, label: f, fontFamily: f }));

  useEffect(() => {
    const fonts = Array.from(new Set([tokens.headingFont, tokens.bodyFont])).filter(Boolean);
    if (!fonts.length) return;
    const id = 'zerostudio-dynamic-gfonts';
    let link = document.getElementById(id) as HTMLLinkElement | null;
    if (!link) {
      link = document.createElement('link');
      link.id = id;
      link.rel = 'stylesheet';
      document.head.appendChild(link);
    }
    const query = fonts
      .map((f) => `family=${encodeURIComponent(f)}:wght@400;500;600;700;800`)
      .join('&');
    link.href = `https://fonts.googleapis.com/css2?${query}&display=swap`;
  }, [tokens.headingFont, tokens.bodyFont]);

  const textMotionOptions: { value: TextMotionType; label: string }[] = [
    { value: 'rise', label: 'Word reveal' },
    { value: 'fade', label: 'Soft fade' },
    { value: 'none', label: 'None' },
  ];

  const iconMotionOptions: { value: IconMotionType; label: string }[] = [
    { value: 'pop', label: 'Soft pop' },
    { value: 'turn', label: 'Gentle turn' },
    { value: 'none', label: 'None' },
  ];

  const imageMotionOptions: { value: ImageMotionType; label: string }[] = [
    { value: 'zoom', label: 'Soft zoom' },
    { value: 'rise', label: 'Rise' },
    { value: 'none', label: 'None' },
  ];

  const issueCount = auditResults?.filter((a) => a.severity === 'warn').length ?? 0;

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/25 backdrop-blur-[2px] lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      <aside
        aria-label="Design inspector"
        className={`fixed top-3 right-3 bottom-3 z-50 flex w-[min(332px,calc(100vw-24px))] flex-col rounded-[22px] border border-black/12 bg-white/92 text-[#1d1d1f] shadow-[0_24px_64px_rgba(0,0,0,0.18)] backdrop-blur-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open ? 'translate-x-0' : 'pointer-events-none translate-x-[115%]'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-black/8 px-5 py-3.5">
          <h2 className="text-[15px] font-bold tracking-tight">Customize</h2>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onReset}
              title="Reset all tokens"
              className="inline-flex h-7 items-center gap-1 rounded-lg px-2 text-xs font-medium text-[#55555b] hover:bg-black/5 hover:text-[#1d1d1f]"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Reset</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-7 items-center gap-1 rounded-lg bg-[#1d1d1f] px-2.5 text-xs font-medium text-white hover:bg-black"
            >
              <X className="h-3 w-3" />
              <span>Done</span>
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 space-y-6 overflow-y-auto px-5 py-4">
          {/* Universal Single Image */}
          <section>
            <h3 className="mb-2.5 text-[11px] font-semibold tracking-wider text-[#55555b] uppercase">
              Universal Image
            </h3>
            <div className="flex items-center gap-3 rounded-xl border border-black/8 bg-[#f5f5f7] p-2.5">
              <div
                style={
                  universalImage
                    ? {
                        backgroundImage: `url("${universalImage}")`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                      }
                    : undefined
                }
                className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-lg border border-black/10 bg-white text-[#6e6e73]"
              >
                {!universalImage && <Image className="h-4.5 w-4.5" />}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-semibold text-[#1d1d1f]">
                  {universalImage ? 'Applied across all 50 layouts' : 'One photo everywhere'}
                </p>
                <div className="mt-1.5 flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={onTriggerUniversalImage}
                    className="inline-flex h-7 items-center gap-1 rounded-md bg-[#fc8019] px-2.5 text-[11px] font-semibold text-[#111111] hover:brightness-95"
                  >
                    <Images className="h-3 w-3" />
                    <span>{universalImage ? 'Replace' : 'Upload image'}</span>
                  </button>
                  {hasAnyImages && (
                    <button
                      type="button"
                      onClick={onClearAllImages}
                      aria-label="Clear all uploaded images"
                      title="Clear all images"
                      className="inline-flex h-7 items-center gap-1 rounded-md border border-black/10 bg-white px-2 text-[11px] font-medium text-[#55555b] hover:text-[#1d1d1f]"
                    >
                      <Trash2 className="h-3 w-3" />
                      <span>Clear</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* Typography */}
          <section>
            <h3 className="mb-2.5 text-[11px] font-semibold tracking-wider text-[#55555b] uppercase">
              Typography
            </h3>
            <div className="space-y-3">
              <div>
                <span className="mb-1 block text-xs font-medium text-[#55555b]">Heading font</span>
                <AppleSelect
                  value={tokens.headingFont}
                  options={fontOptions}
                  onChange={(v) => onUpdateTokens({ headingFont: v })}
                  ariaLabel="Heading font"
                />
              </div>
              <div>
                <span className="mb-1 block text-xs font-medium text-[#55555b]">Body font</span>
                <AppleSelect
                  value={tokens.bodyFont}
                  options={fontOptions}
                  onChange={(v) => onUpdateTokens({ bodyFont: v })}
                  ariaLabel="Body font"
                />
              </div>
            </div>
          </section>

          {/* Color & Dark Surface Pairing */}
          <section>
            <div className="mb-2.5 flex items-center justify-between">
              <h3 className="text-[11px] font-semibold tracking-wider text-[#55555b] uppercase">
                Color & Dark Surfaces
              </h3>
              <span className="text-[10.5px] font-semibold text-[#55555b]">
                {palette.isDark ? 'Dark pairing' : 'Light pairing'}
              </span>
            </div>

            <div
              role="group"
              aria-label="Calibrated surface mode"
              className="mb-3 grid grid-cols-3 gap-1 rounded-xl bg-black/[0.05] p-1"
            >
              {[
                { label: 'Light', bg: '#ffffff', text: '#1d1d1f' },
                { label: 'OLED', bg: '#000000', text: '#f5f5f7' },
                { label: 'Slate', bg: '#1c1c1e', text: '#f5f5f7' },
              ].map((mode) => {
                const active = tokens.backgroundColor.toLowerCase() === mode.bg.toLowerCase();
                return (
                  <button
                    key={mode.label}
                    type="button"
                    onClick={() =>
                      onUpdateTokens({
                        backgroundColor: mode.bg,
                        textColor: mode.text,
                      })
                    }
                    className={`h-7 rounded-[8px] text-[11.5px] font-semibold transition-all ${
                      active
                        ? mode.bg === '#ffffff'
                          ? 'bg-white text-[#1d1d1f] shadow-2xs'
                          : 'bg-[#1d1d1f] text-white shadow-2xs'
                        : 'text-[#55555b] hover:text-[#1d1d1f]'
                    }`}
                  >
                    {mode.label}
                  </button>
                );
              })}
            </div>

            <div className="mb-3 flex flex-wrap items-center gap-2">
              {COLOR_PRESETS.map((preset) => {
                const active =
                  preset.accent.toLowerCase() === tokens.accentColor.toLowerCase() &&
                  preset.text.toLowerCase() === tokens.textColor.toLowerCase() &&
                  preset.bg.toLowerCase() === tokens.backgroundColor.toLowerCase();
                return (
                  <button
                    key={preset.name}
                    type="button"
                    title={preset.name}
                    aria-label={`Apply ${preset.name} preset`}
                    aria-pressed={active}
                    onClick={() =>
                      onUpdateTokens({
                        accentColor: preset.accent,
                        textColor: preset.text,
                        backgroundColor: preset.bg,
                      })
                    }
                    style={{
                      background:
                        preset.mode === 'dark'
                          ? `linear-gradient(135deg, ${preset.accent} 52%, ${preset.bg} 52%)`
                          : preset.accent,
                    }}
                    className={`h-7 w-7 rounded-full border-2 border-white shadow-[0_0_0_1px_rgba(0,0,0,0.16)] transition-transform hover:scale-110 ${
                      active ? 'ring-2 ring-[#fc8019] ring-offset-2' : ''
                    }`}
                  />
                );
              })}
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <span className="mb-1 block text-[11px] font-medium text-[#55555b]">Accent</span>
                <AppleColorPicker
                  label="Accent"
                  value={tokens.accentColor}
                  onChange={(hex) => onUpdateTokens({ accentColor: hex })}
                />
              </div>
              <div>
                <span className="mb-1 block text-[11px] font-medium text-[#55555b]">Text</span>
                <AppleColorPicker
                  label="Text"
                  value={tokens.textColor}
                  onChange={(hex) => onUpdateTokens({ textColor: hex })}
                />
              </div>
              <div>
                <span className="mb-1 block text-[11px] font-medium text-[#55555b]">Surface</span>
                <AppleColorPicker
                  label="Surface"
                  value={tokens.backgroundColor}
                  onChange={(hex) => onUpdateTokens({ backgroundColor: hex })}
                />
              </div>
            </div>
          </section>

          {/* Space & Shape */}
          <section>
            <h3 className="mb-2.5 text-[11px] font-semibold tracking-wider text-[#55555b] uppercase">
              Space & Shape
            </h3>
            <div className="space-y-3">
              {[
                {
                  label: 'Section spacing',
                  val: tokens.sectionSpacing,
                  min: 16,
                  max: 120,
                  step: 4,
                  key: 'sectionSpacing' as const,
                },
                {
                  label: 'Corner radius',
                  val: tokens.cornerRadius,
                  min: 0,
                  max: 32,
                  step: 2,
                  key: 'cornerRadius' as const,
                },
                {
                  label: 'Card padding',
                  val: tokens.cardPadding,
                  min: 12,
                  max: 40,
                  step: 4,
                  key: 'cardPadding' as const,
                },
                {
                  label: 'Grid gap',
                  val: tokens.gridGap,
                  min: 8,
                  max: 40,
                  step: 4,
                  key: 'gridGap' as const,
                },
              ].map((item) => (
                <div key={item.key}>
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="font-medium text-[#55555b]">{item.label}</span>
                    <span className="font-semibold text-[#1d1d1f] tabular-nums">
                      {item.val}px
                    </span>
                  </div>
                  <input
                    type="range"
                    min={item.min}
                    max={item.max}
                    step={item.step}
                    value={item.val}
                    aria-label={item.label}
                    onChange={(e) => onUpdateTokens({ [item.key]: Number(e.target.value) })}
                    className="zs-range w-full"
                  />
                </div>
              ))}
            </div>
          </section>

          {/* Motion & Layers */}
          <section>
            <h3 className="mb-2 text-[11px] font-semibold tracking-wider text-[#55555b] uppercase">
              Motion & Layers
            </h3>
            <div className="rounded-xl border border-black/8 bg-black/[0.025] px-3">
              <AppleSwitch
                id="sw-sec-anim"
                label="Section animations"
                checked={tokens.sectionAnimations}
                onChange={(checked) => onUpdateTokens({ sectionAnimations: checked })}
              />
              <AppleSwitch
                id="sw-kinetic"
                label="Kinetic typography"
                checked={tokens.kineticTypography}
                onChange={(checked) => onUpdateTokens({ kineticTypography: checked })}
              />
              <AppleSwitch
                id="sw-layered"
                label="Layered entrances"
                checked={tokens.layeredMotion}
                onChange={(checked) => onUpdateTokens({ layeredMotion: checked })}
              />
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2">
              <div className="min-w-0">
                <span className="mb-1 block text-[11px] font-medium text-[#55555b]">Text</span>
                <AppleSelect
                  compact
                  value={tokens.textMotion}
                  options={textMotionOptions}
                  onChange={(v) => onUpdateTokens({ textMotion: v as TextMotionType })}
                  ariaLabel="Text motion"
                />
              </div>
              <div className="min-w-0">
                <span className="mb-1 block text-[11px] font-medium text-[#55555b]">Icon</span>
                <AppleSelect
                  compact
                  value={tokens.iconMotion}
                  options={iconMotionOptions}
                  onChange={(v) => onUpdateTokens({ iconMotion: v as IconMotionType })}
                  ariaLabel="Icon motion"
                />
              </div>
              <div className="min-w-0">
                <span className="mb-1 block text-[11px] font-medium text-[#55555b]">Image</span>
                <AppleSelect
                  compact
                  value={tokens.imageMotion}
                  options={imageMotionOptions}
                  onChange={(v) => onUpdateTokens({ imageMotion: v as ImageMotionType })}
                  ariaLabel="Image motion"
                />
              </div>
            </div>

            <div className="mt-3">
              <div className="mb-1 flex items-center justify-between text-xs">
                <span className="font-medium text-[#55555b]">Duration</span>
                <span className="font-semibold text-[#1d1d1f] tabular-nums">
                  {tokens.motionDuration}ms
                </span>
              </div>
              <input
                type="range"
                min={200}
                max={1200}
                step={50}
                value={tokens.motionDuration}
                aria-label="Motion duration"
                onChange={(e) => onUpdateTokens({ motionDuration: Number(e.target.value) })}
                className="zs-range w-full"
              />
            </div>
          </section>

          {/* Accessibility & Contrast */}
          <section>
            <h3 className="mb-2.5 text-[11px] font-semibold tracking-wider text-[#55555b] uppercase">
              WCAG Contrast Calibration
            </h3>
            <div className="space-y-1.5 rounded-xl border border-black/8 bg-[#f5f5f7] p-3 text-xs">
              {[
                { label: 'Text / Surface', val: palette.ratios.textOnSurface, min: 7 },
                { label: 'Accent / Surface', val: palette.ratios.accentOnSurface, min: 2.2 },
                { label: 'Button Label', val: palette.ratios.onAccentLabel, min: 4.5 },
                { label: 'Tint Surface', val: palette.ratios.tintLabel, min: 2.1 },
              ].map((row) => (
                <div key={row.label} className="flex items-center justify-between">
                  <span className="text-[#55555b]">{row.label}</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#1d1d1f] tabular-nums">
                    {row.val.toFixed(2)}:1
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#1f7a44]" />
                  </span>
                </div>
              ))}
              {palette.safeAccentText.toLowerCase() !== tokens.accentColor.toLowerCase() && (
                <p className="mt-1.5 border-t border-black/8 pt-1.5 text-[11px] text-[#55555b]">
                  Surfaces use{' '}
                  <span className="font-semibold text-[#1d1d1f] tabular-nums">
                    {tokens.accentColor.toUpperCase()}
                  </span>
                  ; small text on {palette.isDark ? 'dark surface' : 'white'} calibrates to{' '}
                  <span className="font-semibold text-[#1d1d1f] tabular-nums">
                    {palette.safeAccentText.toUpperCase()}
                  </span>{' '}
                  for clear readability.
                </p>
              )}
            </div>

            <div className="mt-3 flex gap-2">
              <button
                type="button"
                onClick={onRunAudit}
                className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-[10px] border border-black/12 bg-white px-3 text-xs font-semibold text-[#1d1d1f] transition-colors hover:bg-black/[0.04]"
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>Audit layouts</span>
              </button>
              <button
                type="button"
                onClick={onCopyTokens}
                className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-[10px] border border-black/12 bg-white px-3 text-xs font-semibold text-[#1d1d1f] transition-colors hover:bg-black/[0.04]"
              >
                <Copy className="h-3.5 w-3.5" />
                <span>Copy CSS</span>
              </button>
            </div>

            {auditResults && (
              <div className="mt-3 rounded-xl border border-black/8 bg-[#f5f5f7] p-3 text-xs">
                <div className="mb-1.5 flex items-center justify-between font-semibold text-[#1d1d1f]">
                  <span>
                    {issueCount === 0
                      ? 'All visible layouts passed'
                      : `${issueCount} notice${issueCount > 1 ? 's' : ''} found`}
                  </span>
                  <span className="text-[11px] font-medium text-[#55555b] tabular-nums">
                    {auditResults.length} checked
                  </span>
                </div>
                {issueCount === 0 ? (
                  <p className="text-[11.5px] text-[#55555b]">
                    Zero horizontal overflow or undersized interactive controls detected.
                  </p>
                ) : (
                  <ul className="mt-2 max-h-36 space-y-1.5 overflow-y-auto">
                    {auditResults
                      .filter((r) => r.severity === 'warn')
                      .map((item, idx) => (
                        <li key={`${item.layoutId}-${idx}`}>
                          <button
                            type="button"
                            onClick={() => onJumpToLayout(item.layoutId)}
                            className="flex w-full items-start gap-1.5 rounded-lg bg-white p-2 text-left text-[11px] shadow-2xs hover:bg-black/[0.03]"
                          >
                            <TriangleAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#fc8019]" />
                            <span>
                              <strong className="font-semibold">
                                {item.layoutNumber} {item.layoutName}:
                              </strong>{' '}
                              {item.message}
                            </span>
                          </button>
                        </li>
                      ))}
                  </ul>
                )}
              </div>
            )}
          </section>
        </div>
      </aside>
    </>
  );
};
