import React, { useEffect, useRef, useState } from 'react';
import { Calendar, Check, ChevronLeft, ChevronRight, ChevronsUpDown, X } from '../icons/AnimatedIcons';
import { APPLE_SWATCHES } from '../../utils/color';

/* -------------------------------------------------------------------------- */
/* AppleSelect                                                                */
/* -------------------------------------------------------------------------- */
interface AppleSelectOption {
  value: string;
  label: string;
  fontFamily?: string;
}

interface AppleSelectProps {
  value: string;
  options: AppleSelectOption[];
  onChange: (value: string) => void;
  ariaLabel: string;
  compact?: boolean;
  className?: string;
}

export const AppleSelect: React.FC<AppleSelectProps> = ({
  value,
  options,
  onChange,
  ariaLabel,
  compact = false,
  className = '',
}) => {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState<{ top: number; left: number; width: number; up: boolean }>({
    top: 0,
    left: 0,
    width: 180,
    up: false,
  });
  const btnRef = useRef<HTMLButtonElement>(null);
  const popRef = useRef<HTMLDivElement>(null);

  const selected = options.find((o) => o.value === value) ?? options[0];

  const updatePosition = () => {
    const btn = btnRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const estHeight = Math.min(320, options.length * 36 + 16);
    const openUp = rect.bottom + estHeight + 12 > window.innerHeight && rect.top > estHeight + 12;
    setPos({
      top: openUp ? rect.top - 6 : rect.bottom + 6,
      left: Math.min(Math.max(8, rect.left), window.innerWidth - Math.max(rect.width, 180) - 8),
      width: Math.max(rect.width, 168),
      up: openUp,
    });
  };

  useEffect(() => {
    if (!open) return;
    updatePosition();
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (!popRef.current?.contains(target) && !btnRef.current?.contains(target)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    const onScrollOrResize = () => setOpen(false);

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onScrollOrResize);
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onScrollOrResize);
      window.removeEventListener('scroll', onScrollOrResize);
    };
  }, [open]);

  const handleListKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const items = Array.from(popRef.current?.querySelectorAll<HTMLElement>('[role="option"]') ?? []);
    if (!items.length) return;
    const idx = items.indexOf(document.activeElement as HTMLElement);
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      items[(idx + 1 + items.length) % items.length]?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      items[(idx - 1 + items.length) % items.length]?.focus();
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      (document.activeElement as HTMLElement)?.click();
    }
  };

  return (
    <>
      <button
        ref={btnRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel}
        onClick={() => setOpen((prev) => !prev)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            setOpen(true);
          }
        }}
        className={`inline-flex items-center justify-between gap-2 rounded-[10px] border border-black/12 bg-white text-[#1d1d1f] shadow-[0_1px_2px_rgba(0,0,0,0.05)] transition-all hover:bg-black/[0.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fc8019] ${
          compact ? 'h-8 px-2.5 text-xs font-medium' : 'h-9 w-full px-3 text-[13px] font-medium'
        } ${className}`}
      >
        <span className="truncate" style={selected?.fontFamily ? { fontFamily: selected.fontFamily } : undefined}>
          {selected?.label}
        </span>
        <ChevronsUpDown className="h-3.5 w-3.5 shrink-0 opacity-45" />
      </button>

      {open && (
        <div
          ref={popRef}
          role="listbox"
          aria-label={ariaLabel}
          onKeyDown={handleListKeyDown}
          style={{
            position: 'fixed',
            top: pos.up ? undefined : pos.top,
            bottom: pos.up ? window.innerHeight - pos.top : undefined,
            left: pos.left,
            minWidth: pos.width,
          }}
          className="z-[200] max-h-[300px] overflow-y-auto rounded-[14px] border border-black/10 bg-white/95 p-1.5 shadow-[0_12px_36px_rgba(0,0,0,0.16)] backdrop-blur-2xl"
        >
          {options.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                  btnRef.current?.focus();
                }}
                style={opt.fontFamily ? { fontFamily: opt.fontFamily } : undefined}
                className={`flex w-full items-center gap-2 rounded-[8px] px-2.5 py-1.5 text-left text-[13px] transition-colors focus:outline-none ${
                  isSelected
                    ? 'bg-[#fc8019] font-semibold text-[#111111]'
                    : 'text-[#1d1d1f] hover:bg-black/[0.06] focus:bg-black/[0.06]'
                }`}
              >
                <Check className={`h-3.5 w-3.5 shrink-0 ${isSelected ? 'opacity-100' : 'opacity-0'}`} />
                <span className="truncate">{opt.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </>
  );
};

/* -------------------------------------------------------------------------- */
/* AppleColorPicker                                                           */
/* -------------------------------------------------------------------------- */
interface AppleColorPickerProps {
  value: string;
  onChange: (hex: string) => void;
  label: string;
}

