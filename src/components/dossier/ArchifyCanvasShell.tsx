import React, { useEffect, useState } from 'react';

interface ArchifyCanvasShellProps {
  title?: string;
  badge: string;
  fileSlug?: string;
  svgRef?: React.RefObject<SVGSVGElement | null>;
  minHeightClass?: string;
  headerExtra?: React.ReactNode;
  children: (canvasDark: boolean) => React.ReactNode;
}

export const ArchifyCanvasShell: React.FC<ArchifyCanvasShellProps> = ({
  title,
  badge,
  minHeightClass = 'min-h-[300px]',
  headerExtra,
  children,
}) => {
  const [canvasDark, setCanvasDark] = useState<boolean>(() =>
    typeof document !== 'undefined' ? document.documentElement.classList.contains('dark') : false
  );

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const syncTheme = () => {
      setCanvasDark(document.documentElement.classList.contains('dark'));
    };
    syncTheme();
    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="rounded-3xl border border-[#ecd3e5] dark:border-[#590d22] overflow-hidden shadow-sm">
      {/* Clean Header Bar — no zoom, brightness toggle, or export controls */}
      <div className="px-4 py-3 bg-[#faf4f8] dark:bg-[#250918] border-b border-[#ecd3e5] dark:border-[#590d22] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="px-2.5 py-1 rounded-lg bg-gradient-to-r from-[#590d22] to-[#7209b7] text-white font-mono text-[10px] font-black shrink-0">
            {badge}
          </span>
          {title && (
            <span className="text-xs sm:text-sm font-black text-[#38040e] dark:text-white truncate">
              {title}
            </span>
          )}
        </div>

        {headerExtra && <div className="flex flex-wrap items-center gap-1.5">{headerExtra}</div>}
      </div>

      {/* Responsive Dot-Grid Diagram Viewport */}
      <div
        style={{
          backgroundImage: canvasDark
            ? 'radial-gradient(#590d22 1px, transparent 1px)'
            : 'radial-gradient(#dfc2d7 1px, transparent 1px)',
          backgroundSize: '18px 18px',
        }}
        className={`relative overflow-x-auto transition-colors duration-200 ${minHeightClass} ${
          canvasDark ? 'bg-[#18040f] text-white' : 'bg-[#fcf8fb] text-[#38040e]'
        } flex items-center justify-center p-4 sm:p-6`}
      >
        <div className="w-full flex items-center justify-center">{children(canvasDark)}</div>
      </div>
    </div>
  );
};
