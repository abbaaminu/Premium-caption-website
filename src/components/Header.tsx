import React, { useState } from 'react';
import { RoutePath } from '../types';
import { Menu, X, Sun, Moon, Download, ShieldCheck, Smartphone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import appLogoImg from '../assets/images/app_logo_icon_1784821784642.jpg';
import { DOWNLOADS } from '../config/downloads';

interface HeaderProps {
  currentPath: RoutePath;
  navigateTo: (path: RoutePath) => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
}

interface NavItem {
  label: string;
  path: RoutePath;
  /** If set, the item goes to the home page and scrolls to this element id */
  anchor?: string;
}

export default function Header({ currentPath, navigateTo, darkMode, toggleDarkMode }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: NavItem[] = [
    { label: 'Features', path: 'home' }, // Home contains Features section
    { label: 'Android App', path: 'home', anchor: 'mobile-section' },
    { label: 'Pricing Plan', path: 'pricing' },
    { label: 'Terms of Service', path: 'terms' },
    { label: 'Privacy Policy', path: 'privacy' },
    { label: 'Refund Policy', path: 'refunds' },
  ];

  const scrollToId = (id: string, delay = 120) => {
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      else window.scrollTo({ top: 0, behavior: 'smooth' });
    }, delay);
  };

  const handleNavClick = (item: NavItem, e: React.MouseEvent) => {
    e.preventDefault();
    navigateTo(item.path);
    setMobileMenuOpen(false);

    if (item.anchor) {
      scrollToId(item.anchor);
    } else if (item.path === 'home') {
      scrollToId('features-section', 100);
    }
  };

  const goToDownloads = () => {
    setMobileMenuOpen(false);
    navigateTo('home');
    scrollToId('download-section', 150);
  };

  const isActive = (item: NavItem) => !item.anchor && currentPath === item.path;
  const slug = (item: NavItem) => (item.anchor ? 'android' : item.path);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200/80 bg-white/85 backdrop-blur-md transition-colors duration-300 dark:border-white/5 dark:bg-[#0F172A]/85" id="nav-header">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <a
          href="#/"
          onClick={(e) => { e.preventDefault(); navigateTo('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          className="flex items-center gap-2.5 focus:outline-none group"
          id="logo-link"
        >
          <img
            src={appLogoImg}
            alt="Live Caption Player Logo"
            className="h-10 w-10 rounded-xl shadow-md shadow-sky-500/10 object-cover ring-1 ring-sky-400/30 group-hover:scale-105 transition-transform"
            referrerPolicy="no-referrer"
          />
          <span className="font-display text-lg font-bold tracking-tight text-gray-900 dark:text-white sm:text-xl">
            Live Caption<span className="text-gradient font-medium ml-1 text-sm uppercase tracking-widest">Player</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          {navItems.map((item) => {
            const active = isActive(item);
            return (
              <a
                key={item.label}
                href={`#/${item.path}`}
                onClick={(e) => handleNavClick(item, e)}
                className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  active
                    ? 'bg-sky-50 text-sky-700 dark:bg-white/10 dark:text-sky-400'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white'
                }`}
                id={`nav-item-${slug(item)}`}
              >
                {item.anchor && <Smartphone className="h-3.5 w-3.5" />}
                {item.label}
                {item.anchor && (
                  <span className="rounded bg-emerald-500/15 px-1 py-px font-mono text-[9px] font-bold uppercase text-emerald-600 dark:text-emerald-400">
                    New
                  </span>
                )}
              </a>
            );
          })}
        </nav>

        {/* Action Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={toggleDarkMode}
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 dark:text-slate-400 dark:hover:bg-white/5 focus:outline-none"
            aria-label="Toggle Theme"
            id="theme-toggle-desktop"
          >
            {darkMode ? <Sun className="h-5 w-5 text-amber-400" /> : <Moon className="h-5 w-5" />}
          </button>

          {/* Download CTA */}
          <a
            href="#download-section"
            onClick={(e) => { e.preventDefault(); goToDownloads(); }}
            className="flex items-center gap-1.5 rounded-lg accent-gradient px-4 py-2 text-sm font-semibold text-white transition-all shadow-md shadow-sky-500/10 hover:opacity-95"
            id="download-cta-header"
          >
            <Download className="h-4 w-4" />
            <span>Download</span>
          </a>
        </div>

        {/* Mobile menu toggle & Theme toggle */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={toggleDarkMode}
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 dark:text-slate-400 dark:hover:bg-white/5 focus:outline-none"
            aria-label="Toggle Theme"
            id="theme-toggle-mobile"
          >
            {darkMode ? <Sun className="h-5 w-5 text-amber-400" /> : <Moon className="h-5 w-5" />}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 dark:text-slate-400 dark:hover:bg-white/5 focus:outline-none"
            aria-label="Toggle Menu"
            id="mobile-menu-toggle"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-t border-gray-100 bg-white dark:border-white/5 dark:bg-[#0F172A] px-4 py-4 space-y-2 shadow-inner"
            id="mobile-nav-menu"
          >
            {navItems.map((item) => {
              const active = isActive(item);
              return (
                <a
                  key={item.label}
                  href={`#/${item.path}`}
                  onClick={(e) => handleNavClick(item, e)}
                  className={`flex items-center gap-2 px-4 py-3 rounded-xl text-base font-medium transition-all ${
                    active
                      ? 'bg-sky-50 text-sky-700 dark:bg-white/10 dark:text-sky-400'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white'
                  }`}
                  id={`mobile-nav-item-${slug(item)}`}
                >
                  {item.anchor && <Smartphone className="h-4 w-4" />}
                  {item.label}
                </a>
              );
            })}

            <div className="pt-4 border-t border-gray-100 dark:border-white/5 space-y-3">
              {/* Direct APK link: most useful for visitors already on their phone */}
              <a
                href={DOWNLOADS.android.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-xl accent-gradient py-3.5 text-center text-base font-semibold text-white transition-all shadow-md shadow-sky-500/10"
                id="mobile-download-apk-cta"
              >
                <Smartphone className="h-5 w-5" />
                <span>Get the Android App</span>
              </a>
              <a
                href="#download-section"
                onClick={(e) => { e.preventDefault(); goToDownloads(); }}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 py-3 text-center text-sm font-semibold text-gray-700 dark:border-white/10 dark:text-slate-200"
                id="mobile-download-cta"
              >
                <Download className="h-4 w-4" />
                <span>Windows, macOS & Linux downloads</span>
              </a>
            </div>

            <div className="mt-4 flex items-center justify-center gap-1.5 px-4 text-center text-xs text-gray-400 dark:text-slate-500 font-mono">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
              <span>Paddle Merchant Compliant</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
