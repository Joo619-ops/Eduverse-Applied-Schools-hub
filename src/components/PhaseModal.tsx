import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  X,
  MapPin,
  Play,
  BookOpen,
  FileText,
  Download,
  ZoomIn,
  ZoomOut,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';
import type { Track } from '../data/hubData';
import { useAudience } from '../context/AudienceContext';
import RoyalButton from './ui/RoyalButton';

export type ModalTab = 'roadmap' | 'video' | 'book' | 'scope';

interface Props {
  track: Track;
  phaseIdx: number;
  initialTab?: ModalTab;
  onClose: () => void;
}

type ViewMode = 'academic' | 'parents';

const baseTabs: { key: ModalTab; label: string; icon: React.FC<{ size?: number; className?: string }> }[] = [
  { key: 'roadmap', label: 'Curriculum Roadmap', icon: MapPin },
  { key: 'video',   label: 'Intro Video',         icon: Play },
  { key: 'book',    label: 'Book Sample',          icon: BookOpen },
  { key: 'scope',   label: 'Scope & Sequence',     icon: FileText },
];

function formatVideoUrl(url: string) {
  if (!url) return '';
  if (url.includes('youtube.com/embed/')) return url;
  const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([a-zA-Z0-9_-]+)/);
  return m ? `https://www.youtube.com/embed/${m[1]}` : url;
}

