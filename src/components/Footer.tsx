import { FileDown } from 'lucide-react';
import { useAudience } from '../context/AudienceContext';

export default function Footer() {
  const { audience } = useAudience();
  const isParent = audience === 'parent';

  return (
    <footer className="border-t border-slate-200/60 bg-[#F7F9FC] py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 sm:flex-row">
        {/* Brand identity */}
        <div className="flex items-center gap-3">
          <img
            src="/images/eduverse-logo.png"
            alt="Eduverse Applied Schools"
            className="h-7 w-auto object-contain opacity-90"
          />
        </div>

        <div className="flex flex-col items-center gap-3 sm:flex-row sm:gap-5">
          {!isParent && (
            <a
              href="/docs/Eduverse_Company_Profile.pdf"
              download
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#150568] shadow-xs transition hover:border-[#6843E6]/45 hover:text-[#6843E6]"
            >
              <FileDown size={13} />
              <span>Company Profile PDF</span>
            </a>
          )}

          <p className="text-center text-xs tracking-tight text-[#94A3B8] sm:text-right">
            &copy; {new Date().getFullYear()} Eduverse Applied Schools.{' '}
            {isParent
              ? 'Applied education for a smarter generation.'
              : 'Applied education for a smarter generation · Institutional Partnerships Hub.'}
          </p>
        </div>
      </div>
    </footer>
  );
}
