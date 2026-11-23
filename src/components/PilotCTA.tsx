import { CalendarCheck, MessageCircle } from 'lucide-react';
import RoyalButton from './ui/RoyalButton';

export default function PilotCTA() {
  return (
    <section id="pilot" className="relative bg-[#F7F9FC] py-24 sm:py-32 border-t border-slate-200/60">
      <div className="mx-auto max-w-6xl px-6">
        
        {/* Monolithic Royal Obsidian Architectural Card */}
        <div className="relative overflow-hidden rounded-3xl bg-[#110924] border border-white/10 p-10 text-center shadow-[0_24px_60px_rgba(17,9,36,0.35)] sm:p-14 lg:p-20">
          
          {/* Subtle Central Architectural Radial Glow & Hairline Grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 select-none bg-[radial-gradient(circle_at_50%_35%,rgba(194,159,250,0.18),transparent_70%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 select-none opacity-[0.06]"
            style={{
              backgroundImage: 'radial-gradient(circle, #FFFFFF 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }}
          />

          <div className="relative mx-auto max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-widest text-[#C29FFA]">
              Low-Risk Implementation
            </span>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              One-Semester Institutional Pilot
            </h2>

            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Validate student engagement and academic impact across one cohort before school-wide integration.
            </p>

            {/* Tactile Royal CTA Actions */}
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <RoyalButton
                href="mailto:info@eduverse.com?subject=Technical%20Meeting%20Request"
                variant="white"
                size="md"
                className="w-full sm:w-auto"
              >
                <CalendarCheck size={16} />
                <span>Schedule Technical Meeting</span>
              </RoyalButton>

              <RoyalButton
                href="https://wa.me/962770000000?text=Hi%20Eduverse%2C%20I%27d%20like%20to%20learn%20more%20about%20the%20pilot."
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
                size="md"
                className="w-full sm:w-auto"
              >
                <MessageCircle size={16} />
                <span>Chat on WhatsApp</span>
              </RoyalButton>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
