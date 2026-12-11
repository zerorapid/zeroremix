import React, { useEffect, useState } from 'react';
import { Bold, Check, Highlighter, Italic, RotateCcw, Underline } from '../icons/AnimatedIcons';

interface InlineEditToolbarProps {
  active: boolean;
  onFinishEditing: () => void;
}

export const InlineEditToolbar: React.FC<InlineEditToolbarProps> = ({
  active,
  onFinishEditing,
}) => {
  const [coords, setCoords] = useState<{ top: number; left: number } | null>(null);

  useEffect(() => {
    if (!active) {
      setCoords(null);
      return;
    }

    const updateSelection = () => {
      const sel = window.getSelection();
      if (!sel || sel.rangeCount === 0 || sel.isCollapsed) {
        setCoords(null);
        return;
      }
      const anchorNode = sel.anchorNode;
      const el =
        anchorNode instanceof HTMLElement ? anchorNode : anchorNode?.parentElement;
      if (!el?.closest('[contenteditable="true"]')) {
        setCoords(null);
        return;
      }
      const rect = sel.getRangeAt(0).getBoundingClientRect();
      if (rect.width === 0 && rect.height === 0) {
        setCoords(null);
        return;
      }
      setCoords({
        top: Math.max(12, rect.top - 48),
        left: Math.min(Math.max(120, rect.left + rect.width / 2), window.innerWidth - 120),
      });
    };

    document.addEventListener('selectionchange', updateSelection);
    window.addEventListener('scroll', updateSelection, { passive: true });
    return () => {
      document.removeEventListener('selectionchange', updateSelection);
      window.removeEventListener('scroll', updateSelection);
    };
  }, [active]);

  const applyFormat = (cmd: string, value?: string) => {
    document.execCommand(cmd, false, value);
  };

  if (!active || !coords) return null;

  return (
    <div
      role="toolbar"
      aria-label="Text formatting"
      style={{ top: coords.top, left: coords.left }}
      onMouseDown={(e) => e.preventDefault()}
      className="fixed z-[160] flex -translate-x-1/2 items-center gap-0.5 rounded-full border border-black/12 bg-[#1d1d1f]/92 px-1.5 py-1 text-white shadow-[0_10px_30px_rgba(0,0,0,0.22)] backdrop-blur-xl"
    >
      <button
        type="button"
        aria-label="Bold"
        onClick={() => applyFormat('bold')}
        className="grid h-7 w-7 place-items-center rounded-full hover:bg-white/15"
      >
        <Bold className="h-3.5 w-3.5" />
      </button>
      <button
        type="button"
        aria-label="Italic"
        onClick={() => applyFormat('italic')}
        className="grid h-7 w-7 place-items-center rounded-full hover:bg-white/15"
      >
        <Italic className="h-3.5 w-3.5" />
      </button>
      <button
        type="button"
        aria-label="Underline"
        onClick={() => applyFormat('underline')}
        className="grid h-7 w-7 place-items-center rounded-full hover:bg-white/15"
      >
        <Underline className="h-3.5 w-3.5" />
      </button>
      <button
        type="button"
        aria-label="Highlight in Swiggy Orange"
        onClick={() => applyFormat('foreColor', '#fc8019')}
        className="grid h-7 w-7 place-items-center rounded-full text-[#fc8019] hover:bg-white/15"
      >
        <Highlighter className="h-3.5 w-3.5" />
      </button>
      <button
        type="button"
        aria-label="Clear formatting"
        onClick={() => applyFormat('removeFormat')}
        className="grid h-7 w-7 place-items-center rounded-full hover:bg-white/15"
      >
        <RotateCcw className="h-3.5 w-3.5" />
      </button>
      <div className="mx-1 h-4 w-px bg-white/20" aria-hidden="true" />
      <button
        type="button"
        onClick={onFinishEditing}
        className="inline-flex h-7 items-center gap-1 rounded-full bg-[#fc8019] px-2.5 text-[11px] font-semibold text-[#111111] hover:brightness-105"
      >
        <Check className="h-3 w-3" />
        <span>Done</span>
      </button>
    </div>
  );
};
