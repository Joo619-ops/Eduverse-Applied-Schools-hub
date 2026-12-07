import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Compass,
  Cpu,
  Briefcase,
  Sparkles,
  Link2,
  Check,
  CheckCircle2,
  Circle,
  MousePointerClick,
} from 'lucide-react';
import { useAudience } from '../context/AudienceContext';
import CurriculumHub from './CurriculumHub';
import TrainingModelStudyPlans from './TrainingModelStudyPlans';
import BusinessBooksStudyPlans from './BusinessBooksStudyPlans';
import ParentGradeExplorer from './ParentGradeExplorer';

export type AcademicHubTab =
  | 'overview'
  | 'tech-plans'
  | 'business-plans'
  | 'training-plans';

interface HubTabDef {
  id: AcademicHubTab;
  label: string;
  parentLabel?: string;
  deliveryTag: string;
  sublabel: string;
  parentSublabel?: string;
  hash: string;
  parentAllowed: boolean;
  icon: React.FC<{ size?: number; className?: string }>;
}

const HUB_TABS: HubTabDef[] = [
  {
    id: 'overview',
    label: 'Tracks & Learning Outcomes',
    parentLabel: 'Training Learning Outcomes',
    deliveryTag: '4 Core Tracks',
    sublabel: 'Roadmaps, Outcomes, Videos & Samples',
    parentSublabel: 'Age-by-Age Skills & Parent Roadmaps',
    hash: '#tracks',
    parentAllowed: true,
    icon: Compass,
  },
  {
    id: 'tech-plans',
    label: 'Tech Book Model',
    deliveryTag: 'School Teachers + Books',
    sublabel: 'Grades 1–9 · School-Taught + Student Books',
    hash: '#tech-plans',
    parentAllowed: false,
    icon: Cpu,
  },
  {
    id: 'business-plans',
    label: 'Business Book Model',
    deliveryTag: 'School Teachers + Books',
    sublabel: 'KG3–G12 · School-Taught + Student Books',
    hash: '#business-plans',
    parentAllowed: false,
    icon: Briefcase,
  },
  {
    id: 'training-plans',
    label: 'Training Model',
    parentLabel: 'Training Study Plans',
    deliveryTag: 'Eduverse Instructors',
    sublabel: '24 Levels · Taught by Eduverse Instructors',
    parentSublabel: '24 Levels · Taught by Eduverse Instructors',
    hash: '#training-plans',
    parentAllowed: true,
    icon: Sparkles,
  },
];

function resolveTabFromHash(hash: string): AcademicHubTab | null {
  const h = hash.toLowerCase();
  if (h === '#tech-plans' || h === '#study-plans') return 'tech-plans';
  if (h === '#business-plans' || h === '#business-study-plans')
    return 'business-plans';
  if (h === '#training-plans' || h === '#training-model')
    return 'training-plans';
  if (h === '#tracks') return 'overview';
  return null;
}

