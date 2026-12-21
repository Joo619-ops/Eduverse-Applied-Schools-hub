import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, CheckCircle2, ZoomIn, X, ShieldCheck, Download } from 'lucide-react';
import { useAudience } from '../context/AudienceContext';
import MagicCard from './ui/MagicCard';

interface Certificate {
  id: string;
  title: string;
  issuer: string;
  scope: string;
  badge: string;
  description: string;
  image: string;
  aspect: 'landscape' | 'portrait';
  highlights: string[];
}

const certificates: Certificate[] = [
  {
    id: 'array-usa',
    title: 'Array International Student Certificate (USA)',
    issuer: 'Array Global Accreditation · United States',
    scope: 'Institutional Curriculum & Student Competency Accreditation',
    badge: 'USA Official Accreditation',
    description: 'Officially recognized international certification awarded to students upon completing Eduverse applied technology and business curriculum pathways. Validates verified mastery against US applied education benchmarks.',
    image: '/images/cert-array.webp',
    aspect: 'landscape',
    highlights: [
      'Accredited by Array Global Standards (USA)',
      'Verifiable student portfolio credential for college admissions',
      'Endorses mastery across AI, Coding, Cyber & Mini MBA',
      'Accepted by top international and American curriculum schools',
    ],
  },
  {
    id: 'huawei-ict',
    title: 'Huawei ICT Academy Student Certification',
    issuer: 'Huawei ICT Academy · Industry Technology Credential',
    scope: 'Industry-Grade Applied Technology & ICT Mastery',
    badge: 'Huawei Industry Partner',
    description: 'Industry-standard technological certification powered in collaboration with Huawei. Equips school graduates with real-world technical credibility in networking, cloud fundamentals, and applied computing.',
    image: '/images/cert-huawei.webp',
    aspect: 'portrait',
    highlights: [
      'Official industry credential backed by Huawei ICT Academy',
      'Direct technical endorsement in Applied Computing & Systems',
      'Builds verifiable career-readiness before high-school graduation',
      'Seamless stepping stone to professional enterprise certifications',
    ],
  },
];

