import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Building2, Users } from 'lucide-react';
import { useAudience } from '../context/AudienceContext';
import RoyalButton from './ui/RoyalButton';

const schoolLinks = [
  { label: 'Programs & Plans', href: '#tracks' },
  { label: 'Projects', href: '#projects' },
  { label: 'LMS Tour', href: '#lms-walkthrough' },
  { label: 'Accreditations', href: '#certificates' },
  { label: 'Operations', href: '#how-it-works' },
];

const parentLinks = [
  { label: 'Training & Outcomes', href: '#tracks' },
  { label: 'Student Projects', href: '#projects' },
  { label: 'Parent & Student LMS', href: '#lms-walkthrough' },
  { label: 'Certificates', href: '#certificates' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { audience, setAudience } = useAudience();

  const links = audience === 'parent' ? parentLinks : schoolLinks;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#F7F9FC]/90 backdrop-blur-md border-b border-slate-200/60 py-3.5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6">
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-3 shrink-0 transition-opacity hover:opacity-85">
          <img
            src="/images/eduverse-logo.png"
            alt="Eduverse Applied Schools"
            className="h-8 w-auto object-contain"
          />
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-5 lg:flex">
          <nav className="flex items-center gap-6">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-medium tracking-tight text-slate-600 transition-colors hover:text-[#150568]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Persistent Audience Mode Toggle (School vs Parent) */}
          <div
            role="group"
            aria-label="Select audience view"
            className="flex items-center rounded-full border border-[#D6C0FC] bg-white p-0.5 shadow-sm"
          >
            <button
              type="button"
              onClick={() => setAudience('school')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold transition-all ${
                audience === 'school'
                  ? 'bg-[#150568] text-white shadow-sm'
                  : 'text-slate-500 hover:text-[#150568]'
              }`}
            >
              <Building2 size={12} />
              <span>School</span>
            </button>
            <button
              type="button"
              onClick={() => setAudience('parent')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold transition-all ${
                audience === 'parent'
                  ? 'bg-[#6843E6] text-white shadow-sm'
                  : 'text-slate-500 hover:text-[#6843E6]'
              }`}
            >
              <Users size={12} />
              <span>Parent</span>
            </button>
          </div>

          <RoyalButton href="#lms-walkthrough" variant="secondary" size="sm">
            {audience === 'parent' ? 'Parent LMS' : 'Book a Demo'}
          </RoyalButton>
        </div>

        {/* Mobile menu trigger + compact role switcher */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => setAudience(audience === 'school' ? 'parent' : 'school')}
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold text-white shadow-sm ${
              audience === 'parent' ? 'bg-[#6843E6]' : 'bg-[#150568]'
            }`}
          >
            {audience === 'parent' ? <Users size={11} /> : <Building2 size={11} />}
            <span>{audience === 'parent' ? 'Parent' : 'School'}</span>
          </button>

          <button
            aria-label="Toggle navigation"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-700 transition-colors hover:bg-slate-200/50"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-b border-slate-200 bg-[#F7F9FC] lg:hidden"
          >
            <div className="flex flex-col gap-2 px-6 py-5">
              {/* Mobile Role Switcher */}
              <div className="mb-2 grid grid-cols-2 gap-2 rounded-xl border border-[#D6C0FC] bg-white p-1">
                <button
                  type="button"
                  onClick={() => {
                    setAudience('school');
                    setMobileOpen(false);
                  }}
                  className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold ${
                    audience === 'school' ? 'bg-[#150568] text-white' : 'text-slate-600'
                  }`}
                >
                  <Building2 size={13} />
                  <span>School View</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAudience('parent');
                    setMobileOpen(false);
                  }}
                  className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold ${
                    audience === 'parent' ? 'bg-[#6843E6] text-white' : 'text-slate-600'
                  }`}
                >
                  <Users size={13} />
                  <span>Parent View</span>
                </button>
              </div>

              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg py-2 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900"
                >
                  {link.label}
                </a>
              ))}
              <RoyalButton
                href="#lms-walkthrough"
                variant="primary"
                size="sm"
                className="mt-3 w-full"
                onClick={() => setMobileOpen(false)}
              >
                {audience === 'parent' ? 'Explore Parent LMS' : 'Book a Demo'}
              </RoyalButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