export default function UnifiedAcademicHub() {
  const { audience } = useAudience();
  const isParent = audience === 'parent';

  const visibleTabs = isParent
    ? HUB_TABS.filter((t) => t.parentAllowed)
    : HUB_TABS;

  const [activeTab, setActiveTab] = useState<AcademicHubTab>(() => {
    if (typeof window !== 'undefined') {
      const fromHash = resolveTabFromHash(window.location.hash);
      if (fromHash) return fromHash;
    }
    return 'overview';
  });
  const [copied, setCopied] = useState(false);

  // If user switches to Parent mode while viewing a School-only tab, move to Training Model
  useEffect(() => {
    if (isParent && (activeTab === 'tech-plans' || activeTab === 'business-plans')) {
      setActiveTab('training-plans');
    }
  }, [isParent, activeTab]);

  useEffect(() => {
    const syncFromHash = () => {
      const matched = resolveTabFromHash(window.location.hash);
      if (matched) {
        if (isParent && (matched === 'tech-plans' || matched === 'business-plans')) {
          setActiveTab('training-plans');
        } else {
          setActiveTab(matched);
        }
        const el = document.getElementById('tracks');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    };

    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, [isParent]);

  const currentTabDef =
    visibleTabs.find((t) => t.id === activeTab) || visibleTabs[0];

  const handleSelectTab = (tab: HubTabDef) => {
    setActiveTab(tab.id);
    if (typeof window !== 'undefined' && window.history?.replaceState) {
      const prefix = isParent ? '?mode=parent' : '';
      window.history.replaceState(null, '', `${window.location.pathname}${prefix}${tab.hash}`);
    }
  };

  const handleCopyTabLink = () => {
    const query = isParent ? '?mode=parent' : '?mode=school';
    const url = `${window.location.origin}/${query}${currentTabDef.hash}`;
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section
      id="tracks"
      className="relative bg-[#F7F9FC] pt-16 pb-20 sm:pt-20 sm:pb-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Header + Copy Direct Tab Link */}
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#6843E6]">
              {isParent
                ? 'Applied Training Program · Parents & Students'
                : 'Academic Programs & Delivery Models'}
            </span>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
              {isParent
                ? "Select Your Child's Grade"
                : 'Explore Curricula & Study Plans'}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#64748B] sm:text-base">
              {isParent
                ? "Pick your child's school grade below to immediately see their matched Training Study Plans (taught by Eduverse instructors) and Learning Outcomes."
                : 'Choose between School-Delivered Book Models (your teachers + student books) and our Eduverse-Delivered Training Model (our instructors).'}
            </p>
          </motion.div>

          <button
            type="button"
            onClick={handleCopyTabLink}
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-[#150568] shadow-sm transition hover:border-[#6843E6]/45 md:self-auto"
          >
            {copied ? (
              <>
                <Check size={14} className="text-emerald-600" />
                <span className="text-emerald-700">
                  {isParent ? 'Parent Link Copied' : 'Direct Tab Link Copied'}
                </span>
              </>
            ) : (
              <>
                <Link2 size={14} className="text-[#6843E6]" />
                <span>
                  {isParent
                    ? 'Copy Parent Portal Link'
                    : `Share Link to ${currentTabDef.label}`}
                </span>
              </>
            )}
          </button>
        </div>

        {/* ── Parent Mode: Grade-First Simplified Experience ── */}
        {isParent ? (
          <div className="mt-8">
            <ParentGradeExplorer />
          </div>
        ) : (
          <>
            {/* ── School Mode: Unmistakable Interactive Selector Prompt + Segmented Tray ── */}
            <div className="mt-8 rounded-3xl border-2 border-[#6843E6]/25 bg-[#EAE6F8]/80 p-3 shadow-inner sm:p-4">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#150568]">
                  <MousePointerClick size={15} className="text-[#6843E6]" />
                  <span>Step 1 · Select a Delivery Model to Explore:</span>
                </div>
                <span className="rounded-full bg-white px-3 py-0.5 text-[11px] font-bold text-[#6843E6] shadow-sm">
                  Showing: {currentTabDef.label}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                {HUB_TABS.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = tab.id === activeTab;

                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => handleSelectTab(tab)}
                      aria-pressed={isActive}
                      className={`group relative flex flex-col justify-between rounded-2xl border-2 p-3.5 text-left transition-all duration-200 cursor-pointer ${
                        isActive
                          ? 'border-[#150568] bg-[#150568] text-white shadow-lg shadow-[#150568]/20 ring-2 ring-[#6843E6]/35'
                          : 'border-white bg-white text-[#150568] shadow-sm hover:-translate-y-0.5 hover:border-[#6843E6]/60 hover:shadow-md'
                      }`}
                    >
                      <div className="flex w-full items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                            isActive
                              ? 'bg-[#6843E6] text-white'
                              : 'bg-[#F7F6FF] text-[#6843E6] border border-[#D6C0FC]/60'
                          }`}
                        >
                          <Icon size={11} />
                          <span>{tab.deliveryTag}</span>
                        </span>

                        {isActive ? (
                          <CheckCircle2 size={16} className="shrink-0 text-[#38BDF8]" />
                        ) : (
                          <Circle
                            size={16}
                            className="shrink-0 text-slate-300 group-hover:text-[#6843E6]"
                          />
                        )}
                      </div>

                      <div className="mt-2.5">
                        <div className="font-heading text-sm font-bold leading-snug">
                          {tab.label}
                        </div>
                        <div
                          className={`mt-0.5 text-[11px] font-medium leading-snug ${
                            isActive ? 'text-[#D6C0FC]' : 'text-slate-500'
                          }`}
                        >
                          {tab.sublabel}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Tab Viewport */}
            <div className="mt-7">
              {activeTab === 'overview' && <CurriculumHub embedded />}
              {activeTab === 'tech-plans' && (
                <TrainingModelStudyPlans mode="book" embedded />
              )}
              {activeTab === 'business-plans' && (
                <BusinessBooksStudyPlans embedded />
              )}
              {activeTab === 'training-plans' && (
                <TrainingModelStudyPlans mode="training" embedded />
              )}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