export default function Certifications() {
  const { audience } = useAudience();
  const isParent = audience === 'parent';
  const [activeCert, setActiveCert] = useState<Certificate | null>(null);

  return (
    <section id="certificates" className="relative bg-[#F7F9FC] py-24 sm:py-32 border-t border-slate-200/60">
      <div className="mx-auto max-w-6xl px-6">

        {/* ── Section Header: Editorial Swiss Minimalist Authority ── */}
        <div className="mb-14 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-2">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#2C1B54]/10 text-[#2C1B54]">
                <Award size={12} />
              </span>
              <span className="font-mono text-xs uppercase tracking-widest text-[#2C1B54] font-semibold">
                Dual International Credentials
              </span>
            </div>

            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl lg:text-5xl">
              Accredited Student Certifications.
              <br />
              Array (USA) &amp; Huawei.
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#64748B]">
              Every learner who completes our semester projects and capstone evaluations earns officially verified dual credentials—providing tangible proof of applied capability for universities and employers.
            </p>
          </motion.div>
        </div>

        {/* ── 2 High-End Certificate Showcase Cards ── */}
        <div className="grid gap-8 lg:grid-cols-2">
          {certificates.map((cert, i) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: i * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <MagicCard
                theme="light"
                className="group flex flex-col justify-between overflow-hidden p-0 hover:-translate-y-1.5 hover:border-[#2C1B54]/30 hover:shadow-[0_22px_50px_rgba(44,27,84,0.08)] transition-all duration-300"
              >
                {/* Certificate Frame Preview Header */}
                <div
                  onClick={() => setActiveCert(cert)}
                  className="relative flex aspect-[16/11] w-full cursor-pointer items-center justify-center overflow-hidden bg-gradient-to-b from-slate-100/90 to-slate-200/50 p-6 sm:p-8"
                >
                  {/* Subtle Grid in Background */}
                  <div
                    className="pointer-events-none absolute inset-0 opacity-40 select-none"
                    style={{
                      backgroundImage: 'radial-gradient(circle, #CBD5E1 1px, transparent 1px)',
                      backgroundSize: '20px 20px',
                    }}
                  />

                  {/* Certificate Image Frame */}
                  <div className="relative z-10 flex h-full w-full items-center justify-center transition-transform duration-300 group-hover:scale-[1.02]">
                    <img
                      src={cert.image}
                      alt={cert.title}
                      className="max-h-full max-w-full rounded-lg object-contain shadow-[0_12px_30px_rgba(15,23,42,0.14)] ring-1 ring-slate-900/10"
                    />
                  </div>

                  {/* Expand Overlay Pill */}
                  <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#0F172A]/20 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/95 px-4 py-2 font-mono text-xs font-semibold text-[#0F172A] shadow-xl">
                      <ZoomIn size={14} />
                      <span>Inspect High-Res Certificate</span>
                    </span>
                  </div>

                  {/* Top-Right Badge */}
                  <div className="absolute top-4 right-4 z-20">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/60 bg-white/90 px-3 py-1 font-mono text-[10px] font-semibold text-[#2C1B54] shadow-sm backdrop-blur-md">
                      <ShieldCheck size={12} className="text-[#2C1B54]" />
                      {cert.badge}
                    </span>
                  </div>
                </div>

                {/* Card Content & Highlights */}
                <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                  <div>
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#6843E6]">
                      {cert.issuer}
                    </span>

                    <h3 className="mt-1.5 font-heading text-xl font-bold tracking-tight text-[#0F172A] group-hover:text-[#2C1B54] transition-colors">
                      {cert.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
                      {cert.description}
                    </p>

                    {/* Highlights List */}
                    <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-5">
                      {cert.highlights.map((item, hi) => (
                        <li key={hi} className="flex items-start gap-2.5 text-xs text-[#475569]">
                          <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-[#2C1B54]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Interactive Modal Trigger */}
                  <div className="mt-7 flex items-center justify-between border-t border-slate-100 pt-5">
                    <button
                      onClick={() => setActiveCert(cert)}
                      className="inline-flex items-center gap-2 font-mono text-xs font-bold text-[#2C1B54] hover:text-[#16082B] transition-colors"
                    >
                      <ZoomIn size={14} />
                      <span>View Official Sample</span>
                    </button>

                    <a
                      href={cert.image}
                      download
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-500 hover:text-slate-900 transition-colors"
                    >
                      <Download size={13} />
                      <span>Save Copy</span>
                    </a>
                  </div>
                </div>
              </MagicCard>
            </motion.div>
          ))}
        </div>

        {/* ── Key Institutional Benefits Strip ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-14 grid gap-6 sm:grid-cols-3 rounded-2xl border border-slate-200/80 bg-white p-7 shadow-sm"
        >
          <div className="flex flex-col gap-1.5">
            <span className="font-mono text-xs font-bold text-[#2C1B54]">01 / Portfolio Impact</span>
            <h4 className="font-heading text-sm font-bold text-[#0F172A]">Global University Recognition</h4>
            <p className="text-xs leading-relaxed text-[#64748B]">
              Accredited certificates bolster high-school transcripts, proving rigorous hands-on STEM competency for admissions.
            </p>
          </div>

          <div className="flex flex-col gap-1.5 border-t sm:border-t-0 sm:border-l border-slate-100 pt-4 sm:pt-0 sm:pl-6">
            <span className="font-mono text-xs font-bold text-[#2C1B54]">02 / Fraud-Proof Verification</span>
            <h4 className="font-heading text-sm font-bold text-[#0F172A]">Unique Serial Numbers &amp; QR</h4>
            <p className="text-xs leading-relaxed text-[#64748B]">
              Each issued certificate is registered on the official international portal with verifiable credential IDs.
            </p>
          </div>

          <div className="flex flex-col gap-1.5 border-t sm:border-t-0 sm:border-l border-slate-100 pt-4 sm:pt-0 sm:pl-6">
            <span className="font-mono text-xs font-bold text-[#2C1B54]">
              {isParent ? '03 / Direct Issuance' : '03 / Turnkey Issuance'}
            </span>
            <h4 className="font-heading text-sm font-bold text-[#0F172A]">
              {isParent ? 'Evaluated & Delivered Directly' : 'Zero Overhead for School Staff'}
            </h4>
            <p className="text-xs leading-relaxed text-[#64748B]">
              Eduverse audits student project rubrics, grades portfolios, and delivers physical and digital certificates directly.
            </p>
          </div>
        </motion.div>

      </div>

      {/* ── High-Resolution Certificate Lightbox Modal ── */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 sm:p-6 backdrop-blur-md"
            onClick={() => setActiveCert(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0F172A] text-white shadow-2xl"
            >
              {/* Modal Top Bar */}
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
                <div className="flex items-center gap-3">
                  <span className="rounded border border-[#C29FFA]/30 bg-[#2C1B54]/50 px-2.5 py-1 font-mono text-xs font-semibold text-[#C29FFA]">
                    {activeCert.badge}
                  </span>
                  <span className="hidden sm:inline font-mono text-xs text-slate-400">
                    {activeCert.issuer}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <a
                    href={activeCert.image}
                    download
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-3 py-1.5 font-mono text-xs text-slate-200 hover:bg-white/20 transition-colors"
                  >
                    <Download size={13} />
                    <span>Download</span>
                  </a>
                  <button
                    onClick={() => setActiveCert(null)}
                    className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>

              {/* High-Res Image Display Area */}
              <div className="flex flex-1 items-center justify-center overflow-auto bg-black/50 p-4 sm:p-8">
                <img
                  src={activeCert.image}
                  alt={activeCert.title}
                  className="max-h-[68vh] w-auto max-w-full rounded-lg object-contain shadow-2xl ring-1 ring-white/15"
                />
              </div>

              {/* Modal Bottom Metadata */}
              <div className="border-t border-white/10 bg-[#0F172A] px-6 py-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="font-heading text-lg font-bold text-white">
                      {activeCert.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-400">
                      {activeCert.scope}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-mono text-[#C29FFA]">
                    <ShieldCheck size={14} />
                    <span>Officially Certified Credential</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}