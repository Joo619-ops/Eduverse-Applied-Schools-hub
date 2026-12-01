import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Compass,
  Cpu,
  Briefcase,
  Sparkles,
  Link2,
  Check,
} from 'lucide-react';
import CurriculumHub from './CurriculumHub';
import TrainingModelStudyPlans from './TrainingModelStudyPlans';
import BusinessBooksStudyPlans from './BusinessBooksStudyPlans';

export type AcademicHubTab =
  | 'overview'
  | 'tech-plans'
  | 'business-plans'
  | 'training-plans';

interface HubTabDef {
  id: AcademicHubTab;
  label: string;
  sublabel: string;
  hash: string;
  icon: React.FC<{ size?: number; className?: string }>;
}

const HUB_TABS: HubTabDef[] = [
  {
    id: 'overview',
    label: 'Tracks Overview',
    sublabel: '4 Core Tracks & Books',
    hash: '#tracks',
    icon: Compass,
  },
  {
    id: 'tech-plans',
    label: 'Tech Book Plans',
    sublabel: 'Grades 1–9 · 11 Weeks',
    hash: '#tech-plans',
    icon: Cpu,
  },
  {
    id: 'business-plans',
    label: 'Business Book Plans',
    sublabel: 'KG3–Grade 12 · 14 Plans',
    hash: '#business-plans',
    icon: Briefcase,
  },
  {
    id: 'training-plans',
    label: 'Training Model',
    sublabel: '24 Levels · Applied Intensive',
    hash: '#training-plans',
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
  const [activeTab, setActiveTab] = useState<AcademicHubTab>(() => {
    if (typeof window !== 'undefined') {
      return resolveTabFromHash(window.location.hash) || 'overview';
    }
    return 'overview';
  });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const syncFromHash = () => {
      const matched = resolveTabFromHash(window.location.hash);
      if (matched) {
        setActiveTab(matched);
        const el = document.getElementById('tracks');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    };

    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const currentTabDef =
    HUB_TABS.find((t) => t.id === activeTab) || HUB_TABS[0];

  const handleSelectTab = (tab: HubTabDef) => {
    setActiveTab(tab.id);
    if (typeof window !== 'undefined' && window.history?.replaceState) {
      window.history.replaceState(null, '', tab.hash);
    }
  };

  const handleCopyTabLink = () => {
    const url = `${window.location.origin}/${currentTabDef.hash}`;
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
              Academic Programs &amp; Study Plans
            </span>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
              Explore Curricula &amp; Study Plans
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#64748B] sm:text-base">
              Everything organized in one hub—switch tabs to inspect our 4 core tracks, school-term
              book roadmaps, or 24-level applied training program.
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
                <span className="text-emerald-700">Direct Tab Link Copied</span>
              </>
            ) : (
              <>
                <Link2 size={14} className="text-[#6843E6]" />
                <span>Share Link to {currentTabDef.label}</span>
              </>
            )}
          </button>
        </div>

        {/* 4 Unified Navigation Tabs */}
        <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {HUB_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleSelectTab(tab)}
                className={`group flex items-center gap-3 rounded-2xl border p-3.5 text-left transition-all duration-200 sm:p-4 ${
                  isActive
                    ? 'border-[#150568] bg-[#150568] text-white shadow-lg shadow-[#150568]/15'
                    : 'border-slate-200 bg-white text-[#150568] hover:border-[#6843E6]/45 hover:shadow-sm'
                }`}
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
                    isActive
                      ? 'bg-white/15 text-[#D6C0FC]'
                      : 'bg-[#F7F6FF] text-[#6843E6] group-hover:bg-[#D6C0FC]/35'
                  }`}
                >
                  <Icon size={17} />
                </span>
                <div className="min-w-0">
                  <div className="truncate font-heading text-xs font-bold sm:text-sm">
                    {tab.label}
                  </div>
                  <div
                    className={`truncate text-[11px] font-medium ${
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

        {/* Active Tab Viewport */}
        <div className="mt-8">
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
      </div>
    </section>
  );
}
