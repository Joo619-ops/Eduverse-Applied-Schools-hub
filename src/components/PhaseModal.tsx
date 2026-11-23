import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  X,
  MapPin,
  Play,
  BookOpen,
  ZoomIn,
  ZoomOut,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';
import type { Track } from '../data/hubData';
import RoyalButton from './ui/RoyalButton';

interface Props {
  track: Track;
  phaseIdx: number;
  onClose: () => void;
}

type ViewMode = 'academic' | 'parents';
type Tab = 'roadmap' | 'video' | 'book';

const tabs: { key: Tab; label: string; icon: React.FC<{ size?: number; className?: string }> }[] = [
  { key: 'roadmap', label: 'Curriculum Roadmap', icon: MapPin },
  { key: 'video',   label: 'Intro Video',         icon: Play },
  { key: 'book',    label: 'Book Sample',          icon: BookOpen },
];

function formatVideoUrl(url: string) {
  if (!url) return '';
  if (url.includes('youtube.com/embed/')) return url;
  const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/))([a-zA-Z0-9_-]+)/);
  return m ? `https://www.youtube.com/embed/${m[1]}` : url;
}

export default function PhaseModal({ track, phaseIdx, onClose }: Props) {
  const [view, setView] = useState<ViewMode>('academic');
  const [tab, setTab] = useState<Tab>('roadmap');
  const [zoom, setZoom] = useState(1);
  const [currentPhaseIdx, setCurrentPhaseIdx] = useState(phaseIdx);

  const phase = track.phases[currentPhaseIdx];
  const content = phase.content;
  const image = view === 'academic' ? content.academicImage : content.parentsImage;

  const prevPhase = useCallback(() => {
    setCurrentPhaseIdx((p) => Math.max(0, p - 1));
    setZoom(1);
  }, []);

  const nextPhase = useCallback(() => {
    setCurrentPhaseIdx((p) => Math.min(track.phases.length - 1, p + 1));
    setZoom(1);
  }, [track.phases.length]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 16 }}
        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
        className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_24px_60px_rgba(15,23,42,0.14)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="relative flex flex-col gap-4 border-b border-slate-100 px-6 pb-4 pt-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <div className="mb-1 flex items-center gap-2">
              <span className="text-xs font-semibold tracking-tight text-slate-400">
                {track.title}
              </span>
              <span className="h-1 w-1 rounded-full bg-slate-300" />
              <span className="text-xs text-slate-400">
                Phase {currentPhaseIdx + 1} of {track.phases.length}
              </span>
            </div>

            {/* Phase Navigation */}
            <div className="flex items-center gap-2">
              <button
                onClick={prevPhase}
                disabled={currentPhaseIdx === 0}
                className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-800 disabled:opacity-30"
              >
                <ChevronLeft size={16} />
              </button>
              <h2 className="font-heading text-xl font-bold tracking-tight text-[#0F172A] sm:text-2xl">
                {phase.label}{' '}
                <span className="font-body text-sm font-normal text-slate-400">
                  {phase.grades}
                </span>
              </h2>
              <button
                onClick={nextPhase}
                disabled={currentPhaseIdx === track.phases.length - 1}
                className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-800 disabled:opacity-30"
              >
                <ChevronRight size={16} />
              </button>
            </div>

            <p className="mt-1.5 max-w-lg text-xs leading-relaxed text-[#64748B] line-clamp-2">
              {content.summary}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            {/* View Toggle with Fluid Shared-Layout Glide (layoutId) */}
            <div className="relative flex rounded-full border border-slate-200 bg-slate-100/70 p-0.5 text-xs font-medium">
              <button
                onClick={() => setView('academic')}
                className={`relative z-10 rounded-full px-3.5 py-1.5 transition-colors ${
                  view === 'academic' ? 'text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {view === 'academic' && (
                  <motion.div
                    layoutId="activeViewPill"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#2C1B54] shadow-sm"
                  />
                )}
                <span className="relative z-10">Academic View</span>
              </button>

              <button
                onClick={() => setView('parents')}
                className={`relative z-10 rounded-full px-3.5 py-1.5 transition-colors ${
                  view === 'parents' ? 'text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {view === 'parents' && (
                  <motion.div
                    layoutId="activeViewPill"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#2C1B54] shadow-sm"
                  />
                )}
                <span className="relative z-10">Parents View</span>
              </button>
            </div>

            <button
              onClick={onClose}
              className="rounded-full p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-800"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Content Tabs with Fluid Shared-Layout Glide (layoutId) */}
        <div className="flex border-b border-slate-100 px-6">
          {tabs.map((t) => {
            const isActive = tab === t.key;
            return (
              <button
                key={t.key}
                onClick={() => {
                  setTab(t.key);
                  setZoom(1);
                }}
                className={`relative flex items-center gap-2 px-4 py-3 text-xs font-semibold tracking-tight transition-colors ${
                  isActive
                    ? 'text-[#2C1B54]'
                    : 'text-slate-400 hover:text-slate-700'
                }`}
              >
                <t.icon size={14} className="relative z-10" />
                <span className="relative z-10">{t.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="activeTabUnderline"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute bottom-0 inset-x-0 h-0.5 bg-[#2C1B54]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Tab Body */}
        <div className="relative flex-1 overflow-auto bg-[#F7F9FC]">
          {tab === 'roadmap' && (
            <div className="relative p-6">
              <div className="absolute right-8 top-8 z-10 flex gap-1.5">
                <button
                  onClick={() => setZoom((z) => Math.max(0.5, z - 0.25))}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:bg-slate-50 active:scale-95"
                >
                  <ZoomOut size={14} />
                </button>
                <button
                  onClick={() => setZoom((z) => Math.min(3, z + 0.25))}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:bg-slate-50 active:scale-95"
                >
                  <ZoomIn size={14} />
                </button>
              </div>
              <div className="flex min-h-[380px] items-center justify-center overflow-auto rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm">
                <img
                  src={image}
                  alt={`${phase.label} – ${view}`}
                  className="max-h-[500px] w-auto rounded-lg object-contain transition-transform duration-200"
                  style={{ transform: `scale(${zoom})`, transformOrigin: 'center center' }}
                />
              </div>
            </div>
          )}

          {tab === 'video' && (
            <div className="p-6">
              <div className="aspect-video overflow-hidden rounded-2xl border border-slate-200 bg-black shadow-sm">
                <iframe
                  src={formatVideoUrl(content.videoUrl)}
                  title="Intro Video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full"
                />
              </div>
            </div>
          )}

          {tab === 'book' && (
            <div className="p-6">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-xs font-medium text-slate-400">
                  Interactive Literature Sample
                </span>
                <RoyalButton
                  href={content.bookDownloadUrl !== '#' ? content.bookDownloadUrl : content.bookSampleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="sm"
                >
                  <ExternalLink size={13} />
                  <span>Open Full Screen</span>
                </RoyalButton>
              </div>
              <div className="aspect-[4/5] overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm sm:aspect-[16/10]">
                <iframe
                  src={content.bookSampleUrl}
                  title="Book Sample"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
