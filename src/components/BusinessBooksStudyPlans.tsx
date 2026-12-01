import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Briefcase,
  Download,
  BookOpen,
  Calendar,
  Flag,
  X,
  FileText,
  ListChecks,
  Layers,
  Award,
} from 'lucide-react';
import {
  businessBookStages,
  businessBookGrades,
  BUSINESS_BOOKS_FULL_PDF,
  type BusinessBookGrade,
  type BusinessBookStage,
} from '../data/businessBooksData';
import MagicCard from './ui/MagicCard';
import RoyalButton from './ui/RoyalButton';
import StudyPlanFlipbook, { type FlipbookPage } from './StudyPlanFlipbook';

type BusinessModalState =
  | { kind: 'grade'; grade: BusinessBookGrade }
  | { kind: 'stage'; stage: BusinessBookStage; pages: FlipbookPage[] };

export default function BusinessBooksStudyPlans() {
  const [activeStageKey, setActiveStageKey] = useState<BusinessBookStage['key']>('kg3_g3');
  const [modalState, setModalState] = useState<BusinessModalState | null>(null);
  const [modalView, setModalView] = useState<'flipbook' | 'units'>('flipbook');

  const activeStage =
    businessBookStages.find((s) => s.key === activeStageKey) || businessBookStages[0];

  const stageGrades = businessBookGrades.filter((g) => g.stageKey === activeStage.key);

  const openGradeFlipbook = (grade: BusinessBookGrade) => {
    setModalState({ kind: 'grade', grade });
    setModalView('flipbook');
  };

  const openStageFlipbook = (stage: BusinessBookStage) => {
    const grades = businessBookGrades.filter((g) => g.stageKey === stage.key);
    const pages: FlipbookPage[] = grades.flatMap((g) => [
      {
        image: g.p1Image,
        label: `${g.gradeLabel} · Page 1 (${g.weeksCount} Weeks · ${g.unitsCount} Units)`,
      },
      {
        image: g.p2Image,
        label: `${g.gradeLabel} · Page 2 (Detailed Lessons & Project Days)`,
      },
    ]);
    setModalState({ kind: 'stage', stage, pages });
    setModalView('flipbook');
  };

  return (
    <section
      id="business-study-plans"
      className="relative border-t border-[#D6C0FC]/40 bg-gradient-to-b from-white via-[#F7F6FF] to-white py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Header Row */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#6843E6]/25 bg-[#D6C0FC]/35 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#150568]">
              <Briefcase size={14} className="text-[#6843E6]" />
              Business Books Study Plans · KG3 – Grade 12
            </div>
            <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-[#150568] sm:text-4xl">
              Business &amp; Entrepreneurship Study Plans
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#64748B]">
              14 comprehensive school-year roadmaps from KG3 through Grade 12—featuring structured
              units, Project &amp; Business Days, and interactive 3D flipbooks (including both
              Grade 12 pathways).
            </p>
          </motion.div>

          {/* Full KG3-G12 Catalog PDF */}
          <div className="shrink-0">
            <RoyalButton
              href={BUSINESS_BOOKS_FULL_PDF}
              download
              variant="primary"
              size="md"
            >
              <Download size={15} />
              <span>Download Full Catalog PDF (KG3–G12)</span>
            </RoyalButton>
          </div>
        </div>

        {/* 4 Stage Tabs */}
        <div className="mt-10 flex gap-2.5 overflow-x-auto pb-2">
          {businessBookStages.map((stage) => {
            const isActive = stage.key === activeStageKey;
            const count = businessBookGrades.filter((g) => g.stageKey === stage.key).length;
            return (
              <button
                key={stage.key}
                type="button"
                onClick={() => setActiveStageKey(stage.key)}
                className={`group flex shrink-0 flex-col items-start rounded-2xl border px-4 py-3 text-left transition-all duration-200 ${
                  isActive
                    ? 'border-[#150568] bg-[#150568] text-white shadow-md shadow-[#150568]/15'
                    : 'border-slate-200 bg-white text-[#150568] hover:border-[#6843E6]/50'
                }`}
              >
                <span className="text-xs font-bold tracking-tight sm:text-sm">
                  {stage.label}
                </span>
                <span
                  className={`mt-0.5 text-[11px] font-medium ${
                    isActive ? 'text-[#D6C0FC]' : 'text-slate-500'
                  }`}
                >
                  {stage.shortLabel} · {count} Plans
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Stage Banner */}
        <div className="mt-4 flex flex-col gap-3 rounded-2xl border border-[#D6C0FC]/60 bg-white px-5 py-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#D6C0FC]/40 text-[#150568]">
              <FileText size={16} />
            </span>
            <div>
              <p className="text-sm font-bold text-[#150568]">
                {activeStage.label} ({activeStage.gradeRange})
              </p>
              <p className="text-xs text-[#64748B]">{activeStage.description}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => openStageFlipbook(activeStage)}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6843E6] hover:text-[#150568] transition-colors"
            >
              <BookOpen size={14} />
              <span>Flip Stage Book</span>
            </button>
            <a
              href={activeStage.pdfUrl}
              download
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#D6C0FC]/35 px-3.5 py-2 text-xs font-bold text-[#150568] transition hover:bg-[#D6C0FC]/60"
            >
              <Download size={14} />
              <span>Download Stage PDF ({activeStage.shortLabel})</span>
            </a>
          </div>
        </div>

        {/* Grade 12 Dual Pathway Notice (only in High School tab for crystal clarity) */}
        {activeStage.key === 'g10_g12' && (
          <div className="mt-4 grid gap-3 rounded-2xl border border-[#6843E6]/25 bg-[#F7F6FF] p-4 sm:grid-cols-2">
            <div className="flex items-start gap-2.5 rounded-xl bg-white p-3 border border-[#D6C0FC]/50">
              <Award size={16} className="mt-0.5 shrink-0 text-[#6843E6]" />
              <div>
                <p className="text-xs font-bold text-[#150568]">
                  Grade 12 · Independent (28 Weeks · 4 Units)
                </p>
                <p className="mt-0.5 text-[11px] text-[#64748B]">
                  Comprehensive standalone senior capstone track covering entrepreneurship, finance,
                  ESG/governance &amp; boardroom strategy.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5 rounded-xl bg-white p-3 border border-[#38BDF8]/40">
              <Layers size={16} className="mt-0.5 shrink-0 text-[#0096D6]" />
              <div>
                <p className="text-xs font-bold text-[#150568]">
                  Grade 12 · Mini MBA (24 Weeks · 3 Units)
                </p>
                <p className="mt-0.5 text-[11px] text-[#64748B]">
                  Alternative Mini MBA Pathway focused on executive leadership, capital allocation,
                  crisis strategy, and decision frameworks.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Grade Cards Grid */}
        <div
          className={`mt-8 grid gap-6 sm:grid-cols-2 ${
            stageGrades.length === 4 ? 'lg:grid-cols-2' : 'lg:grid-cols-3'
          }`}
        >
          {stageGrades.map((gradeItem) => {
            const isG12Ind = gradeItem.id === 'grade_12_independent';
            const isG12Mba = gradeItem.id === 'grade_12_mini_mba';

            return (
              <MagicCard
                key={gradeItem.id}
                theme="light"
                className={`flex flex-col justify-between overflow-hidden bg-white p-0 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_35px_rgba(21,5,104,0.08)] ${
                  isG12Ind
                    ? 'border-[#6843E6]/40 ring-1 ring-[#6843E6]/15'
                    : isG12Mba
                    ? 'border-[#38BDF8]/50 ring-1 ring-[#38BDF8]/20'
                    : 'hover:border-[#6843E6]/35'
                }`}
              >
                <div>
                  {/* Thumbnail Preview of Page 1 */}
                  <button
                    type="button"
                    onClick={() => openGradeFlipbook(gradeItem)}
                    className="group relative block aspect-[16/10] w-full overflow-hidden border-b border-slate-100 bg-[#F7F6FF] text-left"
                  >
                    <img
                      src={gradeItem.p1Image}
                      alt={`${gradeItem.gradeLabel} Business Study Plan Page 1`}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#150568]/80 via-transparent to-transparent opacity-85" />
                    <div className="absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-[#150568] shadow-sm">
                        {gradeItem.gradeLabel}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-1 text-[10px] font-bold backdrop-blur-sm ${
                          isG12Ind
                            ? 'bg-[#6843E6] text-white'
                            : isG12Mba
                            ? 'bg-[#0096D6] text-white'
                            : 'bg-[#150568]/85 text-[#D6C0FC]'
                        }`}
                      >
                        {gradeItem.weeksCount} Weeks · {gradeItem.unitsCount} Units
                      </span>
                    </div>
                  </button>

                  {/* Card Content */}
                  <div className="p-5">
                    {gradeItem.pathwayBadge && (
                      <div
                        className={`mb-2.5 inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                          isG12Ind
                            ? 'bg-[#D6C0FC]/50 text-[#150568]'
                            : 'bg-[#38BDF8]/15 text-[#0096D6]'
                        }`}
                      >
                        {gradeItem.pathwayBadge}
                      </div>
                    )}

                    <h3 className="font-heading text-base font-bold leading-snug text-[#150568]">
                      {gradeItem.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#64748B] line-clamp-2">
                      {gradeItem.subtitle}
                    </p>

                    {/* Units + Project & Business Days List */}
                    <div className="mt-4 space-y-2 border-t border-slate-100 pt-3.5">
                      {gradeItem.units.map((unit) => (
                        <div
                          key={unit.number}
                          className="rounded-xl border border-slate-100 bg-[#F7F6FF]/70 px-3 py-2"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <p className="text-xs font-bold text-[#150568] leading-snug">
                              <span className="text-[#6843E6] mr-1">
                                Unit {unit.number}:
                              </span>
                              {unit.title}
                            </p>
                          </div>
                          <div className="mt-1 flex items-center gap-1.5 text-[11px] font-medium text-[#6843E6]">
                            <Flag size={11} className="shrink-0 text-[#0096D6]" />
                            <span>{unit.projectDay}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="grid grid-cols-2 gap-2.5 border-t border-slate-100 bg-[#F7F6FF]/60 p-4">
                  <button
                    type="button"
                    onClick={() => openGradeFlipbook(gradeItem)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-[#150568] transition hover:border-[#6843E6]/50 hover:text-[#6843E6]"
                  >
                    <BookOpen size={13} />
                    <span>Preview Flipbook</span>
                  </button>
                  <a
                    href={gradeItem.pdfUrl}
                    download
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#150568] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#6843E6]"
                  >
                    <Download size={13} />
                    <span>Download PDF</span>
                  </a>
                </div>
              </MagicCard>
            );
          })}
        </div>
      </div>

      {/* Interactive 3D Flipbook & Units Breakdown Modal */}
      <AnimatePresence>
        {modalState && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-slate-900/60 p-3 sm:p-5 backdrop-blur-md"
            onClick={() => setModalState(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[95vh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
            >
              {/* Modal Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 sm:px-6">
                {modalState.kind === 'grade' ? (
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[#150568] px-2.5 py-0.5 text-[11px] font-bold text-white">
                        {modalState.grade.gradeLabel}
                      </span>
                      <span className="rounded-full bg-[#D6C0FC]/50 px-2.5 py-0.5 text-[11px] font-bold text-[#150568]">
                        {modalState.grade.weeksCount} Weeks · {modalState.grade.unitsCount} Units
                      </span>
                      <span className="text-xs font-semibold text-[#6843E6]">
                        {modalState.grade.stageLabel}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#64748B]">
                      {modalState.grade.title} — {modalState.grade.subtitle}
                    </p>
                  </div>
                ) : (
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-[#150568] px-2.5 py-0.5 text-[11px] font-bold text-white">
                        {modalState.stage.gradeRange}
                      </span>
                      <span className="text-xs font-semibold text-[#6843E6]">
                        {modalState.stage.label}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#64748B]">
                      {modalState.stage.description}
                    </p>
                  </div>
                )}

                <div className="flex items-center gap-2">
                  <a
                    href={
                      modalState.kind === 'grade'
                        ? modalState.grade.pdfUrl
                        : modalState.stage.pdfUrl
                    }
                    download
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#150568] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#6843E6]"
                  >
                    <Download size={13} />
                    <span>
                      {modalState.kind === 'grade'
                        ? 'Download Grade PDF'
                        : 'Download Stage PDF'}
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setModalState(null)}
                    className="rounded-full p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-800"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              {/* Modal View Switcher (when inspecting a single Grade) */}
              {modalState.kind === 'grade' && (
                <div className="flex items-center gap-2 border-b border-slate-100 bg-[#F7F6FF] px-5 py-2.5 sm:px-6">
                  <button
                    type="button"
                    onClick={() => setModalView('flipbook')}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                      modalView === 'flipbook'
                        ? 'bg-white text-[#150568] shadow-sm border border-[#D6C0FC]'
                        : 'text-slate-500 hover:text-[#150568]'
                    }`}
                  >
                    <BookOpen size={13} />
                    <span>Interactive Flipbook (Pages 1–2)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalView('units')}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                      modalView === 'units'
                        ? 'bg-white text-[#150568] shadow-sm border border-[#D6C0FC]'
                        : 'text-slate-500 hover:text-[#150568]'
                    }`}
                  >
                    <ListChecks size={13} />
                    <span>
                      Units &amp; Weekly Plan ({modalState.grade.weeksCount} Weeks)
                    </span>
                  </button>
                </div>
              )}

              {/* Modal Body */}
              <div className="flex-1 overflow-auto bg-[#F7F6FF] p-4 sm:p-6">
                {modalState.kind === 'stage' ? (
                  <StudyPlanFlipbook pages={modalState.pages} />
                ) : modalView === 'flipbook' ? (
                  <StudyPlanFlipbook
                    pages={[
                      {
                        image: modalState.grade.p1Image,
                        label: `${modalState.grade.gradeLabel} · Page 1 (Overview & Units)`,
                      },
                      {
                        image: modalState.grade.p2Image,
                        label: `${modalState.grade.gradeLabel} · Page 2 (${modalState.grade.weeksCount} Weeks & Project Days)`,
                      },
                    ]}
                  />
                ) : (
                  <div className="space-y-5">
                    {modalState.grade.units.map((unit) => (
                      <div
                        key={unit.number}
                        className="overflow-hidden rounded-2xl border border-[#D6C0FC]/60 bg-white shadow-sm"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-[#F7F6FF] px-5 py-3.5">
                          <div className="flex items-center gap-2.5">
                            <span className="rounded-lg bg-[#150568] px-2.5 py-1 text-xs font-bold text-white">
                              Unit {unit.number}
                            </span>
                            <h4 className="font-heading text-sm font-bold text-[#150568] sm:text-base">
                              {unit.title}
                            </h4>
                          </div>
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D6C0FC]/50 px-3 py-1 text-xs font-bold text-[#150568]">
                            <Calendar size={12} className="text-[#6843E6]" />
                            {unit.projectDay}
                          </span>
                        </div>

                        <div className="grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-3">
                          {unit.lessons.map((lesson) => (
                            <div
                              key={lesson.num}
                              className="rounded-xl border border-slate-100 bg-[#F7F6FF]/50 p-3.5"
                            >
                              <span className="inline-block rounded bg-[#6843E6]/10 px-2 py-0.5 text-[10px] font-bold text-[#6843E6]">
                                Week {lesson.num}
                              </span>
                              <p className="mt-1.5 text-xs font-bold text-[#150568]">
                                {lesson.title}
                              </p>
                              <p className="mt-1 text-[11px] leading-relaxed text-[#64748B]">
                                {lesson.desc}
                              </p>
                            </div>
                          ))}
                        </div>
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
