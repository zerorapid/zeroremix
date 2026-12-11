import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Film,
  Grid3x3,
  MoveHorizontal,
  Pause,
  Play,
  Sparkles,
} from '../icons/AnimatedIcons';
import { PlaceholderSlot } from '../studio/PlaceholderSlot';
import {
  StageButton,
  StageCard,
  StageContainer,
  StageSection,
  type LayoutStageProps,
} from './LayoutShared';

/* L13: Card Carousel (V0 3-Up Carousel | V1 Wide Spotlight | V2 Compact Strip) */
const CAROUSEL_ITEMS = Array.from({ length: 7 }, (_, i) => ({
  id: i + 1,
  title: `Showcase item ${i + 1}`,
  desc: 'Short, clear copy that earns the next scroll.',
}));

export const LayoutL13Carousel: React.FC<LayoutStageProps> = ({
  variant = 0,
  customImages,
  onImageChange,
}) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activePage, setActivePage] = useState(0);
  const [pageCount, setPageCount] = useState(5);
  const dragState = useRef({ active: false, startX: 0, scrollLeft: 0 });

  const getStepWidth = () => {
    const track = trackRef.current;
    if (!track || track.children.length < 2) return 280;
    const c0 = track.children[0] as HTMLElement;
    const c1 = track.children[1] as HTMLElement;
    return c1.offsetLeft - c0.offsetLeft || 280;
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const updateMeta = () => {
      const width = track.clientWidth;
      const perView = variant === 1 ? (width < 520 ? 1 : 2) : width < 520 ? 1 : 3;
      setPageCount(Math.max(1, CAROUSEL_ITEMS.length - perView + 1));
    };
    updateMeta();
    const ro = new ResizeObserver(updateMeta);
    ro.observe(track);
    return () => ro.disconnect();
  }, [variant]);

  const syncPage = () => {
    const track = trackRef.current;
    if (!track) return;
    const idx = Math.round(track.scrollLeft / getStepWidth());
    setActivePage(Math.max(0, Math.min(pageCount - 1, idx)));
  };

  const scrollToPage = (idx: number) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(pageCount - 1, idx));
    track.scrollTo({ left: clamped * getStepWidth(), behavior: 'smooth' });
  };

  if (variant === 2) {
    return (
      <StageSection alt title="Handpicked for you">
        <StageContainer>
          <div className="no-scrollbar flex snap-x snap-mandatory gap-3.5 overflow-x-auto pb-2">
            {CAROUSEL_ITEMS.map((item) => (
              <div
                key={item.id}
                style={{
                  borderColor: 'var(--zs-border)',
                  backgroundColor: 'var(--zs-bg)',
                  borderRadius: 'var(--zs-radius)',
                }}
                className="w-[210px] shrink-0 snap-start border p-3"
              >
                <PlaceholderSlot
                  slotId={`L13-s-${item.id}`}
                  label={`Slide ${item.id}`}
                  customImage={customImages[`L13-s-${item.id}`]}
                  onImageChange={onImageChange}
                  className="mb-2.5 min-h-[120px]"
                  roundedClass="rounded-[max(6px,calc(var(--zs-radius)-10px))]"
                />
                <h3 className="mb-0.5 text-sm">{item.title}</h3>
                <p className="!m-0 text-xs">{item.desc}</p>
              </div>
            ))}
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  return (
    <StageSection alt title="Handpicked for you">
      <StageContainer>
        <div
          ref={trackRef}
          onScroll={syncPage}
          onMouseDown={(e) => {
            const track = trackRef.current;
            if (!track) return;
            dragState.current = {
              active: true,
              startX: e.pageX,
              scrollLeft: track.scrollLeft,
            };
            track.style.scrollSnapType = 'none';
          }}
          onMouseMove={(e) => {
            if (!dragState.current.active || !trackRef.current) return;
            trackRef.current.scrollLeft =
              dragState.current.scrollLeft - (e.pageX - dragState.current.startX);
          }}
          onMouseUp={() => {
            if (!dragState.current.active || !trackRef.current) return;
            dragState.current.active = false;
            trackRef.current.style.scrollSnapType = '';
            syncPage();
          }}
          onMouseLeave={() => {
            if (!dragState.current.active || !trackRef.current) return;
            dragState.current.active = false;
            trackRef.current.style.scrollSnapType = '';
          }}
          className="no-scrollbar flex cursor-grab snap-x snap-mandatory gap-5 overflow-x-auto active:cursor-grabbing"
        >
          {CAROUSEL_ITEMS.map((item) => (
            <StageCard
              key={item.id}
              className={`shrink-0 snap-start !p-3.5 ${
                variant === 1
                  ? '!w-[88%] @xl:!w-[calc((100%-20px)/2)]'
                  : '!w-[84%] @xl:!w-[calc((100%-40px)/3)]'
              }`}
            >
              <PlaceholderSlot
                slotId={`L13-s-${item.id}`}
                label={`Slide ${item.id}`}
                customImage={customImages[`L13-s-${item.id}`]}
                onImageChange={onImageChange}
                className={variant === 1 ? 'mb-3 min-h-[210px]' : 'mb-3 min-h-[168px]'}
                roundedClass="rounded-[max(6px,calc(var(--zs-radius)-10px))]"
              />
              <h3 className="mb-1">{item.title}</h3>
              <p className="text-sm">{item.desc}</p>
            </StageCard>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {Array.from({ length: pageCount }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Go to slide group ${idx + 1}`}
                onClick={() => scrollToPage(idx)}
                style={{
                  backgroundColor: idx === activePage ? 'var(--zs-safe-accent)' : 'var(--zs-border)',
                }}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === activePage ? 'w-6' : 'w-2'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous slides"
              disabled={activePage === 0}
              onClick={() => scrollToPage(activePage - 1)}
              style={{
                borderColor: 'var(--zs-border)',
                backgroundColor: 'var(--zs-bg)',
                color: 'var(--zs-fg)',
              }}
              className="grid h-10 w-10 place-items-center rounded-full border shadow-2xs transition-opacity hover:bg-[var(--zs-soft)] disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next slides"
              disabled={activePage >= pageCount - 1}
              onClick={() => scrollToPage(activePage + 1)}
              style={{
                borderColor: 'var(--zs-border)',
                backgroundColor: 'var(--zs-bg)',
                color: 'var(--zs-fg)',
              }}
              className="grid h-10 w-10 place-items-center rounded-full border shadow-2xs transition-opacity hover:bg-[var(--zs-soft)] disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </StageContainer>
    </StageSection>
  );
};

/* L22: Gallery (V0 Masonry 4-Col | V1 Uniform Grid | V2 Hero + Strip) */
const GALLERY_ITEMS = [
  { height: 190, title: 'Studio Lighting', tag: 'Product' },
  { height: 250, title: 'Architectural Form', tag: 'Editorial' },
  { height: 170, title: 'Surface Detail', tag: 'Craft' },
  { height: 230, title: 'Mobile Frame', tag: 'Interface' },
  { height: 230, title: 'Token Palette', tag: 'System' },
  { height: 185, title: 'Editorial Spread', tag: 'Print' },
  { height: 210, title: 'Kinetic Motion', tag: 'Motion' },
  { height: 165, title: 'Minimal Horizon', tag: 'Brand' },
];

export const LayoutL22Gallery: React.FC<LayoutStageProps> = ({
  variant = 0,
  customImages,
  onImageChange,
  onOpenModal,
  motionEnabled,
}) => {
  const [kineticPlane, setKineticPlane] = useState(true);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, shiftX: 0 });
  const planeActive = kineticPlane && motionEnabled;

  const items = GALLERY_ITEMS.map((meta, i) => ({
    slotId: `L22-g-${i + 1}`,
    label: `Photo ${i + 1}`,
    title: meta.title,
    tag: meta.tag,
    height: meta.height,
    src: customImages[`L22-g-${i + 1}`],
  }));

  const openLightboxAt = (idx: number) =>
    onOpenModal('lightbox', {
      index: idx,
      items: items.map((x) => ({ label: `${x.title} · ${x.tag}`, src: x.src })),
    });

  const handlePlaneMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!planeActive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    setTilt({
      rx: Number((-ny * 4.5).toFixed(2)),
      ry: Number((nx * 5.5).toFixed(2)),
      shiftX: Number((nx * 14).toFixed(1)),
    });
  };

  const resetPlane = () => setTilt({ rx: 0, ry: 0, shiftX: 0 });

  const planeStyle: React.CSSProperties = planeActive
    ? {
        transform: `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transformStyle: 'preserve-3d',
        transition: 'transform 280ms cubic-bezier(0.22, 1, 0.36, 1)',
      }
    : { transition: 'transform 280ms cubic-bezier(0.22, 1, 0.36, 1)' };

  const galleryToolbar = (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-2 text-xs font-medium" style={{ color: 'var(--zs-muted)' }}>
        <Grid3x3 style={{ color: 'var(--zs-accent-text)' }} className="h-4 w-4 shrink-0" />
        <span>Click any frame to open fullscreen lightbox · Move cursor for kinetic depth</span>
      </div>
      <button
        type="button"
        aria-pressed={kineticPlane}
        onClick={() => {
          setKineticPlane((v) => !v);
          resetPlane();
        }}
        style={{
          backgroundColor: kineticPlane ? 'var(--zs-tint)' : 'var(--zs-soft)',
          color: kineticPlane ? 'var(--zs-tint-ink)' : 'var(--zs-muted)',
          borderColor: kineticPlane ? 'var(--zs-safe-accent)' : 'var(--zs-border)',
        }}
        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors"
      >
        <Sparkles active={kineticPlane} className="h-3.5 w-3.5" />
        <span>Kinetic plane: {kineticPlane ? 'On' : 'Calm'}</span>
      </button>
    </div>
  );

  if (variant === 1) {
    return (
      <StageSection title="Work we’re proud of">
        <StageContainer>
          {galleryToolbar}
          <div
            onPointerMove={handlePlaneMove}
            onPointerLeave={resetPlane}
            style={planeStyle}
            className="grid grid-cols-2 gap-4 @xl:grid-cols-3 @3xl:grid-cols-4"
          >
            {items.map((item, idx) => (
              <div
                key={item.slotId}
                style={{
                  backgroundColor: 'var(--zs-bg)',
                  borderColor: 'var(--zs-border)',
                  borderRadius: 'var(--zs-radius)',
                  transform: planeActive
                    ? `translate3d(${(idx % 2 === 0 ? 0.45 : -0.45) * tilt.shiftX * 0.4}px, 0, ${
                        idx % 2 === 0 ? 10 : 4
                      }px)`
                    : undefined,
                  transition: 'transform 320ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
                className="overflow-hidden border p-2 shadow-[0_2px_10px_rgba(0,0,0,0.03)]"
              >
                <PlaceholderSlot
                  slotId={item.slotId}
                  label={item.label}
                  customImage={item.src}
                  onImageChange={onImageChange}
                  zoomable
                  onClick={() => openLightboxAt(idx)}
                  className="aspect-[4/3] !min-h-0"
                  roundedClass="rounded-[max(6px,calc(var(--zs-radius)-10px))]"
                />
                <div className="flex items-center justify-between gap-2 px-1.5 pt-2 pb-0.5 text-xs">
                  <strong className="truncate font-semibold">{item.title}</strong>
                  <span style={{ color: 'var(--zs-accent-text)' }} className="shrink-0 font-semibold">
                    {item.tag}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  if (variant === 2) {
    return (
      <StageSection title="Work we’re proud of">
        <StageContainer>
          {galleryToolbar}
          <div
            onPointerMove={handlePlaneMove}
            onPointerLeave={resetPlane}
            style={planeStyle}
          >
            <PlaceholderSlot
              slotId={items[0].slotId}
              label={items[0].label}
              customImage={items[0].src}
              onImageChange={onImageChange}
              zoomable
              onClick={() => openLightboxAt(0)}
              className="mb-3.5 min-h-[260px] @2xl:min-h-[340px]"
            />
            <div
              style={{
                transform: planeActive ? `translateX(${-tilt.shiftX}px)` : undefined,
                transition: 'transform 320ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="grid grid-cols-2 gap-3.5 @2xl:grid-cols-4"
            >
              {items.slice(1, 5).map((item, idx) => (
                <PlaceholderSlot
                  key={item.slotId}
                  slotId={item.slotId}
                  label={item.label}
                  customImage={item.src}
                  onImageChange={onImageChange}
                  zoomable
                  onClick={() => openLightboxAt(idx + 1)}
                  className="min-h-[140px]"
                />
              ))}
            </div>
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  return (
    <StageSection title="Work we’re proud of">
      <StageContainer>
        {galleryToolbar}
        <div
          onPointerMove={handlePlaneMove}
          onPointerLeave={resetPlane}
          style={planeStyle}
          className="columns-2 gap-3.5 @xl:columns-3 @3xl:columns-4"
        >
          {items.map((item, idx) => (
            <div
              key={item.slotId}
              style={{
                transform: planeActive
                  ? `translate3d(0, ${(idx % 2 === 0 ? -0.35 : 0.35) * tilt.rx}px, ${
                      idx % 3 === 0 ? 12 : 4
                    }px)`
                  : undefined,
                transition: 'transform 320ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="group relative mb-3.5 break-inside-avoid"
            >
              <PlaceholderSlot
                slotId={item.slotId}
                label={item.label}
                customImage={item.src}
                onImageChange={onImageChange}
                zoomable
                onClick={() => openLightboxAt(idx)}
                style={{ height: `${item.height}px` }}
                className="transition-all duration-300 hover:scale-[1.015] hover:shadow-lg"
              />
              <span
                style={{
                  backgroundColor: 'color-mix(in srgb, var(--zs-bg) 90%, transparent)',
                  color: 'var(--zs-fg)',
                  borderColor: 'var(--zs-border)',
                }}
                className="pointer-events-none absolute right-2.5 bottom-2.5 flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100"
              >
                <Film style={{ color: 'var(--zs-accent-text)' }} className="h-3 w-3" />
                <span>{item.title}</span>
              </span>
            </div>
          ))}
        </div>
      </StageContainer>
    </StageSection>
  );
};

/* L26: Video Section (V0 Center Play | V1 Split Video | V2 Browser Frame) */
export const LayoutL26Video: React.FC<LayoutStageProps> = ({
  variant = 0,
  customImages,
  onImageChange,
}) => {
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const duration = 42;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setElapsed((prev) => (prev >= duration ? 0 : prev + 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [playing]);

  const formatTime = (sec: number) => `00:${String(sec).padStart(2, '0')}`;

  const playerBox = (
    <div
      style={{ borderRadius: 'var(--zs-radius)' }}
      className="relative min-h-[280px] overflow-hidden @2xl:min-h-[340px]"
    >
      {playing ? (
        <div className="flex min-h-[280px] flex-col items-center justify-center bg-[#141416] p-8 text-center text-white @2xl:min-h-[340px]">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-medium tabular-nums">
            <span className="h-2 w-2 rounded-full bg-[#fc8019]" />
            <span>
              Product Film Preview · {formatTime(elapsed)} / {formatTime(duration)}
            </span>
          </div>
          <p className="!mb-5 max-w-md text-sm !text-white/75">
            Interactive playback preview active. Embed an MP4 stream or Vimeo/YouTube frame here in
            production.
          </p>

          <div className="mb-5 h-1.5 w-full max-w-sm overflow-hidden rounded-full bg-white/20">
            <div
              style={{ width: `${(elapsed / duration) * 100}%`, backgroundColor: '#fc8019' }}
              className="h-full rounded-full transition-[width] duration-300"
            />
          </div>

          <button
            type="button"
            onClick={() => setPlaying(false)}
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#111111] transition-transform hover:scale-105"
          >
            <Pause className="h-3.5 w-3.5" />
            <span>Pause preview</span>
          </button>
        </div>
      ) : (
        <>
          <PlaceholderSlot
            slotId="L26-vid"
            label="Video 1160×400"
            customImage={customImages['L26-vid']}
            onImageChange={onImageChange}
            className="!min-h-[280px] !rounded-none @2xl:!min-h-[340px]"
          />
          <button
            type="button"
            aria-label="Play video"
            onClick={() => setPlaying(true)}
            style={{
              backgroundColor: 'var(--zs-safe-accent)',
              color: 'var(--zs-on-accent)',
            }}
            className="zs-play-ring absolute top-1/2 left-1/2 grid h-[72px] w-[72px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full shadow-xl transition-transform duration-200 hover:scale-110"
          >
            <Play className="ml-1 h-7 w-7 fill-current" />
          </button>
        </>
      )}
    </div>
  );

  if (variant === 1) {
    return (
      <StageSection>
        <StageContainer>
          <div className="grid items-center @2xl:grid-cols-[360px_1fr]" style={{ gap: 'var(--zs-gap)' }}>
            <div>
              <h2 className="mb-3">See how it flows in two minutes</h2>
              <p className="mb-5 text-[15px]">
                Watch a crisp walkthrough of section assembly, contrast checks, and instant export.
              </p>
              <StageButton variant="primary" onClick={() => setPlaying((p) => !p)}>
                {playing ? 'Pause film' : 'Watch walkthrough'}
              </StageButton>
            </div>
            {playerBox}
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  if (variant === 2) {
    return (
      <StageSection alt title="Product walkthrough">
        <StageContainer>
          <div
            style={{
              backgroundColor: 'var(--zs-bg)',
              borderColor: 'var(--zs-border)',
              borderRadius: 'var(--zs-radius)',
            }}
            className="overflow-hidden border shadow-sm"
          >
            <div
              style={{ borderColor: 'var(--zs-border)', backgroundColor: 'var(--zs-soft)' }}
              className="flex items-center gap-2 border-b px-4 py-2.5"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              <span style={{ color: 'var(--zs-muted)' }} className="ml-2 text-xs font-medium">
                brand.studio/walkthrough
              </span>
            </div>
            <div className="p-2">{playerBox}</div>
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  return (
    <StageSection>
      <StageContainer>{playerBox}</StageContainer>
    </StageSection>
  );
};

/* L28: Before / After Slider (V0 Full Slider | V1 Split Intro | V2 Side Toggle) */
export const LayoutL28BeforeAfter: React.FC<LayoutStageProps> = ({
  variant = 0,
  customImages,
  onImageChange,
}) => {
  const [split, setSplit] = useState(50);

  const sliderWidget = (
    <div
      style={{ borderRadius: 'var(--zs-radius)' }}
      className="relative h-[280px] w-full overflow-hidden select-none @2xl:h-[340px]"
    >
      <PlaceholderSlot
        slotId="L28-after"
        label="After"
        customImage={customImages['L28-after']}
        onImageChange={onImageChange}
        className="!absolute inset-0 !h-full !rounded-none"
      />

      <div
        style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
        className="pointer-events-none absolute inset-0"
      >
        <PlaceholderSlot
          slotId="L28-before"
          label="Before"
          customImage={customImages['L28-before']}
          onImageChange={onImageChange}
          style={{ backgroundColor: 'var(--zs-tint)' }}
          className="!h-full !rounded-none"
        />
      </div>

      <span
        className={`pointer-events-none absolute top-3.5 left-3.5 z-10 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-[#1d1d1f] shadow-xs backdrop-blur-md transition-opacity ${
          split < 14 ? 'opacity-0' : 'opacity-100'
        }`}
      >
        Before
      </span>
      <span
        className={`pointer-events-none absolute top-3.5 right-3.5 z-10 rounded-full bg-[#1d1d1f]/85 px-2.5 py-1 text-[11px] font-semibold text-white shadow-xs backdrop-blur-md transition-opacity ${
          split > 86 ? 'opacity-0' : 'opacity-100'
        }`}
      >
        After
      </span>

      <div
        style={{
          left: `${split}%`,
          backgroundColor: 'var(--zs-safe-accent)',
        }}
        className="pointer-events-none absolute top-0 bottom-0 z-10 w-[2.5px] -translate-x-1/2"
      >
        <div
          style={{
            backgroundColor: 'var(--zs-safe-accent)',
            color: 'var(--zs-on-accent)',
          }}
          className="absolute top-1/2 left-1/2 grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-white shadow-lg"
        >
          <MoveHorizontal className="h-4 w-4" />
        </div>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        value={split}
        aria-label="Compare before and after"
        aria-valuetext={`${split}% before`}
        onChange={(e) => setSplit(Number(e.target.value))}
        className="absolute inset-0 z-20 m-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );

  if (variant === 1) {
    return (
      <StageSection>
        <StageContainer>
          <div className="grid items-center @2xl:grid-cols-[340px_1fr]" style={{ gap: 'var(--zs-gap)' }}>
            <div>
              <h2 className="mb-3">Drag to see the difference</h2>
              <p className="mb-4 text-[15px]">
                Compare spacing, type clarity, and calibrated contrast side by side in real time.
              </p>
              <span
                style={{ color: 'var(--zs-accent-text)' }}
                className="text-xs font-semibold tabular-nums"
              >
                Split position: {split}%
              </span>
            </div>
            {sliderWidget}
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  if (variant === 2) {
    return (
      <StageSection title="Before and after">
        <StageContainer>
          <div className="grid gap-4 @2xl:grid-cols-2">
            <div>
              <span style={{ color: 'var(--zs-muted)' }} className="mb-2 block text-xs font-semibold uppercase">
                Before
              </span>
              <PlaceholderSlot
                slotId="L28-before"
                label="Before"
                customImage={customImages['L28-before']}
                onImageChange={onImageChange}
                style={{ backgroundColor: 'var(--zs-tint)' }}
                className="min-h-[260px]"
              />
            </div>
            <div>
              <span style={{ color: 'var(--zs-accent-text)' }} className="mb-2 block text-xs font-semibold uppercase">
                After
              </span>
              <PlaceholderSlot
                slotId="L28-after"
                label="After"
                customImage={customImages['L28-after']}
                onImageChange={onImageChange}
                className="min-h-[260px]"
              />
            </div>
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  return (
    <StageSection title="Drag to see the difference">
      <StageContainer>
        <div className="mx-auto max-w-[760px]">{sliderWidget}</div>
      </StageContainer>
    </StageSection>
  );
};

/* L34: Category Strip (V0 Snap Strip | V1 3×3 Grid | V2 Featured + Strip) */
export const LayoutL34CategoryStrip: React.FC<LayoutStageProps> = ({
  variant = 0,
  customImages,
  onImageChange,
  onToast,
}) => {
  if (variant === 1) {
    return (
      <StageSection title="Browse by category">
        <StageContainer>
          <div className="grid grid-cols-2 gap-4 @xl:grid-cols-3">
            {Array.from({ length: 6 }, (_, i) => i + 1).map((num) => (
              <div key={num} className="text-left">
                <PlaceholderSlot
                  slotId={`L34-c-${num}`}
                  label={`Cat ${num}`}
                  customImage={customImages[`L34-c-${num}`]}
                  onImageChange={onImageChange}
                  className="mb-2 min-h-[150px]"
                />
                <button
                  type="button"
                  onClick={() => onToast(`Category ${num} selected`)}
                  className="block w-full text-left text-sm font-semibold hover:underline hover:underline-offset-4"
                >
                  Category {num}
                </button>
              </div>
            ))}
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  if (variant === 2) {
    return (
      <StageSection title="Browse by category">
        <StageContainer>
          <div className="grid items-stretch gap-4 @2xl:grid-cols-[1.2fr_2fr]">
            <div className="flex flex-col">
              <PlaceholderSlot
                slotId="L34-c-1"
                label="Featured Category"
                customImage={customImages['L34-c-1']}
                onImageChange={onImageChange}
                className="mb-2 flex-1 min-h-[220px]"
              />
              <button
                type="button"
                onClick={() => onToast('Featured Category selected')}
                className="text-left text-sm font-semibold hover:underline"
              >
                Featured Collection
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3.5">
              {Array.from({ length: 4 }, (_, i) => i + 2).map((num) => (
                <div key={num}>
                  <PlaceholderSlot
                    slotId={`L34-c-${num}`}
                    label={`Cat ${num}`}
                    customImage={customImages[`L34-c-${num}`]}
                    onImageChange={onImageChange}
                    className="mb-1.5 min-h-[110px]"
                  />
                  <button
                    type="button"
                    onClick={() => onToast(`Category ${num} selected`)}
                    className="text-left text-xs font-semibold hover:underline"
                  >
                    Category {num}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </StageContainer>
      </StageSection>
    );
  }

  return (
    <StageSection title="Browse by category">
      <StageContainer>
        <div className="no-scrollbar flex snap-x snap-proximity gap-4 overflow-x-auto pb-2">
          {Array.from({ length: 9 }, (_, i) => i + 1).map((num) => (
            <div
              key={num}
              className="w-[176px] shrink-0 snap-start text-left transition-transform hover:-translate-y-0.5 @2xl:w-[200px]"
            >
              <PlaceholderSlot
                slotId={`L34-c-${num}`}
                label={`Cat ${num}`}
                customImage={customImages[`L34-c-${num}`]}
                onImageChange={onImageChange}
                className="mb-2 min-h-[176px]"
              />
              <button
                type="button"
                onClick={() => onToast(`Category ${num} selected`)}
                className="block w-full text-left text-sm font-semibold hover:underline hover:underline-offset-4"
              >
                Category {num}
              </button>
            </div>
          ))}
        </div>
      </StageContainer>
    </StageSection>
  );
};
