import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, X, ExternalLink, Award, Sparkles } from 'lucide-react';
import { studentProjects, type StudentProject } from '../data/hubData';
import MagicCard from './ui/MagicCard';

export default function StudentProjects() {
  const [selectedProject, setSelectedProject] = useState<StudentProject | null>(null);
  const [showAll, setShowAll] = useState(false);

  const visibleProjects = showAll ? studentProjects : studentProjects.slice(0, 3);

  return (
    <section id="projects" className="relative bg-[#F7F9FC] py-24 sm:py-32 border-t border-slate-200/60">
      <div className="mx-auto max-w-6xl px-6">

        {/* ── Section Header: Editorial Swiss Minimalist Authority ── */}
        <div className="mb-14 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="font-mono text-xs uppercase tracking-widest text-[#2C1B54] font-semibold">
              Applied Student Outcomes
            </span>
            <h2 className="mt-2.5 font-heading text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl lg:text-5xl">
              Student Innovations.
              <br />
              Real Capstone Videos.
            </h2>
            <p className="mt-3.5 text-base text-[#64748B]">
              From interactive fintech ventures to artificial intelligence edge systems and software prototypes—watch real project demonstrations presented by Eduverse learners.
            </p>
          </motion.div>
        </div>

        {/* ── 3D Video Showcase Cards Grid (3 Featured + Expandable Full Showcase) ── */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <MagicCard
                theme="light"
                className="group flex flex-col justify-between overflow-hidden p-0 hover:-translate-y-1.5 hover:border-[#2C1B54]/30 hover:shadow-[0_20px_45px_rgba(44,27,84,0.08)] transition-all duration-300"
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
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Ambient Gradient Overlay for Contrast */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/45" />

                  {/* Badge: Grade & Duration */}
                  <div className="absolute inset-x-3 top-3 flex items-center justify-between z-10">
                    <span className="rounded-md border border-white/20 bg-black/60 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-white backdrop-blur-md">
                      {project.grade}
                    </span>
                    <span className="rounded-md border border-white/15 bg-black/60 px-2 py-1 font-mono text-[10px] text-slate-200 backdrop-blur-md">
                      {project.duration}
                    </span>
                  </div>

                  {/* Central Tactile Play Button with expanding ring pulse */}
                  <div className="absolute inset-0 flex items-center justify-center z-10">
                    <div className="relative flex h-13 w-13 items-center justify-center rounded-full bg-white text-[#2C1B54] shadow-xl transition-all duration-300 group-hover:scale-110 group-hover:bg-[#C29FFA] group-hover:text-[#16082B]">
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
                      <span className="flex items-center gap-1 shrink-0 font-mono text-[10px] text-[#C29FFA]">
                        <Award size={11} className="shrink-0" />
                        <span className="truncate max-w-[140px]">{project.award}</span>
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Content Area */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    {/* Title */}
                    <h3 className="font-heading text-lg font-bold tracking-tight text-[#0F172A] group-hover:text-[#2C1B54] transition-colors">
                      {project.title}
                    </h3>

                    {/* Summary */}
                    <p className="mt-2 text-xs leading-relaxed text-[#64748B] line-clamp-3">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-slate-100 pt-4">
                    {/* Tech Stack / Skill Pills */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-slate-200/70 bg-[#F7F9FC] px-2 py-0.5 font-mono text-[10px] text-slate-600"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Direct Trigger Link */}
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#2C1B54] transition-transform group-hover:translate-x-1"
                    >
                      <span>Watch Presentation</span>
                      <ExternalLink size={12} />
                    </button>
                  </div>
                </div>
              </MagicCard>
            </motion.div>
          ))}
        </div>

        {studentProjects.length > 3 && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-2.5 text-xs font-bold text-[#150568] shadow-sm transition hover:border-[#6843E6]/50 hover:text-[#6843E6]"
            >
              <span>
                {showAll
                  ? 'Show Fewer Projects'
                  : `View All ${studentProjects.length} Student Projects (+${studentProjects.length - 3} More)`}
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
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2C1B54]/5 text-[#2C1B54]">
              <Sparkles size={20} />
            </div>
            <div>
              <h4 className="font-heading text-sm font-bold text-[#0F172A]">
                400+ Portfolios Graduated Annually
              </h4>
              <p className="text-xs text-[#64748B]">
                Every semester concludes with formal capstone presentations, prototype evaluations, and certified student portfolios.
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
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/10 bg-[#0F172A] text-white shadow-2xl"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
                <div className="flex items-center gap-3">
                  <span className="rounded border border-[#C29FFA]/30 bg-[#2C1B54]/60 px-2.5 py-0.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#C29FFA]">
                    {selectedProject.grade}
                  </span>
                  <span className="font-mono text-xs text-slate-400">
                    {selectedProject.duration}
                  </span>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <X size={20} />
                </button>
              </div>

              {/* 16:9 Video Embed Player */}
              <div className="relative aspect-video w-full bg-black">
                <iframe
                  src={`${selectedProject.videoUrl}?autoplay=1`}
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
                      <p className="mt-1 text-xs font-mono text-[#C29FFA]">
                        Student / Presenter: {selectedProject.studentName}
                      </p>
                    )}
                  </div>
                  {selectedProject.award && (
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#C29FFA]">
                      <Award size={14} />
                      {selectedProject.award}
                    </span>
                  )}
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {selectedProject.summary}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/10 pt-4">
                  <span className="font-mono text-xs text-slate-400">Core Competencies:</span>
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