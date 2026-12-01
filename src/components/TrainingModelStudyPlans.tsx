import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Layers,
  Download,
  BookOpen,
  Code2,
  Brain,
  ShieldCheck,
  Rocket,
  X,
  FileText,
  ListChecks,
  GraduationCap,
  HeartHandshake,
  Sparkles,
} from 'lucide-react';
import {
  trainingStages,
  trainingLevels,
  bookStages,
  bookGrades,
  BOOK_MODEL_FULL_PDF,
  type TrainingLevel,
  type TrainingStage,
  type BookGrade,
  type BookStage,
} from '../data/hubData';
import MagicCard from './ui/MagicCard';
import RoyalButton from './ui/RoyalButton';
import StudyPlanFlipbook, { type FlipbookPage } from './StudyPlanFlipbook';

type StudyModelKind = 'book' | 'training';

type ModalState =
  | { kind: 'training-level'; level: TrainingLevel }
  | { kind: 'training-stage'; stage: TrainingStage; pages: FlipbookPage[] }
  | { kind: 'book-grade'; grade: BookGrade }
  | { kind: 'book-stage'; stage: BookStage; pages: FlipbookPage[] };

export default function TrainingModelStudyPlans() {
  const [activeModel, setActiveModel] = useState<StudyModelKind>('book');
  const [activeBookStageId, setActiveBookStageId] = useState<string>(bookStages[0].id);
  const [activeTrainingStageId, setActiveTrainingStageId] = useState<string>(
    trainingStages[0].id
  );
  const [modalState, setModalState] = useState<ModalState | null>(null);
  const [modalView, setModalView] = useState<'flipbook' | 'matrix'>('flipbook');

  const activeBookStage =
    bookStages.find((s) => s.id === activeBookStageId) || bookStages[0];
  const currentBookGrades = bookGrades
    .filter((g) => g.stageId === activeBookStage.id)
    .sort((a, b) => a.grade - b.grade);

  const activeTrainingStage =
    trainingStages.find((s) => s.id === activeTrainingStageId) || trainingStages[0];
  const currentTrainingLevels = trainingLevels
    .filter((lvl) => lvl.stageId === activeTrainingStage.id)
    .sort((a, b) => a.level - b.level);

  const openBookGradeFlipbook = (grade: BookGrade) => {
    setModalState({ kind: 'book-grade', grade });
    setModalView('flipbook');
  };

  const openBookStageFlipbook = (stage: BookStage) => {
    const grades = bookGrades
      .filter((g) => g.stageId === stage.id)
      .sort((a, b) => a.grade - b.grade);
    const pages: FlipbookPage[] = grades.flatMap((g) => [
      { image: g.p1Image, label: `Grade ${g.grade} · Overview & 3 Tech Tracks` },
      { image: g.p2Image, label: `Grade ${g.grade} · 11-Week Term & Parents' Corner` },
    ]);
    setModalState({ kind: 'book-stage', stage, pages });
    setModalView('flipbook');
  };

  const openTrainingLevelFlipbook = (lvl: TrainingLevel) => {
    setModalState({ kind: 'training-level', level: lvl });
    setModalView('flipbook');
  };

  const openTrainingStageFlipbook = (stage: TrainingStage) => {
    const levels = trainingLevels
      .filter((lvl) => lvl.stageId === stage.id)
      .sort((a, b) => a.level - b.level);
    const pages: FlipbookPage[] = levels.flatMap((lvl) => [
      { image: lvl.p1Image, label: `Level ${lvl.level} · Overview & Curriculum` },
      { image: lvl.p2Image, label: `Level ${lvl.level} · 12 Applied Lessons` },
    ]);
    setModalState({ kind: 'training-stage', stage, pages });
    setModalView('flipbook');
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
              Academic Study Plans · Tech Book &amp; Training Models
            </div>
            <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
              Complete Term &amp; Intensive Study Plans
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#64748B]">
              Switch between our 11-Week Tech Book Curriculum (Grades 1–9) and our 24-Level
              Applied Intensive Track—complete with interactive 3D flipbooks and downloadable PDFs.
            </p>
          </motion.div>

          {/* Primary Master Action */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {activeModel === 'book' ? (
              <RoyalButton href={BOOK_MODEL_FULL_PDF} download variant="primary" size="md">
                <Download size={15} />
                <span>Download Full Book Model PDF (G1–G9)</span>
              </RoyalButton>
            ) : (
              <RoyalButton
                href={activeTrainingStage.pdfUrl}
                download
                variant="primary"
                size="md"
              >
                <Download size={15} />
                <span>Download Full Stage PDF ({activeTrainingStage.levelRange})</span>
              </RoyalButton>
            )}
          </div>
        </div>

        {/* ── Model Switcher (Book Model vs Training Model) ── */}
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <button
            type="button"
            onClick={() => setActiveModel('book')}
            className={`group relative flex flex-col items-start rounded-3xl border p-5 text-left transition-all duration-200 sm:p-6 ${
              activeModel === 'book'
                ? 'border-[#2C1B54] bg-[#2C1B54] text-white shadow-xl shadow-[#2C1B54]/15'
                : 'border-slate-200 bg-white text-[#0F172A] hover:border-[#6843E6]/40'
            }`}
          >
            <div className="flex w-full items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                    activeModel === 'book'
                      ? 'bg-white/15 text-[#C29FFA]'
                      : 'bg-[#2C1B54]/10 text-[#2C1B54]'
                  }`}
                >
                  <GraduationCap size={18} />
                </span>
                <div>
                  <div className="font-heading text-base font-bold sm:text-lg">
                    Tech Book Model
                  </div>
                  <div
                    className={`text-xs font-semibold ${
                      activeModel === 'book' ? 'text-[#C29FFA]' : 'text-[#6843E6]'
                    }`}
                  >
                    Grades 1–9 • 11-Week Term
                  </div>
                </div>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wide ${
                  activeModel === 'book'
                    ? 'bg-white text-[#2C1B54]'
                    : 'bg-slate-100 text-slate-500'
                }`}
              >
                9 Grades
              </span>
            </div>
            <p
              className={`mt-3 text-xs leading-relaxed sm:text-sm ${
                activeModel === 'book' ? 'text-slate-200' : 'text-[#64748B]'
              }`}
            >
              Schoolbook curriculum synced with the academic term (11 weeks: 4 Coding + 4 AI + 2
              Cybersecurity + 1 Final Tech Capstone Project + Parents&apos; Corner).
            </p>
          </button>

          <button
            type="button"
            onClick={() => setActiveModel('training')}
            className={`group relative flex flex-col items-start rounded-3xl border p-5 text-left transition-all duration-200 sm:p-6 ${
              activeModel === 'training'
                ? 'border-[#2C1B54] bg-[#2C1B54] text-white shadow-xl shadow-[#2C1B54]/15'
                : 'border-slate-200 bg-white text-[#0F172A] hover:border-[#6843E6]/40'
            }`}
          >
            <div className="flex w-full items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                    activeModel === 'training'
                      ? 'bg-white/15 text-[#C29FFA]'
                      : 'bg-[#2C1B54]/10 text-[#2C1B54]'
                  }`}
                >
                  <Sparkles size={18} />
                </span>
                <div>
                  <div className="font-heading text-base font-bold sm:text-lg">
                    Training Model
                  </div>
                  <div
                    className={`text-xs font-semibold ${
                      activeModel === 'training' ? 'text-[#C29FFA]' : 'text-[#6843E6]'
                    }`}
                  >
                    24 Levels • Applied Intensive
                  </div>
                </div>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wide ${
                  activeModel === 'training'
                    ? 'bg-white text-[#2C1B54]'
                    : 'bg-slate-100 text-slate-500'
                }`}
              >
                24 Levels
              </span>
            </div>
            <p
              className={`mt-3 text-xs leading-relaxed sm:text-sm ${
                activeModel === 'training' ? 'text-slate-200' : 'text-[#64748B]'
              }`}
            >
              Progressive intensive applied program (12 lessons per level: 4 Programming + 4 AI +
              4 Cybersecurity) extending through High School (Grade 10+).
            </p>
          </button>
        </div>

        {/* ═══════════════════════════════════════════════════════════════════════ */}
        {/* MODEL A: BOOK MODEL (Grades 1–9 across 3 Stages)                        */}
        {/* ═══════════════════════════════════════════════════════════════════════ */}
        {activeModel === 'book' && (
          <div className="mt-8">
            {/* 3 Stage Tabs */}
            <div className="flex gap-2.5 overflow-x-auto pb-2">
              {bookStages.map((stage) => {
                const isActive = stage.id === activeBookStageId;
                return (
                  <button
                    key={stage.id}
                    onClick={() => setActiveBookStageId(stage.id)}
                    className={`group flex shrink-0 flex-col items-start rounded-2xl border px-4 py-3 text-left transition-all duration-200 ${
                      isActive
                        ? 'border-[#2C1B54] bg-[#2C1B54] text-white shadow-md shadow-[#2C1B54]/15'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-[#6843E6]/40'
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
                      {stage.gradeRange}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Book Stage Action Banner */}
            <div className="mt-4 flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#2C1B54]/10 text-[#2C1B54]">
                  <FileText size={16} />
                </span>
                <div>
                  <p className="text-sm font-bold text-[#0F172A]">
                    {activeBookStage.label} ({activeBookStage.gradeRange})
                  </p>
                  <p className="text-xs text-[#64748B]">{activeBookStage.description}</p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-4 shrink-0">
                <button
                  type="button"
                  onClick={() => openBookStageFlipbook(activeBookStage)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6843E6] hover:text-[#2C1B54] transition-colors"
                >
                  <BookOpen size={14} />
                  <span>Flip Stage Book</span>
                </button>
                <a
                  href={activeBookStage.pdfUrl}
                  download
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2C1B54] hover:text-[#6843E6] transition-colors"
                >
                  <Download size={14} />
                  <span>Download Full Stage PDF</span>
                </a>
              </div>
            </div>

            {/* Book Model Grade Cards (Numerically Sorted Grades 1–9) */}
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {currentBookGrades.map((gradeItem) => (
                <MagicCard
                  key={gradeItem.grade}
                  theme="light"
                  className="flex flex-col justify-between overflow-hidden bg-white p-0 transition-all duration-300 hover:-translate-y-1 hover:border-[#2C1B54]/25 hover:shadow-[0_16px_35px_rgba(44,27,84,0.06)]"
                >
                  <div>
                    {/* Thumbnail Preview of Grade Page 1 */}
                    <button
                      type="button"
                      onClick={() => openBookGradeFlipbook(gradeItem)}
                      className="group relative block aspect-[16/10] w-full overflow-hidden border-b border-slate-100 bg-slate-100 text-left"
                    >
                      <img
                        src={gradeItem.p1Image}
                        alt={`Grade ${gradeItem.grade} Book Study Plan Page 1`}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#16082B]/75 via-transparent to-transparent opacity-85" />
                      <div className="absolute inset-x-3 bottom-3 flex items-center justify-between">
                        <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-[#2C1B54] shadow-sm">
                          Grade {gradeItem.grade}
                        </span>
                        <span className="rounded-full bg-[#2C1B54]/85 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-sm">
                          11-Week Term
                        </span>
                      </div>
                    </button>

                    {/* Card Body: 3 Tech Tracks + Week 11 Capstone */}
                    <div className="p-5">
                      <div className="flex items-center justify-between text-[11px] font-semibold text-slate-400">
                        <span>{gradeItem.stage}</span>
                        <span>3 Tech Tracks + Capstone</span>
                      </div>

                      <div className="mt-3.5 space-y-2 text-xs leading-relaxed">
                        <div className="flex items-start gap-2">
                          <Code2 size={14} className="mt-0.5 shrink-0 text-[#6843E6]" />
                          <p className="text-slate-600 line-clamp-2">
                            <span className="font-semibold text-[#0F172A]">Coding: </span>
                            {gradeItem.tracks.coding}
                          </p>
                        </div>
                        <div className="flex items-start gap-2">
                          <Brain size={14} className="mt-0.5 shrink-0 text-[#0096D6]" />
                          <p className="text-slate-600 line-clamp-2">
                            <span className="font-semibold text-[#0F172A]">AI: </span>
                            {gradeItem.tracks.ai}
                          </p>
                        </div>
                        <div className="flex items-start gap-2">
                          <ShieldCheck
                            size={14}
                            className="mt-0.5 shrink-0 text-emerald-600"
                          />
                          <p className="text-slate-600 line-clamp-2">
                            <span className="font-semibold text-[#0F172A]">
                              Cybersecurity:{' '}
                            </span>
                            {gradeItem.tracks.cybersecurity}
                          </p>
                        </div>
                        <div className="flex items-start gap-2">
                          <Rocket size={14} className="mt-0.5 shrink-0 text-[#2C1B54]" />
                          <p className="text-slate-600 line-clamp-2">
                            <span className="font-semibold text-[#0F172A]">
                              Week 11 Capstone:{' '}
                            </span>
                            {gradeItem.tracks.capstone}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer Actions */}
                  <div className="grid grid-cols-2 gap-2.5 border-t border-slate-100 bg-[#F7F9FC]/60 p-4">
                    <button
                      type="button"
                      onClick={() => openBookGradeFlipbook(gradeItem)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-[#0F172A] transition hover:border-[#2C1B54]/40 hover:text-[#2C1B54]"
                    >
                      <BookOpen size={13} />
                      <span>Preview Study Plan</span>
                    </button>
                    <a
                      href={gradeItem.pdfUrl}
                      download
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#2C1B54] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#3B2570]"
                    >
                      <Download size={13} />
                      <span>Download Grade PDF</span>
                    </a>
                  </div>
                </MagicCard>
              ))}
            </div>
          </div>
        )}

        {/* ═══════════════════════════════════════════════════════════════════════ */}
        {/* MODEL B: TRAINING MODEL (24 Levels across 4 Stages)                     */}
        {/* ═══════════════════════════════════════════════════════════════════════ */}
        {activeModel === 'training' && (
          <div className="mt-8">
            {/* 4 Stage Tabs */}
            <div className="flex gap-2.5 overflow-x-auto pb-2">
              {trainingStages.map((stage) => {
                const isActive = stage.id === activeTrainingStageId;
                return (
                  <button
                    key={stage.id}
                    onClick={() => setActiveTrainingStageId(stage.id)}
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
                    {activeTrainingStage.label} ({activeTrainingStage.levelRange})
                  </p>
                  <p className="text-xs text-[#64748B]">
                    {activeTrainingStage.description}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-4 shrink-0">
                <button
                  type="button"
                  onClick={() => openTrainingStageFlipbook(activeTrainingStage)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6843E6] hover:text-[#2C1B54] transition-colors"
                >
                  <BookOpen size={14} />
                  <span>Flip Stage Book</span>
                </button>
                <a
                  href={activeTrainingStage.pdfUrl}
                  download
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2C1B54] hover:text-[#6843E6] transition-colors"
                >
                  <Download size={14} />
                  <span>Download Full Stage PDF</span>
                </a>
              </div>
            </div>

            {/* Level Cards Grid (Numerically Sorted) */}
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {currentTrainingLevels.map((lvl) => (
                <MagicCard
                  key={lvl.level}
                  theme="light"
                  className="flex flex-col justify-between overflow-hidden bg-white p-0 transition-all duration-300 hover:-translate-y-1 hover:border-[#2C1B54]/25 hover:shadow-[0_16px_35px_rgba(44,27,84,0.06)]"
                >
                  <div>
                    {/* Thumbnail Preview of Page 1 */}
                    <button
                      type="button"
                      onClick={() => openTrainingLevelFlipbook(lvl)}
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
                            <span className="font-semibold text-[#0F172A]">
                              Programming:{' '}
                            </span>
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
                          <ShieldCheck
                            size={14}
                            className="mt-0.5 shrink-0 text-emerald-600"
                          />
                          <p className="text-slate-600 line-clamp-2">
                            <span className="font-semibold text-[#0F172A]">
                              Cybersecurity:{' '}
                            </span>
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
                      onClick={() => openTrainingLevelFlipbook(lvl)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-[#0F172A] transition hover:border-[#2C1B54]/40 hover:text-[#2C1B54]"
                    >
                      <BookOpen size={13} />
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
        )}
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {/* SHARED INTERACTIVE 3D FLIPBOOK & LESSON MATRIX MODAL                    */}
      {/* ═══════════════════════════════════════════════════════════════════════ */}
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
                {modalState.kind === 'training-level' && (
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-[#2C1B54] px-2.5 py-0.5 text-[11px] font-bold text-white">
                        Level {modalState.level.level}
                      </span>
                      <span className="text-xs font-semibold text-[#6843E6]">
                        {modalState.level.stageLabel}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#64748B]">
                      {modalState.level.sourceBasis} · {modalState.level.domainBalance}
                    </p>
                  </div>
                )}

                {modalState.kind === 'training-stage' && (
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-[#2C1B54] px-2.5 py-0.5 text-[11px] font-bold text-white">
                        {modalState.stage.levelRange}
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

                {modalState.kind === 'book-grade' && (
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-[#2C1B54] px-2.5 py-0.5 text-[11px] font-bold text-white">
                        Grade {modalState.grade.grade}
                      </span>
                      <span className="text-xs font-semibold text-[#6843E6]">
                        {modalState.grade.stage}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#64748B]">
                      {modalState.grade.subtitle} · 11-Week Term Plan
                    </p>
                  </div>
                )}

                {modalState.kind === 'book-stage' && (
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-[#2C1B54] px-2.5 py-0.5 text-[11px] font-bold text-white">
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
                      modalState.kind === 'training-level'
                        ? modalState.level.pdfUrl
                        : modalState.kind === 'training-stage'
                        ? modalState.stage.pdfUrl
                        : modalState.kind === 'book-grade'
                        ? modalState.grade.pdfUrl
                        : modalState.stage.pdfUrl
                    }
                    download
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#2C1B54] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#3B2570]"
                  >
                    <Download size={13} />
                    <span>
                      {modalState.kind === 'training-level'
                        ? 'Download Level PDF'
                        : modalState.kind === 'book-grade'
                        ? 'Download Grade PDF'
                        : 'Download Full Stage PDF'}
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

              {/* Modal View Switcher (when viewing an individual Level or Grade) */}
              {(modalState.kind === 'training-level' ||
                modalState.kind === 'book-grade') && (
                <div className="flex items-center gap-2 border-b border-slate-100 bg-[#F7F9FC] px-5 py-2.5 sm:px-6">
                  <button
                    type="button"
                    onClick={() => setModalView('flipbook')}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                      modalView === 'flipbook'
                        ? 'bg-white text-[#2C1B54] shadow-sm border border-slate-200'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    <BookOpen size={13} />
                    <span>Interactive Flipbook</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalView('matrix')}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                      modalView === 'matrix'
                        ? 'bg-white text-[#2C1B54] shadow-sm border border-slate-200'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    <ListChecks size={13} />
                    <span>
                      {modalState.kind === 'book-grade'
                        ? "11-Week Term & Parents' Corner"
                        : '12 Lessons Matrix'}
                    </span>
                  </button>
                </div>
              )}

              {/* Modal Body */}
              <div className="flex-1 overflow-auto bg-[#F7F9FC] p-4 sm:p-6">
                {modalState.kind === 'training-stage' ||
                modalState.kind === 'book-stage' ? (
                  <StudyPlanFlipbook pages={modalState.pages} />
                ) : modalState.kind === 'training-level' ? (
                  modalView === 'flipbook' ? (
                    <StudyPlanFlipbook
                      pages={[
                        {
                          image: modalState.level.p1Image,
                          label: `Level ${modalState.level.level} · Page 1 (Overview)`,
                        },
                        {
                          image: modalState.level.p2Image,
                          label: `Level ${modalState.level.level} · Page 2 (12 Lessons)`,
                        },
                      ]}
                    />
                  ) : (
                    <div className="grid gap-3 sm:grid-cols-2">
                      {modalState.level.lessons.map((lesson) => (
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
                  )
                ) : modalView === 'flipbook' ? (
                  <StudyPlanFlipbook
                    pages={[
                      {
                        image: modalState.grade.p1Image,
                        label: `Grade ${modalState.grade.grade} · Page 1 (Overview & 3 Tech Tracks)`,
                      },
                      {
                        image: modalState.grade.p2Image,
                        label: `Grade ${modalState.grade.grade} · Page 2 (11 Weeks & Parents' Corner)`,
                      },
                    ]}
                  />
                ) : (
                  <div className="space-y-5">
                    {/* Parents' Corner Highlight */}
                    <div className="rounded-2xl border border-[#6843E6]/20 bg-white p-4 shadow-sm">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#6843E6]">
                        <HeartHandshake size={15} />
                        <span>Parents&apos; Corner</span>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#0F172A]">
                        {modalState.grade.parentsCorner}
                      </p>
                    </div>

                    {/* Weekly Lessons Grid (Week 1–10 + Week 11 Final Project) */}
                    <div className="grid gap-3 sm:grid-cols-2">
                      {modalState.grade.lessons.map((lesson) => (
                        <div
                          key={`${lesson.week}-${lesson.title}`}
                          className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="rounded-md bg-[#2C1B54]/10 px-2 py-0.5 text-[11px] font-bold text-[#2C1B54]">
                              {lesson.week}
                            </span>
                            <span className="text-[11px] font-semibold text-[#6843E6]">
                              {lesson.track}
                            </span>
                          </div>
                          <h4 className="mt-2 text-sm font-bold text-[#0F172A]">
                            {lesson.title}
                          </h4>
                          <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                            {lesson.classWork}
                          </p>
                          <div className="mt-2.5 flex flex-wrap gap-1.5">
                            {lesson.skills.map((sk) => (
                              <span
                                key={sk}
                                className="rounded-full bg-[#F7F9FC] border border-slate-200 px-2 py-0.5 text-[10px] font-medium text-slate-600"
                              >
                                {sk}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}

                      {/* Week 11 Final Capstone Project */}
                      <div className="sm:col-span-2 rounded-2xl border border-[#2C1B54]/25 bg-gradient-to-r from-[#2C1B54]/5 to-[#6843E6]/5 p-4 shadow-sm">
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-md bg-[#2C1B54] px-2.5 py-0.5 text-[11px] font-bold text-white">
                            {modalState.grade.finalProject.week} · Final Capstone
                          </span>
                          <span className="text-[11px] font-semibold text-[#2C1B54]">
                            Integrated Tech Capstone Showcase
                          </span>
                        </div>
                        <h4 className="mt-2 text-sm font-bold text-[#0F172A]">
                          {modalState.grade.finalProject.title}
                        </h4>
                        <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                          {modalState.grade.finalProject.classWork}
                        </p>
                      </div>
                    </div>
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
