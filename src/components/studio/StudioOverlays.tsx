import React, { useEffect, useState } from 'react';
import { ArrowUp, ChevronLeft, ChevronRight, Pause, Play, X } from '../icons/AnimatedIcons';
import type { ActiveModalType, LightboxState } from '../../types/studio';

interface StudioOverlaysProps {
  activeModal: ActiveModalType;
  lightbox: LightboxState | null;
  onCloseModal: () => void;
  onLightboxChange: (nextIndex: number) => void;
  toastMessage: string | null;
  showCookieBanner: boolean;
  onCloseCookieBanner: () => void;
  onToast: (msg: string) => void;
}

export const StudioOverlays: React.FC<StudioOverlaysProps> = ({
  activeModal,
  lightbox,
  onCloseModal,
  onLightboxChange,
  toastMessage,
  showCookieBanner,
  onCloseCookieBanner,
  onToast,
}) => {
  const [showBackTop, setShowBackTop] = useState(false);
  const [demoPlaying, setDemoPlaying] = useState(true);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPass, setLoginPass] = useState('');

  useEffect(() => {
    const onScroll = () => setShowBackTop(window.scrollY > 560);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!activeModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseModal();
      if (activeModal === 'lightbox' && lightbox) {
        if (e.key === 'ArrowRight') {
          onLightboxChange((lightbox.index + 1) % lightbox.items.length);
        } else if (e.key === 'ArrowLeft') {
          onLightboxChange((lightbox.index - 1 + lightbox.items.length) % lightbox.items.length);
        }
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [activeModal, lightbox, onCloseModal, onLightboxChange]);

  const currentLightboxItem =
    activeModal === 'lightbox' && lightbox ? lightbox.items[lightbox.index] : null;

  return (
    <>
      {/* Modal Backdrop */}
      {activeModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={
            activeModal === 'login'
              ? 'Log in'
              : activeModal === 'demo'
                ? 'Demo video'
                : 'Image lightbox'
          }
          onClick={(e) => {
            if (e.target === e.currentTarget) onCloseModal();
          }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/55 p-5 backdrop-blur-md"
        >
          {activeModal === 'login' && (
            <div
              style={{
                backgroundColor: 'var(--zs-bg)',
                color: 'var(--zs-fg)',
                borderRadius: 'calc(var(--zs-radius) + 4px)',
              }}
              className="relative w-full max-w-[420px] p-7 shadow-2xl"
            >
              <button
                type="button"
                aria-label="Close modal"
                onClick={onCloseModal}
                className="absolute top-3.5 right-3.5 grid h-8 w-8 place-items-center rounded-full bg-black/[0.06] text-[#1d1d1f] hover:bg-black/12"
              >
                <X className="h-4 w-4" />
              </button>
              <h3 className="mb-4 text-lg font-bold">Log in</h3>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  onToast('Logged in ✓');
                  setLoginEmail('');
                  setLoginPass('');
                  onCloseModal();
                }}
                className="space-y-3.5"
              >
                <label className="block text-xs font-semibold">
                  Email
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    style={{ borderColor: 'var(--zs-border)' }}
                    className="mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm font-normal focus:outline-2 focus:outline-[var(--zs-safe-accent)]"
                  />
                </label>
                <label className="block text-xs font-semibold">
                  Password
                  <input
                    type="password"
                    required
                    value={loginPass}
                    onChange={(e) => setLoginPass(e.target.value)}
                    style={{ borderColor: 'var(--zs-border)' }}
                    className="mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm font-normal focus:outline-2 focus:outline-[var(--zs-safe-accent)]"
                  />
                </label>
                <button
                  type="submit"
                  style={{
                    backgroundColor: 'var(--zs-safe-accent)',
                    color: 'var(--zs-on-accent)',
                  }}
                  className="mt-2 h-11 w-full rounded-xl text-sm font-semibold transition-opacity hover:opacity-95"
                >
                  Continue
                </button>
              </form>
            </div>
          )}

          {activeModal === 'demo' && (
            <div
              style={{
                backgroundColor: 'var(--zs-bg)',
                color: 'var(--zs-fg)',
                borderRadius: 'calc(var(--zs-radius) + 4px)',
              }}
              className="relative w-full max-w-[540px] p-7 shadow-2xl"
            >
              <button
                type="button"
                aria-label="Close demo video"
                onClick={onCloseModal}
                className="absolute top-3.5 right-3.5 grid h-8 w-8 place-items-center rounded-full bg-black/[0.06] text-[#1d1d1f] hover:bg-black/12"
              >
                <X className="h-4 w-4" />
              </button>
              <h3 className="mb-4 text-lg font-bold">Product walkthrough</h3>
              <div className="flex h-60 flex-col items-center justify-center rounded-2xl bg-[#111111] p-6 text-center text-white">
                <p className="mb-4 text-sm text-white/80">
                  {demoPlaying
                    ? 'Playing ZeroStudio interactive walkthrough · 01:18'
                    : 'Walkthrough paused'}
                </p>
                <button
                  type="button"
                  onClick={() => setDemoPlaying((p) => !p)}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#111111]"
                >
                  {demoPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" />
                      <span>Play</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {activeModal === 'lightbox' && lightbox && currentLightboxItem && (
            <div
              style={{
                backgroundColor: 'var(--zs-bg)',
                borderRadius: 'calc(var(--zs-radius) + 4px)',
              }}
              className="relative w-full max-w-[740px] p-4 shadow-2xl"
            >
              <button
                type="button"
                aria-label="Close lightbox"
                onClick={onCloseModal}
                className="absolute top-3 right-3 z-20 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-[#1d1d1f] shadow-md hover:bg-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div
                style={{
                  borderRadius: 'var(--zs-radius)',
                  backgroundColor: 'var(--zs-ph)',
                  backgroundImage: currentLightboxItem.src
                    ? `url("${currentLightboxItem.src}")`
                    : 'linear-gradient(135deg, transparent 48.5%, rgba(0,0,0,0.08) 49% 51%, transparent 51.5%)',
                  backgroundSize: currentLightboxItem.src ? 'cover' : undefined,
                  backgroundPosition: currentLightboxItem.src ? 'center' : undefined,
                }}
                className="relative flex h-[min(65vh,460px)] w-full items-center justify-center"
              >
                {!currentLightboxItem.src && (
                  <span className="rounded-lg bg-white px-3 py-1.5 text-sm font-semibold text-[#1d1d1f] shadow-xs">
                    {currentLightboxItem.label} (enlarged)
                  </span>
                )}

                <button
                  type="button"
                  aria-label="Previous photo"
                  onClick={() =>
                    onLightboxChange(
                      (lightbox.index - 1 + lightbox.items.length) % lightbox.items.length
                    )
                  }
                  className="absolute top-1/2 left-3 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-[#1d1d1f] shadow-md hover:bg-white"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  aria-label="Next photo"
                  onClick={() => onLightboxChange((lightbox.index + 1) % lightbox.items.length)}
                  className="absolute top-1/2 right-3 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-[#1d1d1f] shadow-md hover:bg-white"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-2.5 flex items-center justify-between px-1 text-xs font-medium text-[#55555b]">
                <span>{currentLightboxItem.label}</span>
                <span className="tabular-nums">
                  {lightbox.index + 1} / {lightbox.items.length}
                </span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 z-[120] -translate-x-1/2 rounded-full bg-[#1d1d1f] px-5 py-2.5 text-[13px] font-medium text-white shadow-xl"
        >
          {toastMessage}
        </div>
      )}

      {/* Cookie Banner */}
      {showCookieBanner && (
        <div
          role="region"
          aria-label="Cookie preferences"
          style={{
            backgroundColor: 'var(--zs-bg)',
            color: 'var(--zs-fg)',
            borderColor: 'var(--zs-border)',
            borderRadius: 'var(--zs-radius)',
          }}
          className="fixed bottom-5 left-5 z-[90] max-w-[340px] border p-4 shadow-2xl"
        >
          <p className="mb-3 text-xs leading-relaxed">
            We use essential cookies to remember your preferences. Change this anytime in settings.
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onCloseCookieBanner();
                onToast('Preferences saved');
              }}
              style={{
                backgroundColor: 'var(--zs-safe-accent)',
                color: 'var(--zs-on-accent)',
              }}
              className="rounded-full px-4 py-1.5 text-xs font-semibold"
            >
              Accept
            </button>
            <button
              type="button"
              onClick={onCloseCookieBanner}
              style={{ borderColor: 'var(--zs-border)' }}
              className="rounded-full border px-4 py-1.5 text-xs font-semibold"
            >
              Decline
            </button>
          </div>
        </div>
      )}

      {/* Back to top */}
      <button
        type="button"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        style={{
          backgroundColor: 'var(--zs-safe-accent)',
          color: 'var(--zs-on-accent)',
        }}
        className={`fixed right-5 bottom-5 z-40 grid h-11 w-11 place-items-center rounded-full shadow-lg transition-all duration-300 ${
          showBackTop
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-3 opacity-0'
        }`}
      >
        <ArrowUp className="h-5 w-5" />
      </button>
    </>
  );
};
