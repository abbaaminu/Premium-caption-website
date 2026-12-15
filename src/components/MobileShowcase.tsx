import React from 'react';
import { Smartphone, WifiOff, Sparkles, FileText, Film, Download, ShieldCheck, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { RoutePath } from '../types';
import { DOWNLOADS } from '../config/downloads';
import PhoneMockup from './PhoneMockup';

interface MobileShowcaseProps {
  navigateTo: (path: RoutePath) => void;
}

const MOBILE_FEATURES = [
  {
    icon: <WifiOff className="h-5 w-5 text-sky-400" />,
    title: 'Works with no internet',
    text: 'Open any video or audio file and captions appear as it plays. The speech engine (Sherpa-ONNX) and its model are inside the app.',
  },
  {
    icon: <Sparkles className="h-5 w-5 text-indigo-400" />,
    title: 'Improve accuracy',
    text: 'Turn on the accuracy pass and a second Whisper model re-reads every finished sentence and corrects it, all on your phone.',
  },
  {
    icon: <FileText className="h-5 w-5 text-sky-400" />,
    title: 'Export subtitles (.srt)',
    text: 'Transcribe a whole file and save a standard .srt subtitle file you can use in any video player or editor.',
  },
  {
    icon: <Film className="h-5 w-5 text-indigo-400" />,
    title: 'Save video with captions',
    text: 'Burn the captions into a new MP4, centred and sized to fit, ready to share like a captioned social video.',
  },
];

const INSTALL_STEPS = [
  { n: '1', title: 'Download the APK', text: 'Tap the button on this page from your Android phone. The file is 237 MB, so use Wi-Fi.' },
  { n: '2', title: 'Allow the install', text: 'Open the file. If Android asks, allow your browser to "Install unknown apps", then tap Install.' },
  { n: '3', title: 'Pick a file and play', text: 'Open Live Caption Player, choose a video or audio file, and the captions start straight away.' },
];

export default function MobileShowcase({ navigateTo }: MobileShowcaseProps) {
  const apk = DOWNLOADS.android;

  return (
    <section
      className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-[#0B1730] to-slate-950 py-20 text-white"
      id="mobile-section"
    >
      <div className="absolute left-1/2 top-0 -z-0 h-[480px] w-[900px] -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,rgba(56,189,248,0.18),transparent_60%)]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
          {/* Copy */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/20 px-3 py-1 text-xs font-semibold text-sky-300">
              <Smartphone className="h-3.5 w-3.5" />
              New · Android app
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Offline captions, now in your <span className="text-gradient">pocket</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Live Caption Player for Android gives you the same private, offline captioning on your phone. Play a lecture, a
              podcast or a family video and read every word as it is spoken, without sending a single second of audio anywhere.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {MOBILE_FEATURES.map((f, i) => (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.35, delay: i * 0.08 }}
                  className="rounded-xl border border-white/10 bg-white/5 p-4"
                >
                  <div className="flex items-center gap-2">
                    {f.icon}
                    <h3 className="text-sm font-bold">{f.title}</h3>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">{f.text}</p>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={apk.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl accent-gradient px-6 py-3.5 font-semibold text-white shadow-lg shadow-sky-500/25 transition-all hover:opacity-95"
                id="mobile-download-apk"
              >
                <Download className="h-5 w-5" />
                <span>Download for Android ({apk.size})</span>
              </a>
              <button
                onClick={() => navigateTo('pricing')}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 font-semibold text-slate-200 transition-all hover:bg-white/10"
              >
                <span>Free 30-min trial · See pricing</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] text-slate-400">
              <span>Android 8.0 or newer</span>
              <span className="text-slate-600">•</span>
              <span>64-bit (arm64) phones</span>
              <span className="text-slate-600">•</span>
              <span className="flex items-center gap-1">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" /> Signed release
              </span>
            </div>
          </div>

          {/* Phones */}
          <div className="flex justify-center lg:col-span-6">
            <div className="relative flex items-start gap-5 sm:gap-8">
              <div className="absolute inset-0 -z-0 mx-auto h-full w-2/3 rounded-full bg-sky-500/10 blur-3xl" />
              <PhoneMockup variant="player" className="relative z-10 scale-[0.88] sm:scale-100" />
              <PhoneMockup variant="export" className="relative z-10 mt-12 hidden scale-[0.88] sm:block sm:scale-100" />
            </div>
          </div>
        </div>

        {/* Install steps */}
        <div className="mt-20" id="android-install">
          <h3 className="text-center font-display text-xl font-bold">Install in three steps</h3>
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {INSTALL_STEPS.map((s) => (
              <div key={s.n} className="relative rounded-2xl border border-white/10 bg-white/5 p-6">
                <span className="flex h-8 w-8 items-center justify-center rounded-full accent-gradient font-mono text-sm font-bold text-white">
                  {s.n}
                </span>
                <h4 className="mt-4 text-sm font-bold">{s.title}</h4>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">{s.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-xs text-slate-500">
            The app is not on Google Play yet, so Android may show an "unknown source" prompt. The APK comes straight from our official
            GitHub release.
          </p>
        </div>
      </div>
    </section>
  );
}
