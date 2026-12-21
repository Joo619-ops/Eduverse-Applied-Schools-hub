import { useEffect, useRef } from 'react';
import { motion, useInView, animate } from 'framer-motion';
import { FileDown } from 'lucide-react';
import { useAudience } from '../context/AudienceContext';

interface Metric {
  target: number;
  suffix: string;
  label: string;
  sublabel: string;
}

const impactMetrics: Metric[] = [
  {
    target: 100,
    suffix: '+',
    label: 'Partner Schools & Institutions',
    sublabel: 'Egypt & Saudi Arabia',
  },
  {
    target: 10000,
    suffix: '+',
    label: 'Students Enrolled',
    sublabel: 'Active applied learners',
  },
  {
    target: 11,
    suffix: '',
    label: 'Countries Reached',
    sublabel: 'Regional distribution',
  },
  {
    target: 400,
    suffix: '+',
    label: 'Graduation Projects',
    sublabel: 'Portfolio-ready prototypes',
  },
];

const officialAccreditations = [
  {
    name: 'Array Accreditation (USA)',
    scope: 'International Institutional Accreditation & Student Certificates',
    src: '/images/accred-array.png',
  },
  {
    name: 'Saudi Ministry of Education',
    scope: 'Officially Approved Curricula & School Textbooks',
    src: '/images/accred-ksa.png',
  },
];

const globalStandards = [
  {
    name: 'Next Generation Science Standards (NGSS)',
    scope: 'Core Inquiry & Applied Science Integration',
    src: '/images/accred-ngss.png',
  },
  {
    name: 'International Society for Technology in Education (ISTE)',
    scope: 'Digital Citizenship & Computational Thinking',
    src: '/images/accred-iste.png',
  },
  {
    name: 'International Technology and Engineering Educators Association (ITEEA)',
    scope: 'Technological Literacy & Engineering Practices',
    src: '/images/accred-iteea.png',
  },
];

const partnerSchools = [
  'Futures Language Schools',
  'Donia Al-Ajyal International',
  'Nile Private Schools',
  'Sakr Immersion Schools',
  'Royal International Schools',
  'Matrix International Schools',
  'Al-Andalus Private Schools',
  'Irtiqaa International',
  'Oakwood International',
  'Manar Al-Alem International',
  'Nahj International Schools',
  'Al-Sarawat National Schools',
  'Tabuk International Schools',
  'Elite Obhur International',
  'Ali Mubarak Private Schools',
  'Al-Falah International',
  'Norwich International College',
  'Helalia Language School',
  'Obeikan',
  'Sunlight International',
];

// ── Smooth In-View Animated Counter ──────────────────────────────────────────
function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  useEffect(() => {
    if (!isInView || !ref.current) return;
    const node = ref.current;
    const controls = animate(0, target, {
      duration: 2.2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate(latest) {
        node.textContent = Math.round(latest).toLocaleString() + suffix;
      },
    });
    return () => controls.stop();
  }, [isInView, target, suffix]);

  return <span ref={ref}>0{suffix}</span>;
}

