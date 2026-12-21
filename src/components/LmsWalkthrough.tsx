import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAudience } from '../context/AudienceContext';
import {
  Sparkles,
  GraduationCap,
  Users,
  CheckCircle2,
  ExternalLink,
  Link2,
  Check,
  PlayCircle,
  BookOpen,
  FileSpreadsheet,
  Award,
} from 'lucide-react';

interface WalkthroughClip {
  id: string;
  label: string;
  title: string;
  duration: string;
  driveId: string;
  description: string;
  highlights: string[];
}

interface RoleTab {
  id: string;
  label: string;
  badge: string;
  icon: React.FC<{ size?: number; className?: string }>;
  clips: WalkthroughClip[];
}

const WALKTHROUGH_ROLES: RoleTab[] = [
  {
    id: 'teacher',
    label: 'Teacher Engine',
    badge: 'Exams & Analytics',
    icon: Sparkles,
    clips: [
      {
        id: 'question-results',
        label: 'Question Analytics',
        title: 'Per-Question Mastery & Visual Performance Breakdown',
        duration: 'Quick Demo',
        driveId: '1JAkaEJENqm4VGJl1-ilNg3POPYotGbdH',
        description:
          'Instantly see visual charts showing the percentage of correct and incorrect answers for every single exam question across the class.',
        highlights: [
          'Visual bar charts revealing class-wide strengths and learning gaps',
          'Pinpoints exact curriculum concepts needing teacher review',
          'Zero manual spreadsheet analysis required',
        ],
      },
      {
        id: 'create-exam',
        label: 'Create & Publish Exam',
        title: 'Create Exams, Link Question Banks & Open for Students',
        duration: 'Quick Demo',
        driveId: '14mxN8DqkhVxtuy0LBBpc5Wh07Q7UJcbZ',
        description:
          'Teachers build structured exams from lesson question banks, set weights and assessment types, and open exams for students in seconds.',
        highlights: [
          'Pull pre-tagged questions directly from weekly lesson sources',
          'Configure assessment weights (Monthly Quiz, Term Exam, etc.)',
          'One-click exam publishing and instant schedule activation',
        ],
      },
      {
        id: 'gradebook',
        label: 'Digital Gradebook',
        title: 'Unified Gradebook & Automated Class Tracking',
        duration: 'Quick Demo',
        driveId: '1-EgeFrwsfFubzuyHPcuLKaxfFkYX3cUX',
        description:
          'Aggregate classwork, homework, and exam scores into one centralized gradebook with instant identification of missing submissions.',
        highlights: [
          'Consolidated class-wide marksheet across all assessment weights',
          'Instant visibility into incomplete or pending student scores',
          'Eliminates manual Excel grade calculations for teachers',
        ],
      },
      {
        id: 'classwork',
        label: 'Classwork & Homework',
        title: 'Fast Classwork & Homework Mark Entry',
        duration: 'Quick Demo',
        driveId: '1KBPkjYNa5ubYVhA55x8Fly3qxu0KcoM1',
        description:
          'Create marking sessions for any assessment type and enter student grades across the entire class in a single clean table.',
        highlights: [
          'Structured marking sessions linked directly to curriculum weeks',
          'Supports custom total scores and assessment categories',
          'Real-time synchronization with student & parent reports',
        ],
      },
    ],
  },
  {
    id: 'student',
    label: 'Student Portal',
    badge: 'Interactive',
    icon: GraduationCap,
    clips: [
      {
        id: 'interactive-books',
        label: 'Interactive Books',
        title: 'Solve Interactive Digital Books Directly on Any Device',
        duration: 'Quick Demo',
        driveId: '1Um32gVE8ng-gQ-JxUHhv08FIKZMvCG5f',
        description:
          'Students open their interactive curriculum books from any laptop, tablet, or phone and complete embedded exercises directly on the platform.',
        highlights: [
          'Works seamlessly across desktop, tablet, and mobile browsers',
          'Interactive exercises embedded directly inside the digital book',
          'Engages students beyond static PDFs and paper worksheets',
        ],
      },
      {
        id: 'leaderboard',
        label: 'Leaderboard & Points',
        title: 'Gamified Points System & Class Leaderboard',
        duration: 'Quick Demo',
        driveId: '14dSxGzKEGvanNo0l4JaqpDUcbIubrPk4',
        description:
          'Keep students motivated with real-time achievement points and a live leaderboard that rewards consistent participation and mastery.',
        highlights: [
          'Automatic points awarded for completed lessons, quizzes, and tasks',
          'Healthy classroom competition driving higher completion rates',
          'Transparent scoring breakdown visible to every student',
        ],
      },
      {
        id: 'exam-student',
        label: 'Exams & PDF Upload',
        title: 'Guided Exam Experience & Handwritten PDF Submissions',
        duration: 'Quick Demo',
        driveId: '1MXapEbxVtzL1mHpUycUDJT1BdxXVF0SI',
        description:
          'A distraction-free student assessment flow supporting both auto-graded questions and photographed/PDF essay uploads.',
        highlights: [
          'Clean, step-by-step exam interface with progress lock',
          'Supports typing answers or uploading handwritten work as PDF',
          'Instant result visibility upon teacher release',
        ],
      },
    ],
  },
  {
    id: 'parent',
    label: 'Parent Portal',
    badge: 'Transparency',
    icon: Users,
    clips: [
      {
        id: 'certificate-parent',
        label: 'Digital Report Cards',
        title: 'Monthly, Term & Annual Student Certificates',
        duration: 'Quick Demo',
        driveId: '1_xqcCR7OqqQNJiRQpiIQQh8vWrsxmQrs',
        description:
          'Parents access transparent monthly, term, and annual performance certificates for each child across every subject.',
        highlights: [
          'Switch effortlessly between monthly, term, and annual reports',
          'Subject-by-subject grades and teacher evaluation notes',
          'Strengthens parent trust and school communication',
        ],
      },
      {
        id: 'evaluation-parent',
        label: 'Monthly Evaluation',
        title: 'Subject-by-Subject Monthly Teacher Evaluation',
        duration: 'Quick Demo',
        driveId: '1ddWKE2m-l1AvD_Y6hr-0F5PKlNaII1WV',
        description:
          'Parents review detailed monthly qualitative and quantitative evaluations recorded by each subject teacher.',
        highlights: [
          'Clear monthly progress insights per subject before term finals',
          'Direct visibility into teacher feedback and student habits',
          'Keeps parents aligned with academic progress year-round',
        ],
      },
    ],
  },
];

