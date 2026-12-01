import { useEffect, useRef, useState } from 'react';
import { PageFlip } from 'page-flip';
import { ChevronLeft, ChevronRight, BookOpen } from 'lucide-react';

export interface FlipbookPage {
  image: string;
  label: string;
}

interface Props {
  pages: FlipbookPage[];
  initialPage?: number;
}

export default function StudyPlanFlipbook({ pages, initialPage = 0 }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const flipRef = useRef<PageFlip | null>(null);
  const [currentPage, setCurrentPage] = useState(initialPage);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || pages.length === 0) return;

    el.innerHTML = '';
    const host = document.createElement('div');
    host.className = 'h-full w-full';
    el.appendChild(host);

    const pageFlip = new PageFlip(host, {
      width: 960,
      height: 540,
      size: 'stretch',
      minWidth: 260,
      maxWidth: 1120,
      minHeight: 146,
      maxHeight: 630,
      maxShadowOpacity: 0.45,
      showCover: false,
      mobileScrollSupport: true,
      usePortrait: true,
      drawShadow: true,
      flippingTime: 650,
      startPage: initialPage,
    });

    pageFlip.loadFromImages(pages.map((p) => p.image));

    pageFlip.on('flip', (e: { data?: unknown }) => {
      if (typeof e.data === 'number') {
        setCurrentPage(e.data);
      }
    });

    flipRef.current = pageFlip;
    setCurrentPage(initialPage);

    return () => {
      try {
        pageFlip.destroy();
      } catch {
        // ignore cleanup errors on unmount
      }
      flipRef.current = null;
      if (el) el.innerHTML = '';
    };
  }, [pages, initialPage]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') flipRef.current?.flipNext();
      if (e.key === 'ArrowLeft') flipRef.current?.flipPrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handlePrev = () => {
    flipRef.current?.flipPrev();
  };

  const handleNext = () => {
    flipRef.current?.flipNext();
  };

  return (
    <div className="flex flex-col items-center">
      {/* Dark Studio Flipbook Stage */}
      <div className="relative flex w-full items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-b from-[#16082B] to-[#220D45] p-3 sm:p-6 shadow-inner">
        <div
          ref={containerRef}
          className="w-full max-w-[860px]"
          style={{ aspectRatio: '16 / 9' }}
        />
      </div>

      {/* Flipbook Controls Bar */}
      <div className="mt-4 flex w-full flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 shadow-sm">
        <button
          type="button"
          onClick={handlePrev}
          disabled={currentPage <= 0}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-[#F7F9FC] px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-[#2C1B54]/40 hover:text-[#2C1B54] disabled:opacity-35"
        >
          <ChevronLeft size={14} />
          <span>Previous</span>
        </button>

        <div className="flex items-center gap-2 text-xs font-semibold text-[#0F172A]">
          <BookOpen size={14} className="text-[#6843E6]" />
          <span>{pages[currentPage]?.label || `Page ${currentPage + 1}`}</span>
          <span className="rounded-full bg-[#2C1B54]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#2C1B54]">
            {currentPage + 1} / {pages.length}
          </span>
        </div>

        <button
          type="button"
          onClick={handleNext}
          disabled={currentPage >= pages.length - 1}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#2C1B54] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#3B2570] disabled:opacity-35"
        >
          <span>Next</span>
          <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
}