export default function TrustAccreditation() {
  const { audience } = useAudience();
  const isParent = audience === 'parent';

  return (
    <section id="standards" className="relative overflow-hidden bg-[#09090B] py-24 sm:py-32 text-white border-t border-white/10">
      <div className="relative mx-auto max-w-6xl px-6">

        {/* Section Heading — Editorial Luxury Typography */}
        <div className="mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl"
          >
            <span className="font-mono text-xs uppercase tracking-widest text-[#C29FFA]">
              Accredited Global Reach
            </span>
            <h2 className="mt-2.5 font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Institutional Trust &amp; Standards
            </h2>
            <p className="mt-3.5 text-base text-slate-400">
              Validated by international accreditation bodies and government ministries across the Middle East and worldwide.
            </p>
          </motion.div>

          {!isParent && (
            <a
              href="/docs/Eduverse_Company_Profile.pdf"
              download
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-[#C29FFA]/30 bg-white/[0.06] px-4 py-2.5 text-xs font-semibold text-white transition hover:border-[#C29FFA]/60 hover:bg-[#6843E6]/25 md:self-auto"
            >
              <FileDown size={15} className="text-[#C29FFA]" />
              <span>Download Company Profile (PDF)</span>
            </a>
          )}
        </div>

        {/* ── 1. Editorial Metrics Row (Borderless, Separated Only by Thin Hairlines) ── */}
        <div className="border-y border-white/10 py-10 md:py-14 my-14">
          <div className="grid grid-cols-2 divide-y divide-white/10 md:divide-y-0 md:divide-x divide-white/10 lg:grid-cols-4">
            {impactMetrics.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col justify-center px-4 sm:px-8 py-6 md:py-2"
              >
                <span className="font-heading text-5xl md:text-6xl font-bold tracking-tight text-white">
                  <AnimatedCounter target={stat.target} suffix={stat.suffix} />
                </span>
                <span className="mt-3 text-sm font-medium text-white/90">
                  {stat.label}
                </span>
                <span className="mt-1 text-xs font-mono uppercase tracking-wider text-slate-500">
                  {stat.sublabel}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── 2. Real Accreditation & Standards Logos (Editorial Showcase Strip) ── */}
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8 pt-4 pb-8">

          {/* Official Institutional Accreditations */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.02] p-8"
          >
            <div>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#C29FFA]">
                Official Accreditations
              </span>
              <h3 className="mt-1 font-heading text-lg font-bold text-white">
                Government &amp; International Recognition
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                Endorsed by national educational ministries and international accreditation agencies for student certification and curricula validity.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-10">
              {officialAccreditations.map((item) => (
                <div key={item.name} className="flex flex-col items-start gap-2.5">
                  <img
                    src={item.src}
                    alt={item.name}
                    className="h-10 md:h-12 w-auto max-w-[180px] object-contain brightness-0 invert opacity-75 hover:opacity-100 transition-all duration-300 hover:scale-105 cursor-pointer"
                  />
                  <span className="font-mono text-[10px] tracking-wide text-slate-400">
                    {item.name}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Aligned Global Standards */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.02] p-8"
          >
            <div>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-slate-400">
                Pedagogical Frameworks
              </span>
              <h3 className="mt-1 font-heading text-lg font-bold text-white">
                Aligned Global Curricular Standards
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                Engineered from the ground up to fulfill the benchmark expectations of worldwide computer science and applied engineering standards.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-10">
              {globalStandards.map((item) => (
                <div key={item.name} className="flex flex-col items-start gap-2.5">
                  <img
                    src={item.src}
                    alt={item.name}
                    className="h-10 md:h-12 w-auto max-w-[170px] object-contain brightness-0 invert opacity-75 hover:opacity-100 transition-all duration-300 hover:scale-105 cursor-pointer"
                  />
                  <span className="font-mono text-[10px] tracking-wide text-slate-400">
                    {item.name.split(' (')[0]}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

        </div>

        {/* ── 3. Partner Schools Marquee: Subtle Monochrome Typographic Stream ── */}
        <div className="mt-14 overflow-hidden rounded-xl border border-white/10 bg-white/[0.02] py-4 backdrop-blur-[2px]">
          <div
            className="flex select-none overflow-hidden"
            style={{
              maskImage: 'linear-gradient(to right, transparent, black 12%, black 88%, transparent)',
              WebkitMaskImage: 'linear-gradient(to right, transparent, black 12%, black 88%, transparent)',
            }}
          >
            <motion.div
              animate={{ x: ['0%', '-50%'] }}
              transition={{
                repeat: Infinity,
                duration: 36,
                ease: 'linear',
              }}
              className="flex shrink-0 items-center gap-7 whitespace-nowrap pr-7 font-mono text-xs uppercase tracking-widest text-slate-400"
            >
              {[...partnerSchools, ...partnerSchools].map((name, idx) => (
                <span key={`${name}-${idx}`} className="flex items-center gap-7">
                  <span className="transition-colors hover:text-white">{name}</span>
                  <span className="text-white/20">·</span>
                </span>
              ))}
            </motion.div>
          </div>
        </div>

      </div>
    </section>
  );
}
