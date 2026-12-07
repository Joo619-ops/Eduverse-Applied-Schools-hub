import { motion, AnimatePresence } from 'framer-motion';
import {
  Building2,
  Users,
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { useAudience } from '../context/AudienceContext';

export default function AudienceGateway() {
  const { showGateway, selectAudienceFromGateway } = useAudience();

  return (
    <AnimatePresence>
      {showGateway && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[150] flex items-center justify-center overflow-y-auto bg-[#F7F6FF]/95 p-4 sm:p-6 backdrop-blur-xl"
        >
          {/* Ambient Glow */}
          <div className="pointer-events-none absolute -top-24 left-1/2 h-[380px] w-[620px] -translate-x-1/2 rounded-full bg-[#6843E6]/10 blur-3xl" />

          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative my-auto w-full max-w-4xl rounded-3xl border border-[#D6C0FC]/70 bg-white p-6 shadow-2xl shadow-[#150568]/10 sm:p-10"
          >
            {/* Brand Header */}
            <div className="flex flex-col items-center text-center">
              <img
                src="/images/eduverse-logo.png"
                alt="Eduverse Applied Schools"
                className="h-9 w-auto object-contain sm:h-10"
              />
              <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#6843E6]/25 bg-[#D6C0FC]/35 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#150568]">
                <Sparkles size={13} className="text-[#6843E6]" />
                Choose Your Experience
              </div>
              <h1 className="mt-3 font-heading text-2xl font-bold tracking-tight text-[#150568] sm:text-4xl">
                Who Are You Exploring Eduverse For?
              </h1>
              <p className="mt-2 max-w-xl text-sm text-[#64748B] sm:text-base">
                Select your role so we tailor the curricula, study plans, and platform preview
                specifically to your needs.
              </p>
            </div>

            {/* Two Audience Cards */}
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {/* Card 1: School / Institution (B2B) */}
              <button
                type="button"
                onClick={() => selectAudienceFromGateway('school')}
                className="group flex flex-col justify-between rounded-3xl border-2 border-slate-200 bg-[#F7F9FC] p-6 text-left transition-all duration-200 hover:-translate-y-1 hover:border-[#150568] hover:bg-white hover:shadow-xl hover:shadow-[#150568]/10"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#150568] text-white shadow-md">
                      <Building2 size={22} />
                    </span>
                    <span className="rounded-full bg-[#D6C0FC]/50 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-[#150568]">
                      Schools &amp; B2B
                    </span>
                  </div>

                  <h2 className="mt-5 font-heading text-xl font-bold text-[#150568]">
                    School / Institution
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">
                    For school owners, principals, and academic directors exploring full-school
                    implementation.
                  </p>

                  <div className="mt-5 space-y-2.5 border-t border-slate-200/70 pt-4 text-xs text-slate-700">
                    <div className="flex items-start gap-2">
                      <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-[#6843E6]" />
                      <span>
                        <strong>Tech &amp; Business Book Models</strong> (School teachers + student
                        textbooks)
                      </span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-[#6843E6]" />
                      <span>
                        <strong>Training Model (24 Levels)</strong> taught by Eduverse instructors
                      </span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-[#6843E6]" />
                      <span>Full LMS Walkthrough, Accreditations &amp; School Operations</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between rounded-xl bg-[#150568] px-4 py-3 text-xs font-bold text-white transition group-hover:bg-[#6843E6]">
                  <span>Enter Full School Hub</span>
                  <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                </div>
              </button>

              {/* Card 2: Parent / Student (B2C) */}
              <button
                type="button"
                onClick={() => selectAudienceFromGateway('parent')}
                className="group flex flex-col justify-between rounded-3xl border-2 border-slate-200 bg-[#F7F6FF] p-6 text-left transition-all duration-200 hover:-translate-y-1 hover:border-[#6843E6] hover:bg-white hover:shadow-xl hover:shadow-[#6843E6]/10"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#6843E6] text-white shadow-md">
                      <Users size={22} />
                    </span>
                    <span className="rounded-full bg-[#38BDF8]/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-[#0096D6]">
                      Parents &amp; B2C
                    </span>
                  </div>

                  <h2 className="mt-5 font-heading text-xl font-bold text-[#150568]">
                    Parent / Family
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">
                    For parents enrolling their children directly in Eduverse&apos;s applied
                    technology &amp; business training.
                  </p>

                  <div className="mt-5 space-y-2.5 border-t border-slate-200/70 pt-4 text-xs text-slate-700">
                    <div className="flex items-start gap-2">
                      <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-[#0096D6]" />
                      <span>
                        <strong>Training Study Plans (24 Levels)</strong> taught by Eduverse
                        instructors
                      </span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-[#0096D6]" />
                      <span>
                        <strong>Learning Outcomes &amp; Progression</strong> across all age stages
                      </span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-[#0096D6]" />
                      <span>Student Projects, Parent Portal &amp; International Certificates</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between rounded-xl bg-[#6843E6] px-4 py-3 text-xs font-bold text-white transition group-hover:bg-[#150568]">
                  <span>Enter Parent Portal</span>
                  <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                </div>
              </button>
            </div>

            <p className="mt-6 text-center text-xs text-slate-400">
              You can switch between School View and Parent View anytime from the top navigation bar.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
