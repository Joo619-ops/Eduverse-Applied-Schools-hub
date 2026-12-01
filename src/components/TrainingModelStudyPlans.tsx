import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Layers,
  Download,
  Eye,
  Code2,
  Brain,
  ShieldCheck,
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  FileText,
  ListChecks,
} from 'lucide-react';
import {
  trainingStages,
  trainingLevels,
  type TrainingLevel,
} from '../data/hubData';
import MagicCard from './ui/MagicCard';
import RoyalButton from './ui/RoyalButton';

export default function TrainingModelStudyPlans() {
  const [activeStageId, setActiveStageId] = useState<string>(trainingStages[0].id);
  const [previewLevel, setPreviewLevel] = useState<TrainingLevel | null>(null);
  const [previewPage, setPreviewPage] = useState<1 | 2>(1);
  const [modalView, setModalView] = useState<'pages' | 'lessons'>('pages');
  const [zoom, setZoom] = useState<number>(1);

  const activeStage =
    trainingStages.find((s) => s.id === activeStageId) || trainingStages[0];

  const stageLevels = trainingLevels
    .filter((lvl) => lvl.stageId === activeStage.id)
    .sort((a, b) => a.level - b.level);

  const openPreview = (lvl: TrainingLevel) => {
    setPreviewLevel(lvl);
    setPreviewPage(1);
    setModalView('pages');
    setZoom(1);
  };

  return (
    <section
      id="study-plans"
      className="relative border-t border-slate-200/70 bg-[#F7F9FC] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#6843E6]/20 bg-[#6843E6]/5 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#6843E6]">
              <Layers size={14} />
              Training Model Study Plans · 24 Levels
            </div>
            <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
              Structured 24-Level Study Plans
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#64748B]">
              Each level integrates 12 applied lessons balanced across Programming, Artificial
              Intelligence, and Cybersecurity—organized into 4 progressive school stages.
            </p>
          </motion.div>

          {/* Active Stage Full PDF Download */}
          <div className="shrink-0">
            <RoyalButton
              href={activeStage.pdfUrl}
              download
              variant="primary"
              size="md"
            >
              <Download size={15} />
              <span>Download Full Stage PDF ({activeStage.levelRange})</span>
            </RoyalButton>
          </div>
        </div>

        {/* 4 Stage Tabs */}
        <div className="mt-10 flex gap-2.5 overflow-x-auto pb-2">
          {trainingStages.map((stage) => {
            const isActive = stage.id === activeStageId;
            return (
              <button
                key={stage.id}
                onClick={() => setActiveStageId(stage.id)}
                className={`group flex shrink-0 flex-col items-start rounded-2xl border px-4 py-3 text-left transition-all duration-200 ${
                  isActive
                    ? 'border-[#2C1B54] bg-[#2C1B54] text-white shadow-md shadow-[#2C1B54]/15'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-[#6843E6]/40 hover:bg-white'
                }`}
              >
                <span className="text-xs font-bold tracking-tight sm:text-sm">
                  {stage.label}
                </span>
                <span
                  className={`mt-0.5 text-[11px] font-medium ${
                    isActive ? 'text-[#C29FFA]' : 'text-slate-400'
                  }`}
                >
                  {stage.levelRange}
                </span>
              </button>
            );
          })}
        </div>

        {/* Stage Info Banner */}
        <div className="mt-4 flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#2C1B54]/10 text-[#2C1B54]">
              <FileText size={16} />
            </span>
            <div>
              <p className="text-sm font-bold text-[#0F172A]">
                {activeStage.label} ({activeStage.levelRange})
              </p>
              <p className="text-xs text-[#64748B]">{activeStage.description}</p>
            </div>
          </div>
          <a
            href={activeStage.pdfUrl}
            download
            className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#2C1B54] hover:text-[#6843E6] transition-colors"
          >
            <Download size={14} />
            <span>Download Full Stage PDF</span>
          </a>
        </div>

        {/* Level Cards Grid (Numerically Sorted) */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {stageLevels.map((lvl) => (
            <MagicCard
              key={lvl.level}
              theme="light"
              className="flex flex-col justify-between overflow-hidden bg-white p-0 transition-all duration-300 hover:-translate-y-1 hover:border-[#2C1B54]/25 hover:shadow-[0_16px_35px_rgba(44,27,84,0.06)]"
            >
              <div>
                {/* Thumbnail Preview of Page 1 */}
                <button
                  type="button"
                  onClick={() => openPreview(lvl)}
                  className="group relative block aspect-[16/10] w-full overflow-hidden border-b border-slate-100 bg-slate-100 text-left"
                >
                  <img
                    src={lvl.p1Image}
                    alt={`Level ${lvl.level} Study Plan Page 1`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#16082B]/70 via-transparent to-transparent opacity-80" />
                  <div className="absolute inset-x-3 bottom-3 flex items-center justify-between">
                    <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-[#2C1B54] shadow-sm">
                      Level {lvl.level}
                    </span>
                    <span className="rounded-full bg-[#2C1B54]/85 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-sm">
                      {lvl.stageLabel}
                    </span>
                  </div>
                </button>

                {/* Card Body: 3 Track Summaries */}
                <div className="p-5">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-slate-400">
                    <span>{lvl.sequencePosition}</span>
                    <span>12 Applied Lessons</span>
                  </div>

                  <div className="mt-3.5 space-y-2.5 text-xs leading-relaxed">
                    <div className="flex items-start gap-2">
                      <Code2 size={14} className="mt-0.5 shrink-0 text-[#6843E6]" />
                      <p className="text-slate-600 line-clamp-2">
                        <span className="font-semibold text-[#0F172A]">Programming: </span>
                        {lvl.curriculum.programming}
                      </p>
                    </div>
                    <div className="flex items-start gap-2">
                      <Brain size={14} className="mt-0.5 shrink-0 text-[#0096D6]" />
                      <p className="text-slate-600 line-clamp-2">
                        <span className="font-semibold text-[#0F172A]">AI: </span>
                        {lvl.curriculum.ai}
                      </p>
                    </div>
                    <div className="flex items-start gap-2">
                      <ShieldCheck size={14} className="mt-0.5 shrink-0 text-emerald-600" />
                      <p className="text-slate-600 line-clamp-2">
                        <span className="font-semibold text-[#0F172A]">Cybersecurity: </span>
                        {lvl.curriculum.cybersecurity}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="grid grid-cols-2 gap-2.5 border-t border-slate-100 bg-[#F7F9FC]/60 p-4">
                <button
                  type="button"
                  onClick={() => openPreview(lvl)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-[#0F172A] transition hover:border-[#2C1B54]/40 hover:text-[#2C1B54]"
                >
                  <Eye size={13} />
                  <span>Preview Pages</span>
                </button>
                <a
                  href={lvl.pdfUrl}
                  download
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#2C1B54] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#3B2570]"
                >
                  <Download size={13} />
                  <span>Download Level PDF</span>
                </a>
              </div>
            </MagicCard>
          ))}
        </div>
      </div>

      {/* Interactive Level Preview Modal (p1 & p2 + 12 Lessons) */}
      <AnimatePresence>
        {previewLevel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-slate-900/50 p-3 sm:p-5 backdrop-blur-md"
            onClick={() => setPreviewLevel(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
            >
              {/* Modal Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 sm:px-6">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-[#2C1B54] px-2.5 py-0.5 text-[11px] font-bold text-white">
                      Level {previewLevel.level}
                    </span>
                    <span className="text-xs font-semibold text-[#6843E6]">
                      {previewLevel.stageLabel}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#64748B]">
                    {previewLevel.sourceBasis} · {previewLevel.domainBalance}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={previewLevel.pdfUrl}
                    download
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#2C1B54] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#3B2570]"
                  >
                    <Download size={13} />
                    <span>Download Level PDF</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setPreviewLevel(null)}
                    className="rounded-full p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-800"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              {/* Modal Controls Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-[#F7F9FC] px-5 py-2.5 sm:px-6">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setModalView('pages')}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                      modalView === 'pages'
                        ? 'bg-white text-[#2C1B54] shadow-sm border border-slate-200'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    <Eye size={13} />
                    <span>Study Plan Pages</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalView('lessons')}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                      modalView === 'lessons'
                        ? 'bg-white text-[#2C1B54] shadow-sm border border-slate-200'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    <ListChecks size={13} />
                    <span>12 Lessons Matrix</span>
                  </button>
                </div>

                {modalView === 'pages' && (
                  <div className="flex items-center gap-2">
                    <div className="flex items-center rounded-lg border border-slate-200 bg-white p-0.5">
                      <button
                        type="button"
                        onClick={() => setPreviewPage(1)}
                        className={`rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                          previewPage === 1
                            ? 'bg-[#2C1B54] text-white'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        Page 1
                      </button>
                      <button
                        type="button"
                        onClick={() => setPreviewPage(2)}
                        className={`rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                          previewPage === 2
                            ? 'bg-[#2C1B54] text-white'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        Page 2
                      </button>
                    </div>

                    <div className="hidden sm:flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setZoom((z) => Math.max(0.75, z - 0.25))}
                        className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:bg-slate-50"
                      >
                        <ZoomOut size={13} />
                      </button>
                      <button
                        type="button"
                        onClick={() => setZoom((z) => Math.min(2.25, z + 0.25))}
                        className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:bg-slate-50"
                      >
                        <ZoomIn size={13} />
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Modal Body */}
              <div className="flex-1 overflow-auto bg-[#F7F9FC] p-4 sm:p-6">
                {modalView === 'pages' ? (
                  <div className="relative flex flex-col items-center">
                    <div className="flex w-full items-center justify-between gap-3">
                      <button
                        type="button"
                        disabled={previewPage === 1}
                        onClick={() => setPreviewPage(1)}
                        className="hidden sm:flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:bg-slate-50 disabled:opacity-30"
                      >
                        <ChevronLeft size={18} />
                      </button>

                      <div className="flex-1 overflow-auto rounded-2xl border border-slate-200 bg-white p-2 sm:p-4 shadow-sm">
                        <img
                          src={
                            previewPage === 1
                              ? previewLevel.p1Image
                              : previewLevel.p2Image
                          }
                          alt={`Level ${previewLevel.level} Page ${previewPage}`}
                          className="mx-auto max-h-[65vh] w-auto rounded-lg object-contain transition-transform duration-200"
                          style={{
                            transform: `scale(${zoom})`,
                            transformOrigin: 'center top',
                          }}
                        />
                      </div>

                      <button
                        type="button"
                        disabled={previewPage === 2}
                        onClick={() => setPreviewPage(2)}
                        className="hidden sm:flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:bg-slate-50 disabled:opacity-30"
                      >
                        <ChevronRight size={18} />
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="grid gap-3 sm:grid-cols-2">
                    {previewLevel.lessons.map((lesson) => (
                      <div
                        key={lesson.number}
                        className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-md bg-[#2C1B54]/10 px-2 py-0.5 text-[11px] font-bold text-[#2C1B54]">
                            Lesson {lesson.number}
                          </span>
                          <span className="text-[11px] font-semibold text-[#6843E6]">
                            {lesson.domain}
                          </span>
                        </div>
                        <h4 className="mt-2 text-sm font-bold text-[#0F172A]">
                          {lesson.title}
                        </h4>
                        <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                          {lesson.gain}
                        </p>
                        <p className="mt-2 text-[11px] font-medium text-slate-400">
                          {lesson.source}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