export default function PhaseModal({ track, phaseIdx, initialTab = 'roadmap', onClose }: Props) {
  const { audience } = useAudience();
  const isParent = audience === 'parent';
  const [view, setView] = useState<ViewMode>(isParent ? 'parents' : 'academic');
  const [tab, setTab] = useState<ModalTab>(
    isParent && (initialTab === 'book' || initialTab === 'scope') ? 'roadmap' : initialTab
  );
  const [zoom, setZoom] = useState(1);
  const [selectedBookIndex, setSelectedBookIndex] = useState(0);
  const [currentPhaseIdx, setCurrentPhaseIdx] = useState(phaseIdx);

  const tabs = isParent
    ? baseTabs.filter((t) => t.key === 'roadmap' || t.key === 'video')
    : track.scopeAndSequenceUrl
    ? baseTabs
    : baseTabs.filter((t) => t.key !== 'scope');

  const phase = track.phases[currentPhaseIdx];
  const content = phase.content;
  const image = view === 'academic' ? content.academicImage : content.parentsImage;

  const prevPhase = useCallback(() => {
    setCurrentPhaseIdx((p) => Math.max(0, p - 1));
    setZoom(1);
    setSelectedBookIndex(0);
  }, []);

  const nextPhase = useCallback(() => {
    setCurrentPhaseIdx((p) => Math.min(track.phases.length - 1, p + 1));
    setZoom(1);
    setSelectedBookIndex(0);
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
            {/* View Toggle (available in both School and Parent modes with tailored labels) */}
            <div className="relative flex rounded-full border border-slate-200 bg-slate-100/70 p-0.5 text-xs font-medium">
              {isParent ? (
                <>
                  <button
                    onClick={() => {
                      setView('parents');
                      setZoom(1);
                    }}
                    className={`relative z-10 rounded-full px-3.5 py-1.5 transition-colors ${
                      view === 'parents' ? 'text-white' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {view === 'parents' && (
                      <motion.div
                        layoutId="activeViewPill"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#6843E6] shadow-sm"
                      />
                    )}
                    <span className="relative z-10">Parent Overview</span>
                  </button>

                  <button
                    onClick={() => {
                      setView('academic');
                      setZoom(1);
                    }}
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
                    <span className="relative z-10">Stage Details</span>
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => {
                      setView('academic');
                      setZoom(1);
                    }}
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
                    onClick={() => {
                      setView('parents');
                      setZoom(1);
                    }}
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
                </>
              )}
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
        <div className="flex overflow-x-auto border-b border-slate-100 px-4 sm:px-6">
          {tabs.map((t) => {
            const isActive = tab === t.key;
            return (
              <button
                key={t.key}
                onClick={() => {
                  setTab(t.key);
                  setZoom(1);
                }}
                className={`relative flex shrink-0 whitespace-nowrap items-center gap-2 px-3.5 sm:px-4 py-3 text-xs font-semibold tracking-tight transition-colors ${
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
              <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-medium text-slate-500">
                  {view === 'parents'
                    ? `${track.title} — Family-Friendly Parents Overview (KG3–G12)`
                    : `${track.title} — ${phase.label} (${phase.grades}) Learning Outcomes`}
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {track.learningOutcomesPdfUrl && (
                    <a
                      href={track.learningOutcomesPdfUrl}
                      download
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#2C1B54] px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#6843E6]"
                    >
                      <Download size={13} />
                      <span>Download Learning Outcomes PDF</span>
                    </a>
                  )}
                  <div className="flex gap-1">
                    <button
                      onClick={() => setZoom((z) => Math.max(0.5, z - 0.25))}
                      aria-label="Zoom out"
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:bg-slate-50 active:scale-95"
                    >
                      <ZoomOut size={14} />
                    </button>
                    <button
                      onClick={() => setZoom((z) => Math.min(3, z + 0.25))}
                      aria-label="Zoom in"
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:bg-slate-50 active:scale-95"
                    >
                      <ZoomIn size={14} />
                    </button>
                  </div>
                </div>
              </div>
              <div className="flex min-h-[380px] items-center justify-center overflow-auto rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm">
                <img
                  src={image}
                  alt={`${phase.label} – ${view}`}
                  className="max-h-[540px] w-auto rounded-lg object-contain transition-transform duration-200"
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

          {tab === 'book' && (() => {
            const currentBook = content.books && content.books[selectedBookIndex]
              ? content.books[selectedBookIndex]
              : { label: 'Book Sample', url: content.bookSampleUrl, downloadUrl: content.bookDownloadUrl };
            const sampleUrl = currentBook.url;
            const downloadUrl = currentBook.downloadUrl || currentBook.url;

            return (
              <div className="p-6">
                {content.books && content.books.length > 1 && (
                  <div className="mb-4 flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold text-slate-500 mr-1">Choose Edition:</span>
                    {content.books.map((b, idx) => (
                      <button
                        key={b.label}
                        onClick={() => setSelectedBookIndex(idx)}
                        className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all ${
                          idx === selectedBookIndex
                            ? 'bg-[#2C1B54] text-white shadow-sm'
                            : 'bg-white text-slate-600 border border-slate-200 hover:border-[#6843E6]/40'
                        }`}
                      >
                        {b.label}
                      </button>
                    ))}
                  </div>
                )}
                <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src="/images/digital-minds-logo.png"
                      alt="Digital Minds Publishing"
                      className="h-6 w-auto object-contain"
                    />
                    <span className="h-3.5 w-px bg-slate-200" />
                    <span className="text-xs font-medium text-slate-500">
                      {currentBook.label || 'Interactive Grade Sample'} · KG3–G12 Editions Available
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <RoyalButton
                      href="https://digitalminds-publishing.com/en/schoolbooks/"
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="secondary"
                      size="sm"
                    >
                      <BookOpen size={13} />
                      <span>All Grades &amp; Full Books Catalog</span>
                      <ExternalLink size={12} />
                    </RoyalButton>
                    <RoyalButton
                      href={downloadUrl !== '#' ? downloadUrl : sampleUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="primary"
                      size="sm"
                    >
                      <ExternalLink size={13} />
                      <span>Open Full Screen</span>
                    </RoyalButton>
                  </div>
                </div>
                <div className="aspect-[4/5] overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm sm:aspect-[16/10]">
                  <iframe
                    key={sampleUrl}
                    src={sampleUrl}
                    title="Book Sample"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                </div>
              </div>
            );
          })()}

          {tab === 'scope' && track.scopeAndSequenceUrl && (
            <div className="p-6">
              <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#2C1B54]/10 text-[#2C1B54]">
                    <FileText size={14} />
                  </span>
                  <div>
                    <span className="block text-xs font-bold text-[#0F172A]">
                      {track.title} — Official Scope &amp; Sequence ({track.id === 'business' ? 'KG3 – Grade 12' : 'Grade 1 – Grade 9'})
                    </span>
                    <span className="block text-[11px] text-slate-400">
                      Complete unit-by-unit academic syllabus &amp; progression matrix
                    </span>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <RoyalButton
                    href={track.scopeAndSequenceUrl}
                    download
                    variant="secondary"
                    size="sm"
                  >
                    <Download size={13} />
                    <span>Download PDF</span>
                  </RoyalButton>
                  <RoyalButton
                    href={track.scopeAndSequenceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="primary"
                    size="sm"
                  >
                    <ExternalLink size={13} />
                    <span>Open Full Screen</span>
                  </RoyalButton>
                </div>
              </div>
              <div className="aspect-[4/5] overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm sm:aspect-[16/10]">
                <iframe
                  src={track.scopeAndSequenceUrl}
                  title={`${track.title} Scope & Sequence`}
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