export const AppleColorPicker: React.FC<AppleColorPickerProps> = ({ value, onChange, label }) => {
  const [open, setOpen] = useState(false);
  const [hexDraft, setHexDraft] = useState(value.toUpperCase());
  const [pos, setPos] = useState<{ top: number; left: number }>({ top: 0, left: 0 });
  const btnRef = useRef<HTMLButtonElement>(null);
  const popRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setHexDraft(value.toUpperCase());
  }, [value]);

  useEffect(() => {
    if (!open || !btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    setPos({
      top: Math.min(rect.bottom + 8, window.innerHeight - 230),
      left: Math.min(Math.max(8, rect.left), window.innerWidth - 248),
    });

    const onDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (!popRef.current?.contains(target) && !btnRef.current?.contains(target)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const handleHexInput = (raw: string) => {
    setHexDraft(raw.toUpperCase());
    const normalized = raw.trim().startsWith('#') ? raw.trim() : `#${raw.trim()}`;
    if (/^#[0-9a-fA-F]{6}$/.test(normalized)) {
      onChange(normalized.toLowerCase());
    }
  };

  return (
    <div className="min-w-0">
      <button
        ref={btnRef}
        type="button"
        aria-label={`${label} color ${value}`}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="flex h-9 w-full items-center gap-2 rounded-[10px] border border-black/12 bg-white px-2 shadow-[0_1px_2px_rgba(0,0,0,0.05)] transition-colors hover:bg-black/[0.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fc8019]"
      >
        <span
          className="h-4 w-4 shrink-0 rounded-[5px] border border-black/15"
          style={{ backgroundColor: value }}
        />
        <span className="truncate text-[11px] font-semibold tracking-tight text-[#1d1d1f] tabular-nums">
          {value.toUpperCase()}
        </span>
      </button>

      {open && (
        <div
          ref={popRef}
          style={{ position: 'fixed', top: pos.top, left: pos.left }}
          className="z-[210] w-[236px] rounded-[16px] border border-black/10 bg-white/95 p-3 shadow-[0_14px_40px_rgba(0,0,0,0.18)] backdrop-blur-2xl"
        >
          <div className="mb-2.5 flex items-center justify-between">
            <span className="text-[11px] font-semibold tracking-wide text-[#55555b] uppercase">
              {label}
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close color picker"
              className="grid h-6 w-6 place-items-center rounded-full text-[#55555b] hover:bg-black/5"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="grid grid-cols-8 gap-1.5">
            {APPLE_SWATCHES.map((swatch) => {
              const active = swatch.toLowerCase() === value.toLowerCase();
              return (
                <button
                  key={swatch}
                  type="button"
                  aria-label={`Select ${swatch}`}
                  aria-pressed={active}
                  onClick={() => onChange(swatch)}
                  style={{ backgroundColor: swatch }}
                  className={`aspect-square rounded-full border border-black/15 transition-transform hover:scale-110 ${
                    active ? 'ring-2 ring-[#fc8019] ring-offset-2' : ''
                  }`}
                />
              );
            })}
          </div>
          <div className="mt-3 flex items-center gap-2">
            <label className="text-[11px] font-medium text-[#55555b]" htmlFor={`hex-${label}`}>
              Hex
            </label>
            <input
              id={`hex-${label}`}
              type="text"
              maxLength={7}
              value={hexDraft}
              onChange={(e) => handleHexInput(e.target.value)}
              spellCheck={false}
              className="min-w-0 flex-1 rounded-lg border border-black/15 bg-white px-2.5 py-1 text-xs font-semibold tracking-wide text-[#1d1d1f] uppercase tabular-nums focus:border-[#fc8019] focus:outline-none"
            />
          </div>
        </div>
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* AppleSwitch                                                                */
/* -------------------------------------------------------------------------- */
interface AppleSwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  id?: string;
}

export const AppleSwitch: React.FC<AppleSwitchProps> = ({ checked, onChange, label, id }) => {
  return (
    <div className="flex min-h-[40px] items-center justify-between gap-3 border-b border-black/8 py-2 last:border-b-0">
      <label htmlFor={id} className="cursor-pointer text-[13px] font-medium text-[#1d1d1f]">
        {label}
      </label>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-[28px] w-[48px] shrink-0 cursor-pointer items-center rounded-full border transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fc8019] ${
          checked
            ? 'border-[#e06a07] bg-[#fc8019]'
            : 'border-black/15 bg-[#d1d1d6]'
        }`}
      >
        <span
          className={`inline-block h-[22px] w-[22px] rounded-full bg-white shadow-[0_2px_6px_rgba(0,0,0,0.2)] transition-transform duration-200 ease-[cubic-bezier(0.32,0.72,0,1)] ${
            checked ? 'translate-x-[22px]' : 'translate-x-[2px]'
          }`}
        />
      </button>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* AppleDatePicker                                                            */
/* -------------------------------------------------------------------------- */
interface AppleDatePickerProps {
  value: string;
  onChange: (formattedDate: string) => void;
  placeholder?: string;
  ariaLabel?: string;
}

export const AppleDatePicker: React.FC<AppleDatePickerProps> = ({
  value,
  onChange,
  placeholder = 'Pick a date',
  ariaLabel = 'Choose a date',
}) => {
  const [open, setOpen] = useState(false);
  const [viewMonth, setViewMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const [selectedTime, setSelectedTime] = useState<number | null>(null);
  const [pos, setPos] = useState<{ top: number; left: number }>({ top: 0, left: 0 });
  const inputRef = useRef<HTMLInputElement>(null);
  const popRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!value) {
      setSelectedTime(null);
    }
  }, [value]);

  useEffect(() => {
    if (!open || !inputRef.current) return;
    const rect = inputRef.current.getBoundingClientRect();
    const openUp = rect.bottom + 310 > window.innerHeight && rect.top > 310;
    setPos({
      top: openUp ? rect.top - 306 : rect.bottom + 6,
      left: Math.min(Math.max(8, rect.left), window.innerWidth - 300),
    });

    const onDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (!popRef.current?.contains(target) && !inputRef.current?.contains(target)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        inputRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const year = viewMonth.getFullYear();
  const month = viewMonth.getMonth();
  const startWeekday = (new Date(year, month, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayTime = today.getTime();

  const formatDate = (dt: Date) =>
    dt.toLocaleDateString(undefined, {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });

  const selectDate = (dt: Date | null) => {
    if (!dt) {
      setSelectedTime(null);
      onChange('');
    } else {
      setSelectedTime(dt.getTime());
      onChange(formatDate(dt));
    }
    setOpen(false);
    inputRef.current?.focus();
  };

  return (
    <div className="relative block">
      <input
        ref={inputRef}
        type="text"
        readOnly
        value={value}
        placeholder={placeholder}
        aria-label={ariaLabel}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
            e.preventDefault();
            setOpen(true);
          }
        }}
        style={{
          borderColor: 'var(--zs-border)',
          backgroundColor: 'var(--zs-bg)',
          color: 'var(--zs-fg)',
          borderRadius: 'var(--zs-control-r)',
        }}
        className="w-full cursor-pointer border px-3.5 py-2.5 pr-10 text-sm transition-shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--zs-safe-accent)]"
      />
      <Calendar className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 opacity-50" />

      {open && (
        <div
          ref={popRef}
          role="dialog"
          aria-label="Choose a date"
          style={{ position: 'fixed', top: pos.top, left: pos.left }}
          className="z-[220] w-[290px] rounded-[16px] border border-black/10 bg-white/95 p-3 text-[#1d1d1f] shadow-[0_14px_40px_rgba(0,0,0,0.18)] backdrop-blur-2xl"
        >
          <div className="mb-2 flex items-center justify-between">
            <span className="pl-1.5 text-sm font-semibold">
              {viewMonth.toLocaleDateString(undefined, { month: 'long', year: 'numeric' })}
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                aria-label="Previous month"
                onClick={() => setViewMonth(new Date(year, month - 1, 1))}
                className="grid h-8 w-8 place-items-center rounded-lg text-[#fc8019] hover:bg-[#fff5ec]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next month"
                onClick={() => setViewMonth(new Date(year, month + 1, 1))}
                className="grid h-8 w-8 place-items-center rounded-lg text-[#fc8019] hover:bg-[#fff5ec]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-0.5 text-center">
            {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((dayName) => (
              <span key={dayName} className="py-1 text-[11px] font-semibold text-[#55555b]">
                {dayName}
              </span>
            ))}
            {Array.from({ length: startWeekday }).map((_, i) => (
              <span key={`empty-${i}`} />
            ))}
            {Array.from({ length: daysInMonth }).map((_, idx) => {
              const day = idx + 1;
              const dt = new Date(year, month, day);
              const dtTime = dt.getTime();
              const isPast = dtTime < todayTime;
              const isToday = dtTime === todayTime;
              const isSelected = selectedTime === dtTime;

              return (
                <button
                  key={day}
                  type="button"
                  disabled={isPast}
                  onClick={() => selectDate(dt)}
                  className={`aspect-square rounded-full text-[13px] font-medium tabular-nums transition-colors ${
                    isSelected
                      ? 'bg-[#fc8019] font-semibold text-[#111111]'
                      : isToday
                        ? 'font-bold text-[#fc8019] hover:bg-[#fff5ec]'
                        : isPast
                          ? 'cursor-default text-[#c7c7cc]'
                          : 'text-[#1d1d1f] hover:bg-black/[0.06]'
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>

          <div className="mt-2.5 flex items-center justify-between border-t border-black/10 pt-2">
            <button
              type="button"
              onClick={() => selectDate(today)}
              className="rounded-lg px-2.5 py-1 text-xs font-semibold text-[#fc8019] hover:bg-[#fff5ec]"
            >
              Today
            </button>
            <button
              type="button"
              onClick={() => selectDate(null)}
              className="rounded-lg px-2.5 py-1 text-xs font-medium text-[#55555b] hover:bg-black/5"
            >
              Clear
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
