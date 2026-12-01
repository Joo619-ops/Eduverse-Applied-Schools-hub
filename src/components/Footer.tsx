export default function Footer() {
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

        {/* Minimal Copyright & Disclaimer */}
        <p className="text-xs tracking-tight text-[#94A3B8]">
          &copy; {new Date().getFullYear()} Eduverse Applied Schools. Engineered for institutional decision-makers.
        </p>

      </div>
    </footer>
  );
}
