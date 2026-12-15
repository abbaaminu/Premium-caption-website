import React from 'react';
import { RoutePath } from '../types';
import { ShieldCheck, Mail, Laptop, Heart, Download, Smartphone } from 'lucide-react';
import appLogoImg from '../assets/images/app_logo_icon_1784821784642.jpg';
import { DOWNLOADS } from '../config/downloads';

interface FooterProps {
  navigateTo: (path: RoutePath) => void;
}

export default function Footer({ navigateTo }: FooterProps) {

  const handleNavClick = (path: RoutePath, e: React.MouseEvent) => {
    e.preventDefault();
    navigateTo(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goHomeAndScroll = (id: string, e: React.MouseEvent, delay = 150) => {
    e.preventDefault();
    navigateTo('home');
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, delay);
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-gray-300 py-16 transition-colors duration-300 border-t border-white/5" id="site-footer">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-white/5">

          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="#/"
              onClick={(e) => { e.preventDefault(); navigateTo('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="flex items-center gap-2 focus:outline-none"
              id="footer-logo-link"
            >
              <img src={appLogoImg} alt="Live Caption Player" className="h-9 w-9 rounded-lg object-cover shadow shadow-sky-500/20" referrerPolicy="no-referrer" />
              <span className="font-display text-base font-bold tracking-tight text-white">
                Live <span className="text-sky-400">Caption Player</span>
              </span>
            </a>
            <p className="text-xs text-gray-400 leading-relaxed max-w-sm">
              The professional offline subtitle engine for desktop and Android. Local Vosk recognition on Windows, macOS and Linux, and Sherpa-ONNX on your phone. Your audio never leaves your device.
            </p>
            <div className="flex items-center gap-2 text-xs font-mono text-gray-500">
              <Laptop className="h-3.5 w-3.5 text-sky-400" />
              <span>Windows · macOS · Linux · Android 8.0+</span>
            </div>

            {/* Quick download buttons */}
            <div className="flex flex-wrap gap-2 pt-1">
              <a
                href={DOWNLOADS.android.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg accent-gradient px-3 py-1.5 text-xs font-semibold text-white hover:opacity-95"
                id="footer-download-android"
              >
                <Smartphone className="h-3.5 w-3.5" />
                Android
              </a>
              {(['win', 'mac', 'linux'] as const).map((id) => (
                <a
                  key={id}
                  href={DOWNLOADS[id].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs font-semibold text-gray-200 hover:bg-white/5"
                  id={`footer-download-${id}`}
                >
                  <Download className="h-3.5 w-3.5" />
                  {DOWNLOADS[id].label}
                </a>
              ))}
            </div>
          </div>

          {/* Navigational Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white font-mono">
              Product Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a
                  href="#/"
                  onClick={(e) => goHomeAndScroll('features-section', e, 100)}
                  className="hover:text-sky-400 transition-colors"
                >
                  Core Features
                </a>
              </li>
              <li>
                <a
                  href="#/"
                  onClick={(e) => goHomeAndScroll('mobile-section', e)}
                  className="hover:text-sky-400 transition-colors flex items-center gap-1"
                  id="footer-link-android"
                >
                  <Smartphone className="h-3 w-3" />
                  Android App
                </a>
              </li>
              <li>
                <a
                  href="#/pricing"
                  onClick={(e) => handleNavClick('pricing', e)}
                  className="hover:text-sky-400 transition-colors font-semibold"
                  id="footer-link-pricing"
                >
                  Pricing Plan ($1/Mo)
                </a>
              </li>
              <li>
                <a
                  href="#/"
                  onClick={(e) => goHomeAndScroll('download-section', e)}
                  className="hover:text-sky-400 transition-colors flex items-center gap-1"
                >
                  <Download className="h-3 w-3" />
                  All Downloads
                </a>
              </li>
            </ul>
          </div>

          {/* Legal Policies */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white font-mono">
              Paddle Merchant Compliance Policies
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a
                  href="#/terms"
                  onClick={(e) => handleNavClick('terms', e)}
                  className="hover:text-sky-400 transition-colors"
                  id="footer-link-terms"
                >
                  Terms of Service (ToS)
                </a>
              </li>
              <li>
                <a
                  href="#/privacy"
                  onClick={(e) => handleNavClick('privacy', e)}
                  className="hover:text-sky-400 transition-colors"
                  id="footer-link-privacy"
                >
                  Privacy Policy & Offline Guarantee
                </a>
              </li>
              <li>
                <a
                  href="#/refunds"
                  onClick={(e) => handleNavClick('refunds', e)}
                  className="hover:text-sky-400 transition-colors"
                  id="footer-link-refunds"
                >
                  Refund & Cancellation Policy
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Metadata Panel */}
        <div className="mt-12 space-y-6">

          {/* Merchant Account Details Card */}
          <div className="rounded-xl bg-[#0F172A]/80 p-6 border border-white/5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">

            <div className="md:col-span-8 space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-bold text-white font-mono">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                <span>OFFICIAL MERCHANT COMPLIANCE STATEMENT</span>
              </div>
              <p className="text-[11px] text-gray-400 leading-normal">
                "Live Caption Player" is proudly operated and managed by our developer merchant account at <span className="text-white font-semibold">support@stackbuildco.com</span>. Subscriptions are billed on a monthly recurring schedule at exactly $1.00 USD. Checkouts, invoice drafting, and subscription state webhooks are routed securely through Paddle. No credit card details are ever stored locally.
              </p>
            </div>

            <div className="md:col-span-4 flex flex-col md:items-end gap-1.5 border-t md:border-t-0 md:border-l border-white/5 pt-4 md:pt-0 md:pl-6">
              <span className="text-[10px] font-mono text-gray-500 uppercase">Support Mailbox</span>
              <a
                href="mailto:support@stackbuildco.com"
                className="flex items-center gap-1.5 text-xs text-sky-400 hover:text-sky-300 font-bold transition-colors"
              >
                <Mail className="h-4 w-4" />
                <span>support@stackbuildco.com</span>
              </a>
            </div>

          </div>

          {/* Trademark Footer Line */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
            <p>
              © {currentYear} Live Caption Player. All Rights Reserved. Not affiliated with VLC Media Player or VideoLAN organization. Android is a trademark of Google LLC.
            </p>
            <div className="flex items-center gap-1">
              <span>Developed for private speech indexing</span>
              <Heart className="h-3 w-3 text-sky-400 fill-sky-400" />
            </div>
          </div>

        </div>

      </div>
    </footer>
  );
}
