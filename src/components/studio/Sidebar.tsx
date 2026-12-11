import React, { useEffect, useMemo, useRef } from 'react';
import { Search, X } from '../icons/AnimatedIcons';
import type { LayoutMeta } from '../../types/studio';

interface SidebarProps {
  layouts: LayoutMeta[];
  visibleIds: Set<string>;
  activeId: string;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onSelectLayout: (id: string) => void;
  hidden?: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({
  layouts,
  visibleIds,
  activeId,
  searchQuery,
  onSearchChange,
  mobileOpen,
  onCloseMobile,
  onSelectLayout,
  hidden = false,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const grouped = useMemo(() => {
    const map = new Map<string, LayoutMeta[]>();
    layouts.forEach((layout) => {
      if (!visibleIds.has(layout.id)) return;
      const list = map.get(layout.category) ?? [];
      list.push(layout);
      map.set(layout.category, list);
    });
    return Array.from(map.entries());
  }, [layouts, visibleIds]);

  if (hidden) return null;

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/25 backdrop-blur-[2px] lg:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}
      <aside
        aria-label="Layout directory"
        className={`fixed top-0 bottom-0 left-0 z-50 flex w-[264px] shrink-0 flex-col border-r border-black/10 bg-white/80 px-3 pt-4 pb-6 backdrop-blur-2xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] lg:sticky lg:top-0 lg:z-20 lg:h-screen lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'
        }`}
      >
        <div className="mb-3 flex items-center justify-between px-2">
          <div className="flex items-center gap-2 min-w-0">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 459 120" fill="none" className="h-8 w-auto shrink-0">
              <defs><style>{`@import url('https://fonts.googleapis.com/css2?family=Geist+Pixel:wght@400;500;600;700&display=swap');`}</style></defs>
              <g transform="translate(28, 30)">
                <g transform="translate(0.00, 0.00) scale(2.5000)" color="#FF3300"><path fill="currentColor" d="M4 2H2v8h2zm16 0h2v8h-2zm-6 6h-4V2H4v2h4v4H4v2h4v4H4v2h4v4H4v2h6v-6h4v6h2v-6h4v-2h-4v-4h4V8h-4V2h-2zm-4 6v-4h4v4zM20 2h-4v2h4zM2 14h2v8H2zm14 6h4v2h-4zm6-6h-2v8h2z"/></g>
              </g>
              <text x="108" y="78" textAnchor="start" fontFamily="'Geist Pixel', sans-serif" fontSize="54" fontWeight="700" letterSpacing="-1.2">
                <tspan fill="#09090B">Zero</tspan><tspan fill="#FF3300"> Remix</tspan>
              </text>
            </svg>
            <span className="text-[11px] font-medium text-[#6e6e73] tabular-nums shrink-0">
              {layouts.length}
            </span>
          </div>
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation"
            className="grid h-7 w-7 place-items-center rounded-lg text-[#55555b] hover:bg-black/5 lg:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="relative mb-3">
          <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#6e6e73]" />
          <input
            ref={inputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search layouts..."
            aria-label="Search layouts"
            className="h-9 w-full rounded-[10px] bg-black/[0.055] pr-12 pl-8 text-[13px] text-[#1d1d1f] placeholder:text-[#6e6e73] focus:bg-white focus:ring-2 focus:ring-[#fc8019]/45 focus:outline-none"
          />
          {searchQuery ? (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute top-1/2 right-2 grid h-5 w-5 -translate-y-1/2 place-items-center rounded-full text-[#55555b] hover:bg-black/10"
            >
              <X className="h-3 w-3" />
            </button>
          ) : (
            <kbd className="pointer-events-none absolute top-1/2 right-2 -translate-y-1/2 rounded border border-black/10 bg-white/80 px-1.5 py-0.5 text-[10px] font-semibold tracking-tight text-[#6e6e73]">
              ⌘K
            </kbd>
          )}
        </div>

        <nav className="flex-1 overflow-y-auto pr-0.5">
          {grouped.length === 0 ? (
            <div className="px-2 py-8 text-center">
              <p className="text-xs font-medium text-[#55555b]">No matching layouts</p>
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="mt-2 text-xs font-semibold text-[#1d1d1f] underline underline-offset-2"
              >
                Clear search
              </button>
            </div>
          ) : (
            grouped.map(([category, items]) => (
              <div key={category} className="mb-4">
                <h2 className="mb-1 px-2.5 text-[10.5px] font-semibold tracking-wider text-[#6e6e73] uppercase">
                  {category}
                </h2>
                <ul className="space-y-0.5">
                  {items.map((item) => {
                    const active = item.id === activeId;
                    return (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            onSelectLayout(item.id);
                            onCloseMobile();
                          }}
                          className={`flex items-center justify-between gap-2 rounded-[9px] px-2.5 py-1.5 text-[13px] transition-colors ${
                            active
                              ? 'bg-[#fc8019] font-semibold text-[#111111] shadow-2xs'
                              : 'text-[#1d1d1f] hover:bg-black/[0.05]'
                          }`}
                        >
                          <span className="truncate">{item.name}</span>
                          <span
                            className={`shrink-0 text-[11px] font-semibold tabular-nums ${
                              active ? 'text-[#111111]/75' : 'text-[#6e6e73]'
                            }`}
                          >
                            {item.numberLabel}
                          </span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))
          )}
        </nav>
      </aside>
    </>
  );
};