const KNOWLEDGE_LIBRARY_URL =
  'https://script.google.com/macros/s/AKfycbxoGIeGQ9Btf8ehSHPmKIPx4iYwsV60xqGBHvmquu-0BV4LXp6fJifiQP8GmsEPJrY/exec';

export default function LmsWalkthrough() {
  const { audience } = useAudience();
  const isParent = audience === 'parent';

  const visibleRoles = isParent
    ? WALKTHROUGH_ROLES.filter((r) => r.id === 'student' || r.id === 'parent')
    : WALKTHROUGH_ROLES;

  const [activeRoleId, setActiveRoleId] = useState<string>(
    isParent ? 'parent' : 'teacher'
  );
  const [activeClipIndex, setActiveClipIndex] = useState<number>(0);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);

  useEffect(() => {
    if (isParent && activeRoleId === 'teacher') {
      setActiveRoleId('parent');
      setActiveClipIndex(0);
    }
  }, [isParent, activeRoleId]);

  const activeRole =
    visibleRoles.find((r) => r.id === activeRoleId) || visibleRoles[0];
  const activeClip = activeRole.clips[activeClipIndex] || activeRole.clips[0];

  const handleRoleChange = (roleId: string) => {
    setActiveRoleId(roleId);
    setActiveClipIndex(0);
  };

  const handleCopyDirectLink = () => {
    const query = isParent ? '?mode=parent' : '?mode=school';
    const url = `${window.location.origin}/${query}#lms-walkthrough`;
    navigator.clipboard.writeText(url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  return (
    <section
      id="lms-walkthrough"
      className="relative overflow-hidden border-t border-slate-200/70 bg-white py-24 sm:py-32"
    >
      {/* Subtle Ambient Accent */}
      <div className="pointer-events-none absolute -top-40 right-0 h-[420px] w-[420px] rounded-full bg-[#6843E6]/5 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-6">
        {/* Header Row */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#6843E6]/20 bg-[#6843E6]/5 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#6843E6]">
              <PlayCircle size={14} />
              90-Second LMS Walkthrough
            </div>
            <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
              Experience the Eduverse LMS in Action
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#64748B]">
              {isParent
                ? 'Switch between the Parent and Student portals below to watch real, concise screen recordings of how your child learns and how you track monthly progress.'
                : 'Switch between school roles below to watch real, concise screen recordings of how teachers, students, and parents operate on the platform daily.'}
            </p>
          </motion.div>

          {/* Direct Share & Full Library Actions */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handleCopyDirectLink}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-[#F7F9FC] px-4 py-2.5 text-xs font-semibold text-slate-700 transition-all hover:border-[#6843E6]/40 hover:bg-white hover:text-[#2C1B54]"
            >
              {copiedLink ? (
                <>
                  <Check size={14} className="text-emerald-600" />
                  <span className="text-emerald-700">Walkthrough Link Copied</span>
                </>
              ) : (
                <>
                  <Link2 size={14} />
                  <span>Copy Walkthrough Link</span>
                </>
              )}
            </button>

            {!isParent && (
              <a
                href={KNOWLEDGE_LIBRARY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#2C1B54] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition-all hover:bg-[#3B2570]"
              >
                <BookOpen size={14} />
                <span>Full Training Library</span>
                <ExternalLink size={12} className="opacity-70" />
              </a>
            )}
          </div>
        </div>

        {/* Role Selector Tabs */}
        <div className="mt-10 flex flex-wrap gap-2.5">
          {visibleRoles.map((role) => {
            const Icon = role.icon;
            const isActive = role.id === activeRoleId;
            return (
              <button
                key={role.id}
                onClick={() => handleRoleChange(role.id)}
                className={`group flex items-center gap-2.5 rounded-2xl border px-4 py-3 text-left transition-all duration-200 ${
                  isActive
                    ? 'border-[#2C1B54] bg-[#2C1B54] text-white shadow-md shadow-[#2C1B54]/15'
                    : 'border-slate-200 bg-[#F7F9FC] text-slate-600 hover:border-slate-300 hover:bg-white hover:text-slate-900'
                }`}
              >
                <Icon
                  size={17}
                  className={isActive ? 'text-[#A78BFA]' : 'text-slate-400 group-hover:text-[#6843E6]'}
                />
                <span className="text-sm font-semibold">{role.label}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                    isActive
                      ? 'bg-white/15 text-white'
                      : 'bg-slate-200/70 text-slate-500'
                  }`}
                >
                  {role.badge}
                </span>
              </button>
            );
          })}
        </div>

        {/* Main Walkthrough Stage */}
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
          {/* Left: Details & Highlights (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-[#F7F9FC] p-7 sm:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeClip.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                {/* Sub-clip switcher if role has multiple workflows */}
                {activeRole.clips.length > 1 && (
                  <div className="mb-6 flex flex-wrap gap-2">
                    {activeRole.clips.map((clip, idx) => (
                      <button
                        key={clip.id}
                        onClick={() => setActiveClipIndex(idx)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                          idx === activeClipIndex
                            ? 'bg-[#6843E6] text-white shadow-sm'
                            : 'bg-white text-slate-600 border border-slate-200 hover:border-[#6843E6]/40'
                        }`}
                      >
                        {clip.label}
                      </button>
                    ))}
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#6843E6]">
                    {activeRole.label}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-xs font-medium text-slate-500 border border-slate-200">
                    <PlayCircle size={12} className="text-[#6843E6]" />
                    {activeClip.duration}
                  </span>
                </div>

                <h3 className="mt-3 font-heading text-xl font-bold leading-snug text-[#0F172A] sm:text-2xl">
                  {activeClip.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
                  {activeClip.description}
                </p>

                <div className="mt-6 space-y-3 border-t border-slate-200/70 pt-6">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Key Capabilities Shown
                  </div>
                  {activeClip.highlights.map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle2
                        size={17}
                        className="mt-0.5 shrink-0 text-[#6843E6]"
                      />
                      <span className="text-sm font-medium text-slate-700 leading-snug">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-slate-200/70 pt-5 text-xs text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <FileSpreadsheet size={14} className="text-slate-400" />
                    CADE Quality & Data Unit
                  </span>
                  <a
                    href={`https://drive.google.com/file/d/${activeClip.driveId}/view`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#2C1B54] hover:text-[#6843E6] transition-colors"
                  >
                    Open Fullscreen
                    <ExternalLink size={12} />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Cinema Video Player Frame (7 cols) */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-[#0F172A] shadow-2xl shadow-[#2C1B54]/10">
              {/* macOS Window Top Chrome */}
              <div className="flex items-center justify-between border-b border-white/10 bg-[#16082B] px-5 py-3.5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <div className="rounded-md bg-white/5 px-3 py-1 text-[11px] font-medium text-slate-300">
                  eduverse.lms / {activeRole.id} / {activeClip.id}
                </div>
                <div className="flex items-center gap-1 text-[11px] font-medium text-slate-400">
                  <Award size={12} className="text-[#A78BFA]" />
                  <span>Live Capture</span>
                </div>
              </div>

              {/* 16:9 Google Drive Preview Frame (Silent, Clean Screen Recording) */}
              <div className="relative aspect-video w-full bg-black">
                <iframe
                  key={activeClip.driveId}
                  src={`https://drive.google.com/file/d/${activeClip.driveId}/preview`}
                  title={activeClip.title}
                  allow="autoplay; fullscreen"
                  className="h-full w-full border-0"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
