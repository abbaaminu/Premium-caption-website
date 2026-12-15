import React, { useEffect, useState } from 'react';
import { Play, Subtitles, FileText, Film, Check, Lock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import appLogoImg from '../assets/images/app_logo_icon_1784821784642.jpg';

interface PhoneMockupProps {
  variant?: 'player' | 'export';
  className?: string;
}

const DEMO_LINES = [
  'Welcome back! Today we are looking at fully offline captions.',
  'Everything is transcribed right here on the phone.',
  'No audio is ever uploaded to a server.',
  'Save the captions as a subtitle file, or burn them into the video.',
];

/**
 * CSS-only phone frame that imitates the Android app (no screenshot needed).
 * Fixed 220x450 size; wrap it in a scaled container if you need it bigger.
 */
export default function PhoneMockup({ variant = 'player', className = '' }: PhoneMockupProps) {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (variant !== 'player') return;
    const t = setInterval(() => setIdx((i) => (i + 1) % DEMO_LINES.length), 3500);
    return () => clearInterval(t);
  }, [variant]);

  return (
    <div
      className={`relative h-[450px] w-[220px] shrink-0 rounded-[2.4rem] border-[6px] border-slate-800 bg-slate-950 shadow-2xl shadow-sky-500/20 ring-1 ring-white/10 ${className}`}
      aria-hidden="true"
    >
      {/* camera pill */}
      <div className="absolute left-1/2 top-2 z-20 h-3 w-3 -translate-x-1/2 rounded-full bg-black ring-1 ring-white/10" />

      <div className="flex h-full w-full flex-col overflow-hidden rounded-[1.9rem] bg-[#0F1C2E]">
        {/* App bar */}
        <div className="flex items-center gap-2 px-3 pb-2 pt-7">
          <img src={appLogoImg} alt="" className="h-6 w-6 rounded-md object-cover" referrerPolicy="no-referrer" />
          <span className="text-[11px] font-bold text-white">Live Caption Player</span>
          <span className="ml-auto rounded-full bg-emerald-500/20 px-1.5 py-0.5 font-mono text-[8px] font-bold text-emerald-300">
            OFFLINE
          </span>
        </div>

        {variant === 'player' ? (
          <>
            {/* Video area */}
            <div className="relative mx-2 flex-1 overflow-hidden rounded-xl bg-gradient-to-br from-indigo-900 via-slate-900 to-sky-900">
              <div className="absolute -left-6 top-6 h-24 w-24 rounded-full bg-sky-500/30 blur-2xl" />
              <div className="absolute -right-8 bottom-16 h-28 w-28 rounded-full bg-indigo-500/30 blur-2xl" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/20 backdrop-blur">
                  <Play className="ml-0.5 h-5 w-5 text-white" fill="currentColor" />
                </div>
              </div>

              {/* Live caption */}
              <div className="absolute inset-x-2 bottom-3 min-h-[44px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="rounded-lg bg-black/75 px-2.5 py-1.5 text-center text-[11px] font-semibold leading-snug text-white"
                  >
                    {DEMO_LINES[idx]}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Controls */}
            <div className="space-y-1.5 px-3 pb-4 pt-3">
              <div className="h-1 w-full rounded-full bg-white/15">
                <motion.div
                  className="h-full rounded-full bg-sky-400"
                  animate={{ width: ['8%', '92%'] }}
                  transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
                />
              </div>
              <div className="flex items-center justify-between font-mono text-[8px] text-slate-400">
                <span>Free trial · 30 min</span>
                <span className="flex items-center gap-1">
                  <Subtitles className="h-2.5 w-2.5 text-sky-400" /> Captions on
                </span>
              </div>
            </div>
          </>
        ) : (
          <div className="flex flex-1 flex-col gap-2.5 px-3 pb-4 pt-2">
            <p className="text-[12px] font-bold text-white">Export captions</p>

            <div className="flex items-center justify-between rounded-lg bg-white/5 px-2.5 py-2">
              <span className="text-[10px] text-slate-200">Best accuracy</span>
              <span className="flex h-3.5 w-7 items-center justify-end rounded-full bg-sky-500 px-0.5">
                <span className="h-2.5 w-2.5 rounded-full bg-white" />
              </span>
            </div>

            <div className="rounded-lg bg-white/5 px-2.5 py-2">
              <div className="flex items-center justify-between text-[10px] text-slate-200">
                <span>Transcribing…</span>
                <span className="font-mono text-sky-300">100%</span>
              </div>
              <div className="mt-1.5 h-1 rounded-full bg-white/15">
                <div className="h-full w-full rounded-full bg-emerald-400" />
              </div>
              <p className="mt-1.5 flex items-center gap-1 text-[9px] text-emerald-300">
                <Check className="h-3 w-3" /> Captions ready
              </p>
            </div>

            <div className="mt-1 space-y-2">
              <div className="flex items-center gap-2 rounded-lg border border-sky-400/40 bg-sky-500/10 px-2.5 py-2 text-[10px] font-semibold text-sky-200">
                <FileText className="h-3.5 w-3.5" /> Save subtitles (.srt)
              </div>
              <div className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-sky-500 to-indigo-500 px-2.5 py-2 text-[10px] font-semibold text-white">
                <Film className="h-3.5 w-3.5" /> Save video with captions
              </div>
            </div>

            <p className="mt-auto flex items-center gap-1 text-[8px] text-slate-500">
              <Lock className="h-2.5 w-2.5" /> Processed on this phone. Nothing is uploaded.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
