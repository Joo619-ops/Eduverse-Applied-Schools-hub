import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import RoyalButton from './ui/RoyalButton';

const links = [
  { label: 'Tracks', href: '#tracks' },
  { label: 'Tech Plans', href: '#study-plans' },
  { label: 'Business Plans', href: '#business-study-plans' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'LMS Tour', href: '#lms-walkthrough' },
  { label: 'Standards', href: '#standards' },
  { label: 'Operations', href: '#how-it-works' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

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
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled
        ? 'bg-[#F7F9FC]/90 backdrop-blur-md border-b border-slate-200/60 py-3.5'
        : 'bg-transparent py-6'
        }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6">
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-3 transition-opacity hover:opacity-85">
          <img
            src="/images/eduverse-logo.png"
            alt="Eduverse Applied Schools"
            className="h-8 w-auto object-contain"
          />
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          <nav className="flex items-center gap-7">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-medium tracking-tight text-slate-500 transition-colors hover:text-slate-900"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Tactile Royal Button */}
          <RoyalButton href="#lms-walkthrough" variant="secondary" size="sm">
            Book a Demo
          </RoyalButton>
        </div>

        {/* Mobile menu trigger */}
        <button
          aria-label="Toggle navigation"
          className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-700 transition-colors hover:bg-slate-200/50 md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-b border-slate-200 bg-[#F7F9FC] md:hidden"
          >
            <div className="flex flex-col gap-2 px-6 py-5">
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
                Book a Demo
              </RoyalButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
