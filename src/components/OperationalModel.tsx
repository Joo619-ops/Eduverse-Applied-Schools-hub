import { motion } from 'framer-motion';
import {
  BookOpenCheck,
  MonitorPlay,
  GraduationCap,
  Award,
} from 'lucide-react';
import { operationalCards } from '../data/hubData';
import MagicCard from './ui/MagicCard';

const iconMap: Record<string, React.FC<{ size?: number; className?: string }>> = {
  BookOpenCheck,
  MonitorPlay,
  GraduationCap,
  Award,
};

export default function OperationalModel() {
  return (
    <section id="how-it-works" className="relative bg-[#F7F9FC] py-24 sm:py-32 border-t border-slate-200/60">
      <div className="mx-auto max-w-6xl px-6">
        
        {/* Section Heading — Editorial Scroll Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14 max-w-xl"
        >
          <h2 className="font-heading text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
            Operating Architecture
          </h2>
          <p className="mt-3 text-base text-[#64748B]">
            A frictionless deployment model engineered to integrate with existing institutional schedules.
          </p>
        </motion.div>

        {/* 4 Architectural Bento Cards with 3D Tilt & Silky Light-Swipe */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {operationalCards.map((card, i) => {
            const Icon = iconMap[card.icon];
            const stepNumber = String(i + 1).padStart(2, '0');

            return (
              <MagicCard
                key={card.title}
                theme="light"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col justify-between p-7 hover:-translate-y-1.5 hover:border-[#2C1B54]/25 hover:shadow-[0_16px_35px_rgba(44,27,84,0.06)] transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-100 bg-[#F7F9FC] text-slate-800 transition-transform duration-300 group-hover:scale-105">
                      {Icon && <Icon size={18} />}
                    </div>
                    <span className="font-mono text-xs font-medium text-slate-300 group-hover:text-slate-400 transition-colors">
                      {stepNumber}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-base font-bold tracking-tight text-[#0F172A]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                    {card.body}
                  </p>
                </div>
              </MagicCard>
            );
          })}
        </div>

      </div>
    </section>
  );
}
