import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  X,
  ExternalLink,
  Award,
  Sparkles,
  Cpu,
  Briefcase,
  Layers,
  MousePointerClick,
} from 'lucide-react';
import {
  studentProjects,
  type StudentProject,
  type StudentProjectCategory,
} from '../data/hubData';
import MagicCard from './ui/MagicCard';

type ProjectFilter = 'all' | StudentProjectCategory;

export default function StudentProjects() {
  const [selectedProject, setSelectedProject] = useState<StudentProject | null>(
    null
  );
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>(() => {
    if (typeof window !== 'undefined') {
      const hash = window.location.hash.toLowerCase();
      if (hash === '#business-projects') return 'business';
      if (hash === '#tech-projects') return 'tech';
    }
    return 'all';
  });
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.toLowerCase();
      if (hash === '#business-projects') {
        setActiveFilter('business');
        setShowAll(true);
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
      } else if (hash === '#tech-projects') {
        setActiveFilter('tech');
        setShowAll(true);
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
      }
    };
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const techProjects = useMemo(
    () => studentProjects.filter((p) => p.category === 'tech'),
    []
  );
  const businessProjects = useMemo(
    () => studentProjects.filter((p) => p.category === 'business'),
    []
  );

  // In "All" mode, show a balanced 3 Business + 3 Tech featured preview first so both tracks shine immediately
  const orderedProjects = useMemo(() => {
    if (activeFilter === 'business') return businessProjects;
    if (activeFilter === 'tech') return techProjects;
    return [
      ...businessProjects.slice(0, 3),
      ...techProjects.slice(0, 3),
      ...businessProjects.slice(3),
      ...techProjects.slice(3),
    ];
  }, [activeFilter, businessProjects, techProjects]);

  const initialLimit = activeFilter === 'all' ? 6 : 6;
  const visibleProjects = showAll
    ? orderedProjects
    : orderedProjects.slice(0, initialLimit);

  const filterTabs: Array<{
    id: ProjectFilter;
    label: string;
    sublabel: string;
    count: number;
    icon: React.FC<{ size?: number; className?: string }>;
  }> = [
    {
      id: 'all',
      label: 'All Student Projects',
      sublabel: 'Business Ventures & Tech Builds',
      count: studentProjects.length,
      icon: Layers,
    },
    {
      id: 'business',
      label: 'Business & Entrepreneurship',
      sublabel: 'Startup Pitches, Mini MBA & Financial Literacy',
      count: businessProjects.length,
      icon: Briefcase,
    },
    {
      id: 'tech',
      label: 'Technology, Coding & AI',
      sublabel: 'Python, Web Apps, Cybersecurity & Scratch',
      count: techProjects.length,
      icon: Cpu,
    },
  ];

  const handleSelectFilter = (next: ProjectFilter) => {
    setActiveFilter(next);
    setShowAll(next !== 'all');
  };

  return (
    <section
      id="projects"
      className="relative bg-[#F7F9FC] py-24 sm:py-32 border-t border-slate-200/60"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* ── Section Header: Editorial Swiss Minimalist Authority ── */}
        <div className="mb-10 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="font-mono text-xs uppercase tracking-widest text-[#6843E6] font-semibold">
              Applied Student Outcomes
            </span>
            <h2 className="mt-2.5 font-heading text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl lg:text-5xl">
              Student Innovations.
              <br />
              Real Capstone Videos.
            </h2>
            <p className="mt-3.5 text-base text-[#64748B]">
              From investor-ready Mini MBA startup pitches and young entrepreneurial ventures to Python cybersecurity tools and interactive software—watch real project presentations delivered by Eduverse learners.
            </p>
          </motion.div>
        </div>

        {/* ── Unmistakable Track Selector Tray (All / Business / Technology) ── */}
        <div className="mb-10 rounded-3xl border-2 border-[#6843E6]/20 bg-[#EAE6F8]/75 p-3 shadow-inner sm:p-4">
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 px-1">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#150568]">
              <MousePointerClick size={14} className="text-[#6843E6]" />
              <span>Filter Student Capstone Showcase by Track:</span>
            </div>
            <span className="font-mono text-[11px] font-semibold text-[#6843E6]">
              {orderedProjects.length} Verified Video Presentations
            </span>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-3">
            {filterTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleSelectFilter(tab.id)}
                  aria-pressed={isActive}
                  className={`group flex items-start gap-3 rounded-2xl border-2 px-4 py-3 text-left transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'border-[#150568] bg-[#150568] text-white shadow-md shadow-[#150568]/20 ring-2 ring-[#6843E6]/30'
                      : 'border-white bg-white text-[#150568] shadow-sm hover:-translate-y-0.5 hover:border-[#6843E6]/50'
                  }`}
                >
                  <div
                    className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
                      isActive
                        ? 'bg-white/15 text-[#D6C0FC]'
                        : tab.id === 'business'
                          ? 'bg-[#6843E6]/10 text-[#6843E6]'
                          : tab.id === 'tech'
                            ? 'bg-[#0096D6]/10 text-[#0096D6]'
                            : 'bg-[#150568]/8 text-[#150568]'
                    }`}
                  >
                    <Icon size={17} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-heading text-xs font-bold sm:text-sm truncate">
                        {tab.label}
                      </span>
                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[10px] font-bold ${
                          isActive
                            ? 'bg-[#6843E6] text-white'
                            : 'bg-[#F7F6FF] text-[#150568] border border-[#D6C0FC]/70'
                        }`}
                      >
                        {tab.count}
                      </span>
                    </div>
                    <p
                      className={`mt-0.5 text-[11px] leading-snug line-clamp-1 ${
                        isActive ? 'text-[#D6C0FC]' : 'text-[#64748B]'
                      }`}
                    >
                      {tab.sublabel}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* ── 3D Video Showcase Cards Grid ── */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project, i) => {
            const isBiz = project.category === 'business';
            return (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: Math.min(i * 0.06, 0.3),
                  duration: 0.45,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <MagicCard
                  theme="light"
                  className="group flex h-full flex-col justify-between overflow-hidden p-0 hover:-translate-y-1.5 hover:border-[#6843E6]/40 hover:shadow-[0_20px_45px_rgba(44,27,84,0.08)] transition-all duration-300"
                >
                  {/* Video Thumbnail Header with Play Trigger */}
                  <div
                    onClick={() => setSelectedProject(project)}
                    className="relative aspect-video w-full cursor-pointer overflow-hidden bg-slate-900"
                  >
                    {/* Real Video Thumbnail Image */}
                    <img
                      src={project.thumbnail}
                      alt={project.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {/* Ambient Gradient Overlay for Contrast */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/45" />

                    {/* Badge: Track + Grade & Duration */}
                    <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2 z-10">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span
                          className={`inline-flex items-center gap-1 shrink-0 rounded-md px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-wider shadow-sm ${
                            isBiz
                              ? 'bg-[#6843E6] text-white'
                              : 'bg-[#0096D6] text-white'
                          }`}
                        >
                          {isBiz ? (
                            <Briefcase size={10} />
                          ) : (
                            <Cpu size={10} />
                          )}
                          <span>{isBiz ? 'Business' : 'Tech'}</span>
                        </span>
                        <span className="truncate rounded-md border border-white/20 bg-black/60 px-2 py-1 font-mono text-[10px] font-semibold tracking-wider text-white backdrop-blur-md">
                          {project.grade}
                        </span>
                      </div>
                      <span className="shrink-0 rounded-md border border-white/15 bg-black/60 px-2 py-1 font-mono text-[10px] text-slate-200 backdrop-blur-md">
                        {project.duration}
                      </span>
                    </div>

                    {/* Central Tactile Play Button with expanding ring pulse */}
                    <div className="absolute inset-0 flex items-center justify-center z-10">
                      <div className="relative flex h-13 w-13 items-center justify-center rounded-full bg-white text-[#150568] shadow-xl transition-all duration-300 group-hover:scale-110 group-hover:bg-[#D6C0FC] group-hover:text-[#150568]">
                        <Play size={18} className="ml-0.5 fill-current" />
                        <span className="absolute -inset-1 rounded-full border border-white/50 opacity-0 group-hover:animate-ping group-hover:opacity-60" />
                      </div>
                    </div>

                    {/* Student Name & Award Tag */}
                    <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2 z-10 text-[11px] font-medium text-white">
                      {project.studentName && (
                        <span className="truncate font-heading text-xs font-semibold text-white/95">
                          {project.studentName}
                        </span>
                      )}
                      {project.award && (
                        <span className="flex items-center gap-1 shrink-0 font-mono text-[10px] text-[#D6C0FC]">
                          <Award size={11} className="shrink-0" />
                          <span className="truncate max-w-[140px]">
                            {project.award}
                          </span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Card Content Area */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      {/* Title */}
                      <h3 className="font-heading text-lg font-bold tracking-tight text-[#0F172A] group-hover:text-[#150568] transition-colors">
                        {project.title}
                      </h3>

                      {/* Summary */}
                      <p className="mt-2 text-xs leading-relaxed text-[#64748B] line-clamp-3">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-5 border-t border-slate-100 pt-4">
                      {/* Skill Pills */}
                      <div className="flex flex-wrap gap-1.5">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className={`rounded border px-2 py-0.5 font-mono text-[10px] ${
                              isBiz
                                ? 'border-[#D6C0FC]/70 bg-[#F7F6FF] text-[#150568]'
                                : 'border-slate-200/70 bg-[#F7F9FC] text-slate-600'
                            }`}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Direct Trigger Link */}
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#150568] transition-transform group-hover:translate-x-1 hover:text-[#6843E6] cursor-pointer"
                      >
                        <span>
                          {isBiz ? 'Watch Business Pitch' : 'Watch Presentation'}
                        </span>
                        <ExternalLink size={12} />
                      </button>
                    </div>
                  </div>
                </MagicCard>
              </motion.div>
            );
          })}
        </div>

        {orderedProjects.length > initialLimit && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-2.5 text-xs font-bold text-[#150568] shadow-sm transition hover:border-[#6843E6]/50 hover:text-[#6843E6] cursor-pointer"
            >
              <span>
                {showAll
                  ? 'Show Featured Projects Only'
                  : `View All ${orderedProjects.length} Projects (+${orderedProjects.length - initialLimit} More)`}
              </span>
            </button>
          </div>
        )}

        {/* ── Additional Note Band ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-14 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm"
        >
          <div className="flex items-center gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#150568]/5 text-[#150568]">
              <Sparkles size={20} />
            </div>
            <div>
              <h4 className="font-heading text-sm font-bold text-[#0F172A]">
                400+ Graduation Projects Across Technology &amp; Business
              </h4>
              <p className="text-xs text-[#64748B]">
                Every semester concludes with formal capstone pitches, live software demos, and certified student portfolios.
              </p>
            </div>
          </div>
          <a
            href="#lms-walkthrough"
            className="shrink-0 rounded-xl bg-[#F7F9FC] border border-slate-200 px-4 py-2 font-mono text-xs font-semibold text-[#0F172A] hover:bg-slate-100 transition-colors"
          >
            Request Full Student Archive
          </a>
        </motion.div>
      </div>

      {/* ── Cinematic Video Modal ── */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[94vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-white/10 bg-[#0F172A] text-white shadow-2xl"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className={`inline-flex items-center gap-1 rounded px-2.5 py-0.5 font-mono text-xs font-bold uppercase tracking-wider ${
                      selectedProject.category === 'business'
                        ? 'bg-[#6843E6] text-white'
                        : 'bg-[#0096D6] text-white'
                    }`}
                  >
                    {selectedProject.category === 'business' ? (
                      <>
                        <Briefcase size={12} />
                        <span>Business &amp; Entrepreneurship</span>
                      </>
                    ) : (
                      <>
                        <Cpu size={12} />
                        <span>Technology &amp; Coding</span>
                      </>
                    )}
                  </span>
                  <span className="rounded border border-[#D6C0FC]/30 bg-[#150568]/60 px-2.5 py-0.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#D6C0FC]">
                    {selectedProject.grade}
                  </span>
                  <span className="font-mono text-xs text-slate-400">
                    {selectedProject.duration}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Video Embed Player */}
              <div className="relative aspect-video w-full bg-black">
                <iframe
                  src={`${selectedProject.videoUrl}?autoplay=1&rel=0`}
                  title={selectedProject.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>

              {/* Video Footer Metadata */}
              <div className="p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="font-heading text-xl font-bold tracking-tight text-white">
                      {selectedProject.title}
                    </h3>
                    {selectedProject.studentName && (
                      <p className="mt-1 text-xs font-mono text-[#D6C0FC]">
                        Student / Presenter: {selectedProject.studentName}
                      </p>
                    )}
                  </div>
                  {selectedProject.award && (
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#D6C0FC]">
                      <Award size={14} />
                      {selectedProject.award}
                    </span>
                  )}
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {selectedProject.summary}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/10 pt-4">
                  <span className="font-mono text-xs text-slate-400">
                    {selectedProject.category === 'business'
                      ? 'Business Competencies:'
                      : 'Core Competencies:'}
                  </span>
                  {selectedProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-white/15 bg-white/5 px-2.5 py-0.5 font-mono text-xs text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
