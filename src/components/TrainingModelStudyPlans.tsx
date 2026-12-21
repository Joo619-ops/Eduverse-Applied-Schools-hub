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
} from 'lucide-react';
import {
  trainingStages,
  trainingLevels,
  bookStages,
  bookGrades,
  BOOK_MODEL_FULL_PDF,
  TRAINING_MODEL_FULL_PDF,
  type TrainingLevel,
  type TrainingStage,
  type BookGrade,
  type BookStage,
} from '../data/hubData';
import MagicCard from './ui/MagicCard';
import StudyPlanFlipbook, { type FlipbookPage } from './StudyPlanFlipbook';

type StudyModelKind = 'book' | 'training';

type ModalState =
  | { kind: 'training-level'; level: TrainingLevel }
  | { kind: 'training-stage'; stage: TrainingStage; pages: FlipbookPage[] }
  | { kind: 'book-grade'; grade: BookGrade }
  | { kind: 'book-stage'; stage: BookStage; pages: FlipbookPage[] };

interface Props {
  mode?: StudyModelKind;
  embedded?: boolean;
}

export default function TrainingModelStudyPlans({
  mode = 'book',
  embedded = false,
}: Props) {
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

  const innerContent = (
    <div>
      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {/* MODEL A: TECH BOOK MODEL (Grades 1–9 across 3 Stages)                   */}
      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {mode === 'book' && (
        <div>
          {/* Compact Top Bar: Description + Full PDF Download */}
          <div className="mb-5 flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#2C1B54]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#2C1B54]">
                  Tech Book Model · Grades 1–9
                </span>
                <span className="rounded-full bg-[#38BDF8]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#0096D6]">
                  School Teachers + Student Books
                </span>
              </div>
              <p className="mt-1 text-xs text-[#64748B]">
                Taught by your school&apos;s ICT teachers using supplied student textbooks &amp; LMS (11 weeks: 4 Coding + 4 AI + 2 Cybersecurity + 1 Capstone).
              </p>
            </div>
            <a
              href={BOOK_MODEL_FULL_PDF}
              download
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#2C1B54] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#3B2570]"
            >
              <Download size={14} />
              <span>Download Full Book Model PDF (G1–G9)</span>
            </a>
          </div>

          {/* 3 Stage Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {bookStages.map((stage) => {
              const isActive = stage.id === activeBookStageId;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveBookStageId(stage.id)}
                  className={`flex shrink-0 items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold transition-all ${
                    isActive
                      ? 'border-[#2C1B54] bg-[#2C1B54] text-white shadow-sm'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-[#6843E6]/40'
                  }`}
                >
                  <span>{stage.label}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] ${
                      isActive ? 'bg-white/15 text-[#C29FFA]' : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {stage.gradeRange}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Stage Quick Actions Bar */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200/70 bg-white/80 px-4 py-2.5">
            <span className="flex items-center gap-2 text-xs font-medium text-[#64748B]">
              <FileText size={14} className="text-[#2C1B54]" />
              {activeBookStage.description}
            </span>
            <div className="flex items-center gap-4 shrink-0">
              <button
                type="button"
                onClick={() => openBookStageFlipbook(activeBookStage)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6843E6] hover:text-[#2C1B54]"
              >
                <BookOpen size={13} />
                <span>Flip Stage Book</span>
              </button>
              <a
                href={activeBookStage.pdfUrl}
                download
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2C1B54] hover:text-[#6843E6]"
              >
                <Download size={13} />
                <span>Download Stage PDF</span>
              </a>
            </div>
          </div>

          {/* Compact Grade Cards (Numerically Sorted Grades 1–9) */}
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {currentBookGrades.map((gradeItem) => (
              <MagicCard
                key={gradeItem.grade}
                theme="light"
                className="flex flex-col justify-between overflow-hidden bg-white p-0 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2C1B54]/30 hover:shadow-md"
              >
                <div>
                  {/* Compact Thumbnail Header */}
                  <button
                    type="button"
                    onClick={() => openBookGradeFlipbook(gradeItem)}
                    className="group relative block aspect-[16/9] w-full overflow-hidden border-b border-slate-100 bg-slate-100 text-left"
                  >
                    <img
                      src={gradeItem.p1Image}
                      alt={`Grade ${gradeItem.grade} Book Study Plan Page 1`}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#16082B]/75 via-transparent to-transparent" />
                    <div className="absolute inset-x-3 bottom-2.5 flex items-center justify-between">
                      <span className="rounded-full bg-white/95 px-2.5 py-0.5 text-xs font-bold text-[#2C1B54] shadow-sm">
                        Grade {gradeItem.grade}
                      </span>
                      <span className="rounded-full bg-[#2C1B54]/85 px-2 py-0.5 text-[10px] font-semibold text-white">
                        11-Week Term
                      </span>
                    </div>
                  </button>

                  {/* Compact Track Pills Summary */}
                  <div className="p-4 space-y-1.5 text-[11px] leading-snug">
                    <div className="flex items-start gap-1.5">
                      <Code2 size={13} className="mt-0.5 shrink-0 text-[#6843E6]" />
                      <p className="text-slate-600 line-clamp-1">
                        <span className="font-bold text-[#0F172A]">Coding: </span>
                        {gradeItem.tracks.coding}
                      </p>
                    </div>
                    <div className="flex items-start gap-1.5">
                      <Brain size={13} className="mt-0.5 shrink-0 text-[#0096D6]" />
                      <p className="text-slate-600 line-clamp-1">
                        <span className="font-bold text-[#0F172A]">AI: </span>
                        {gradeItem.tracks.ai}
                      </p>
                    </div>
                    <div className="flex items-start gap-1.5">
                      <ShieldCheck size={13} className="mt-0.5 shrink-0 text-emerald-600" />
                      <p className="text-slate-600 line-clamp-1">
                        <span className="font-bold text-[#0F172A]">Cyber: </span>
                        {gradeItem.tracks.cybersecurity}
                      </p>
                    </div>
                    <div className="flex items-start gap-1.5">
                      <Rocket size={13} className="mt-0.5 shrink-0 text-[#2C1B54]" />
                      <p className="text-slate-600 line-clamp-1">
                        <span className="font-bold text-[#0F172A]">Capstone: </span>
                        {gradeItem.tracks.capstone}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="grid grid-cols-2 gap-2 border-t border-slate-100 bg-[#F7F9FC]/60 p-3">
                  <button
                    type="button"
                    onClick={() => openBookGradeFlipbook(gradeItem)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-[#0F172A] transition hover:border-[#2C1B54]/40 hover:text-[#2C1B54]"
                  >
                    <BookOpen size={12} />
                    <span>Preview Study Plan</span>
                  </button>
                  <a
                    href={gradeItem.pdfUrl}
                    download
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#2C1B54] px-2.5 py-1.5 text-[11px] font-semibold text-white transition hover:bg-[#3B2570]"
                  >
                    <Download size={12} />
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
      {mode === 'training' && (
        <div>
          {/* Compact Top Bar */}
          <div className="mb-5 flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#2C1B54]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#2C1B54]">
                  Training Model · 24 Levels
                </span>
                <span className="rounded-full bg-[#6843E6]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#6843E6]">
                  Taught Directly by Eduverse Instructors
                </span>
              </div>
              <p className="mt-1 text-xs text-[#64748B]">
                Turnkey applied training delivered by certified Eduverse instructors for Schools &amp; B2C Parents (12 lessons per level: Programming, AI &amp; Cybersecurity).
              </p>
            </div>
            <a
              href={TRAINING_MODEL_FULL_PDF}
              download
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#2C1B54] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#3B2570]"
            >
              <Download size={14} />
              <span>Download Full Training PDF (L1–L24)</span>
            </a>
          </div>

          {/* 4 Stage Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {trainingStages.map((stage) => {
              const isActive = stage.id === activeTrainingStageId;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveTrainingStageId(stage.id)}
                  className={`flex shrink-0 items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold transition-all ${
                    isActive
                      ? 'border-[#2C1B54] bg-[#2C1B54] text-white shadow-sm'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-[#6843E6]/40'
                  }`}
                >
                  <span>{stage.label}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] ${
                      isActive ? 'bg-white/15 text-[#C29FFA]' : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {stage.levelRange}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Stage Quick Actions Bar */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200/70 bg-white/80 px-4 py-2.5">
            <span className="flex items-center gap-2 text-xs font-medium text-[#64748B]">
              <Layers size={14} className="text-[#2C1B54]" />
              {activeTrainingStage.description}
            </span>
            <div className="flex items-center gap-4 shrink-0">
              <button
                type="button"
                onClick={() => openTrainingStageFlipbook(activeTrainingStage)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6843E6] hover:text-[#2C1B54]"
              >
                <BookOpen size={13} />
                <span>Flip Stage Book</span>
              </button>
              <a
                href={activeTrainingStage.pdfUrl}
                download
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2C1B54] hover:text-[#6843E6]"
              >
                <Download size={13} />
                <span>Download Full Stage PDF</span>
              </a>
            </div>
          </div>

          {/* Compact Level Cards (Numerically Sorted) */}
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {currentTrainingLevels.map((lvl) => (
              <MagicCard
                key={lvl.level}
                theme="light"
                className="flex flex-col justify-between overflow-hidden bg-white p-0 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2C1B54]/30 hover:shadow-md"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => openTrainingLevelFlipbook(lvl)}
                    className="group relative block aspect-[16/9] w-full overflow-hidden border-b border-slate-100 bg-slate-100 text-left"
                  >
                    <img
                      src={lvl.p1Image}
                      alt={`Level ${lvl.level} Study Plan Page 1`}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#16082B]/75 via-transparent to-transparent" />
                    <div className="absolute inset-x-3 bottom-2.5 flex items-center justify-between">
                      <span className="rounded-full bg-white/95 px-2.5 py-0.5 text-xs font-bold text-[#2C1B54] shadow-sm">
                        Level {lvl.level}
                      </span>
                      <span className="rounded-full bg-[#2C1B54]/85 px-2 py-0.5 text-[10px] font-semibold text-white">
                        12 Lessons
                      </span>
                    </div>
                  </button>

                  <div className="p-4 space-y-1.5 text-[11px] leading-snug">
                    <div className="flex items-start gap-1.5">
                      <Code2 size={13} className="mt-0.5 shrink-0 text-[#6843E6]" />
                      <p className="text-slate-600 line-clamp-1">
                        <span className="font-bold text-[#0F172A]">Code: </span>
                        {lvl.curriculum.programming}
                      </p>
                    </div>
                    <div className="flex items-start gap-1.5">
                      <Brain size={13} className="mt-0.5 shrink-0 text-[#0096D6]" />
                      <p className="text-slate-600 line-clamp-1">
                        <span className="font-bold text-[#0F172A]">AI: </span>
                        {lvl.curriculum.ai}
                      </p>
                    </div>
                    <div className="flex items-start gap-1.5">
                      <ShieldCheck size={13} className="mt-0.5 shrink-0 text-emerald-600" />
                      <p className="text-slate-600 line-clamp-1">
                        <span className="font-bold text-[#0F172A]">Cyber: </span>
                        {lvl.curriculum.cybersecurity}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 border-t border-slate-100 bg-[#F7F9FC]/60 p-3">
                  <button
                    type="button"
                    onClick={() => openTrainingLevelFlipbook(lvl)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-[#0F172A] transition hover:border-[#2C1B54]/40 hover:text-[#2C1B54]"
                  >
                    <BookOpen size={12} />
                    <span>Preview Pages</span>
                  </button>
                  <a
                    href={lvl.pdfUrl}
                    download
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#2C1B54] px-2.5 py-1.5 text-[11px] font-semibold text-white transition hover:bg-[#3B2570]"
                  >
                    <Download size={12} />
                    <span>Download Level PDF</span>
                  </a>
                </div>
              </MagicCard>
            ))}
          </div>
        </div>
      )}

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

              {/* Modal View Switcher */}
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
                    <div className="rounded-2xl border border-[#6843E6]/20 bg-white p-4 shadow-sm">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#6843E6]">
                        Parents&apos; Corner
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#0F172A]">
                        {modalState.grade.parentsCorner}
                      </p>
                    </div>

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
                        </div>
                      ))}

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
    </div>
  );

  if (embedded) return innerContent;

  return (
    <section
      id="study-plans"
      className="relative border-t border-slate-200/70 bg-[#F7F9FC] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">{innerContent}</div>
    </section>
  );
}
