import React from 'react';
import type { ActiveModalType, LightboxState, VariantIndex } from '../../types/studio';

export interface LayoutStageProps {
  layoutId: string;
  variant: VariantIndex;
  isEditing: boolean;
  kineticEnabled: boolean;
  motionEnabled: boolean;
  customImages: Record<string, string>;
  onImageChange: (slotId: string, dataUrl: string) => void;
  onToast: (message: string) => void;
  onOpenModal: (modal: ActiveModalType, lightbox?: LightboxState) => void;
  onShowCookie: () => void;
}

export const StageSection: React.FC<{
  children: React.ReactNode;
  alt?: boolean;
  title?: string;
  subtitle?: string;
  centered?: boolean;
  id?: string;
  noPadding?: boolean;
}> = ({ children, alt = false, title, subtitle, centered = false, id, noPadding = false }) => {
  return (
    <section
      id={id}
      style={{
        backgroundColor: alt ? 'var(--zs-soft)' : 'var(--zs-bg)',
        paddingBlock: noPadding ? 0 : 'var(--zs-space)',
      }}
    >
      {title && (
        <div
          className="mx-auto max-w-[1160px]"
          style={{ paddingInline: 'clamp(16px, 4cqw, 48px)' }}
        >
          <div className={`mb-8 max-w-[640px] ${centered ? 'mx-auto text-center' : ''}`}>
            <h2>{title}</h2>
            {subtitle && (
              <p className="mt-2.5 text-[15px] leading-relaxed">{subtitle}</p>
            )}
          </div>
        </div>
      )}
      {children}
    </section>
  );
};

export const StageContainer: React.FC<{
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}> = ({ children, className = '', style }) => (
  <div
    className={`mx-auto max-w-[1160px] ${className}`}
    style={{ paddingInline: 'clamp(16px, 4cqw, 48px)', ...style }}
  >
    {children}
  </div>
);

interface StageButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  size?: 'md' | 'sm';
}

export const StageButton: React.FC<StageButtonProps> = ({
  variant = 'secondary',
  size = 'md',
  className = '',
  children,
  style,
  ...rest
}) => {
  const isPrimary = variant === 'primary';
  return (
    <button
      type={rest.type ?? 'button'}
      {...rest}
      style={{
        borderRadius: 'var(--zs-control-r)',
        backgroundColor: isPrimary ? 'var(--zs-safe-accent)' : 'var(--zs-bg)',
        color: isPrimary ? 'var(--zs-on-accent)' : 'var(--zs-fg)',
        borderColor: isPrimary ? 'var(--zs-safe-accent)' : 'var(--zs-border)',
        ...style,
      }}
      className={`inline-flex cursor-pointer items-center justify-center gap-1.5 border font-semibold whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm active:translate-y-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--zs-safe-accent)] ${
        size === 'sm' ? 'min-h-[36px] px-3.5 text-xs' : 'min-h-[42px] px-5 text-sm'
      } ${className}`}
    >
      {children}
    </button>
  );
};

export const StageCard: React.FC<{
  children: React.ReactNode;
  className?: string;
  highlighted?: boolean;
  style?: React.CSSProperties;
}> = ({ children, className = '', highlighted = false, style }) => (
  <div
    style={{
      borderRadius: 'var(--zs-radius)',
      padding: 'var(--zs-pad)',
      backgroundColor: 'var(--zs-bg)',
      borderColor: highlighted
        ? 'color-mix(in srgb, var(--zs-safe-accent) 65%, var(--zs-border))'
        : 'var(--zs-border)',
      boxShadow: highlighted
        ? '0 14px 36px color-mix(in srgb, var(--zs-safe-accent) 12%, rgba(0, 0, 0, 0.06))'
        : '0 1px 4px rgba(0, 0, 0, 0.025)',
      ...style,
    }}
    className={`zs-stagger-item flex flex-col border transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(0,0,0,0.055)] ${className}`}
  >
    {children}
  </div>
);
