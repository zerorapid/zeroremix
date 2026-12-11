import React, { useRef } from 'react';
import { Image, ImagePlus, Maximize2, Trash2 } from '../icons/AnimatedIcons';

interface PlaceholderSlotProps {
  slotId: string;
  label: string;
  customImage?: string;
  onImageChange?: (slotId: string, dataUrl: string) => void;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  onClick?: () => void;
  zoomable?: boolean;
  roundedClass?: string;
}

export const PlaceholderSlot: React.FC<PlaceholderSlotProps> = ({
  slotId,
  label,
  customImage,
  onImageChange,
  className = '',
  style,
  children,
  onClick,
  zoomable = false,
  roundedClass,
}) => {
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !onImageChange) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onImageChange(slotId, reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      aria-label={onClick ? `Open ${label}` : undefined}
      onClick={onClick}
      onDoubleClick={(e) => {
        if (!onImageChange) return;
        e.stopPropagation();
        fileRef.current?.click();
      }}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      title={onImageChange ? `${label} · Double-click to upload image` : label}
      style={{
        borderRadius: roundedClass ? undefined : 'var(--zs-radius)',
        backgroundColor: 'var(--zs-ph)',
        backgroundImage: customImage
          ? `url("${customImage}")`
          : 'radial-gradient(circle at 50% 35%, color-mix(in srgb, var(--zs-bg) 80%, transparent), transparent 72%)',
        backgroundSize: customImage ? 'cover' : undefined,
        backgroundPosition: customImage ? 'center' : undefined,
        boxShadow: 'inset 0 0 0 1px var(--zs-border)',
        ...style,
      }}
      className={`group relative flex min-h-[140px] w-full items-center justify-center overflow-hidden select-none transition-all duration-300 ${
        onClick ? 'cursor-zoom-in' : onImageChange ? 'cursor-copy' : ''
      } ${roundedClass ?? ''} ${className}`}
    >
      {onImageChange && (
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFile}
          aria-hidden="true"
        />
      )}

      {!customImage && !children && (
        <div className="pointer-events-none flex flex-col items-center gap-1.5 px-3 text-center">
          <div
            style={{
              backgroundColor: 'var(--zs-bg)',
              color: 'var(--zs-muted)',
            }}
            className={`grid place-items-center rounded-full shadow-[0_1px_4px_rgba(0,0,0,0.06)] ${
              roundedClass === 'rounded-full' ? 'h-7 w-7' : 'h-9 w-9'
            }`}
          >
            <Image className={roundedClass === 'rounded-full' ? 'h-3.5 w-3.5 opacity-70' : 'h-4 w-4 opacity-70'} />
          </div>
          {roundedClass !== 'rounded-full' && (
            <span
              style={{ color: 'var(--zs-muted)' }}
              className="text-[11.5px] font-medium tracking-tight"
            >
              {label}
            </span>
          )}
        </div>
      )}

      {/* Custom Glass Image Slot Controls on Hover */}
      {onImageChange && !zoomable && (
        <div
          data-studio-only
          className="absolute right-2.5 bottom-2.5 flex items-center gap-1 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
        >
          <button
            type="button"
            aria-label={`Upload image for ${label}`}
            onClick={(e) => {
              e.stopPropagation();
              fileRef.current?.click();
            }}
            className="inline-flex h-7 items-center gap-1 rounded-full bg-white/90 px-2.5 text-[11px] font-medium text-[#1d1d1f] shadow-sm backdrop-blur-md hover:bg-white"
          >
            <ImagePlus className="h-3 w-3" />
            <span>{customImage ? 'Replace' : 'Upload'}</span>
          </button>
          {customImage && (
            <button
              type="button"
              aria-label={`Remove image for ${label}`}
              onClick={(e) => {
                e.stopPropagation();
                onImageChange(slotId, '');
              }}
              className="grid h-7 w-7 place-items-center rounded-full bg-white/90 text-[#1d1d1f] shadow-sm backdrop-blur-md hover:bg-white"
            >
              <Trash2 className="h-3 w-3" />
            </button>
          )}
        </div>
      )}

      {zoomable && (
        <span className="pointer-events-none absolute top-2.5 right-2.5 grid h-8 w-8 scale-90 place-items-center rounded-full bg-white/90 text-[#1d1d1f] opacity-0 shadow-sm backdrop-blur-md transition-all duration-200 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100">
          <Maximize2 className="h-3.5 w-3.5" />
        </span>
      )}

      {children}
    </div>
  );
};
