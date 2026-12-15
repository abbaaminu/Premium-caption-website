import React, { useState, useEffect } from 'react';
import { RoutePath } from './types';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import MobileShowcase from './components/MobileShowcase';
import Pricing from './components/Pricing';
import Legal from './components/Legal';
import Footer from './components/Footer';
import {
  Download, HelpCircle, Laptop, CheckCircle, Store, Apple, Terminal, Smartphone, WifiOff, Lock,
  Clock, FolderOpen, Cpu, Share2,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { DOWNLOADS, MS_STORE_WEB_URL, RELEASES_PAGE_URL } from './config/downloads';

// Download cards. Class names are written out in full so Tailwind can see them.
const DOWNLOAD_CARDS = [
  {
    id: 'android',
    title: 'Android',
    sub: 'APK installer · Android 8.0+',
    button: 'Android (.apk)',
    icon: <Smartphone className="h-5 w-5 text-sky-400" />,
    badge: 'New',
    card: 'border-sky-400 bg-sky-50/10 ring-1 ring-sky-400/40 dark:border-sky-400/60 dark:bg-white/5',
    btn: 'bg-sky-600 hover:bg-sky-500',
    url: DOWNLOADS.android.url,
    size: DOWNLOADS.android.size,
  },
  {
    id: 'win',
    title: 'Windows',
    sub: 'Executable installer (.exe)',
    button: 'Windows (.exe)',
    icon: <Laptop className="h-5 w-5 text-sky-500" />,
    badge: '',
    card: 'border-sky-300 bg-sky-50/10 dark:border-sky-500/30 dark:bg-white/5',
    btn: 'bg-sky-600 hover:bg-sky-500',
    url: DOWNLOADS.win.url,
    size: DOWNLOADS.win.size,
  },
  {
    id: 'mac',
    title: 'macOS',
    sub: 'Apple Silicon & Intel (.dmg)',
    button: 'macOS (.dmg)',
    icon: <Apple className="h-5 w-5 text-purple-400" />,
    badge: '',
    card: 'border-purple-300 bg-purple-50/10 dark:border-purple-500/30 dark:bg-white/5',
    btn: 'bg-purple-600 hover:bg-purple-500',
    url: DOWNLOADS.mac.url,
    size: DOWNLOADS.mac.size,
  },
  {
    id: 'linux',
    title: 'Linux',
    sub: 'Universal binary (.AppImage)',
    button: 'Linux (.AppImage)',
    icon: <Terminal className="h-5 w-5 text-orange-400" />,
    badge: '',
    card: 'border-orange-300 bg-orange-50/10 dark:border-orange-500/30 dark:bg-white/5',
    btn: 'bg-orange-600 hover:bg-orange-500',
    url: DOWNLOADS.linux.url,
    size: DOWNLOADS.linux.size,
  },
];

const TRUST_ITEMS = [
  { icon: <WifiOff className="h-4 w-4 text-sky-400" />, text: '100% offline' },
  { icon: <Lock className="h-4 w-4 text-emerald-400" />, text: 'Nothing uploaded' },
  { icon: <Smartphone className="h-4 w-4 text-sky-400" />, text: 'Android, Windows, macOS, Linux' },
  { icon: <Clock className="h-4 w-4 text-indigo-400" />, text: 'Free 30-minute trial' },
];

const HOW_IT_WORKS = [
  {
    icon: <FolderOpen className="h-6 w-6 text-sky-400" />,
    title: '1. Open a file',
    text: 'Pick any video or audio file already on your device: lectures, podcasts, movies, voice notes.',
  },
  {
    icon: <Cpu className="h-6 w-6 text-indigo-400" />,
    title: '2. Captions appear live',
    text: 'The offline speech engine writes the words as they are spoken. No account, no connection, no waiting for an upload.',
  },
  {
    icon: <Share2 className="h-6 w-6 text-sky-400" />,
    title: '3. Keep or share them',
    text: 'On Android, save a .srt subtitle file or export a new video with the captions burned in.',
  },
];

const FAQS = [
  {
    q: 'What media file formats are supported?',
    a: 'Live Caption Player supports popular video and audio files, including MP4, MKV, AVI, MOV, MP3, WAV, M4A, AAC, and FLAC. The Android app plays whatever your phone can decode.',
  },
  {
    q: 'Is there an Android app?',
    a: 'Yes. Download the APK from this page, open it on your phone and allow the install when Android asks. It needs Android 8.0 or newer on a 64-bit (arm64) phone, which covers almost every phone from the last several years.',
  },
  {
    q: 'Is the Android app on Google Play?',
    a: 'Not yet. For now it is distributed as a signed APK from our official GitHub release, so Android may show an "install unknown apps" prompt the first time.',
  },
  {
    q: 'Does the Android app caption other apps, like social media videos?',
    a: 'Not yet. It captions video and audio files that you open inside Live Caption Player, and it can export those files with captions.',
  },
  {
    q: 'What is the difference between Monthly and Lifetime access?',
    a: 'Monthly access costs $1/month and can be canceled anytime. Lifetime access is a $19 one-time payment that gives you permanent access with no recurring charges. Every app starts with a free 30-minute trial.',
  },
  {
    q: 'How are payments processed?',
    a: 'Checkouts are handled securely via Paddle (our Merchant of Record). Payment info is strictly protected under PCI-DSS standards.',
  },
  {
    q: 'How does local speech processing work?',
    a: 'All speech recognition runs locally on your device: Vosk models on desktop and Sherpa-ONNX models on Android. No audio or media files are ever uploaded to cloud servers.',
  },
];

export default function App() {
  const [currentPath, setCurrentPath] = useState<RoutePath>('home');
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('darkMode');
    if (saved !== null) return saved === 'true';
    return true;
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('darkMode', String(darkMode));
  }, [darkMode]);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#/pricing') setCurrentPath('pricing');
      else if (hash === '#/terms') setCurrentPath('terms');
      else if (hash === '#/privacy') setCurrentPath('privacy');
      else if (hash === '#/refunds') setCurrentPath('refunds');
      else setCurrentPath('home');
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (path: RoutePath) => {
    window.location.hash = `#/${path}`;
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 transition-colors duration-300 dark:bg-[#0F172A] dark:text-gray-100 flex flex-col">

      <Header
        currentPath={currentPath}
        navigateTo={navigateTo}
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
      />

      <main className="flex-grow">
        <AnimatePresence mode="wait">
          {currentPath === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Hero navigateTo={navigateTo} />

              {/* Trust strip */}
              <div className="border-y border-gray-100 bg-white dark:border-white/5 dark:bg-[#0B1120]">
                <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-4 py-4 text-xs font-medium text-gray-600 dark:text-slate-300 sm:px-6 lg:px-8">
                  {TRUST_ITEMS.map((t) => (
                    <span key={t.text} className="flex items-center gap-2">
                      {t.icon}
                      {t.text}
                    </span>
                  ))}
                </div>
              </div>

              {/* How it works */}
              <section className="bg-white py-16 dark:bg-[#0F172A]" id="how-it-works">
                <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                  <div className="mx-auto max-w-2xl text-center">
                    <h2 className="font-display text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
                      Captions in three simple steps
                    </h2>
                    <p className="mt-3 text-sm text-gray-600 dark:text-slate-300">
                      The same simple flow on your phone and on your computer.
                    </p>
                  </div>
                  <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
                    {HOW_IT_WORKS.map((s) => (
                      <div key={s.title} className="rounded-2xl border border-gray-200 bg-gray-50/60 p-6 dark:border-white/5 dark:bg-white/5">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white shadow-sm border border-gray-200/50 dark:bg-slate-900 dark:border-white/5">
                          {s.icon}
                        </div>
                        <h3 className="mt-4 text-base font-bold text-gray-900 dark:text-white">{s.title}</h3>
                        <p className="mt-2 text-xs leading-relaxed text-gray-600 dark:text-slate-400">{s.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              <Features />

              {/* Android app showcase */}
              <MobileShowcase navigateTo={navigateTo} />

              {/* Technical Specifications Section */}
              <section className="bg-gray-50 py-16 dark:bg-[#0B1120] border-t border-gray-100 dark:border-white/5" id="tech-specs">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

                    <div className="lg:col-span-5 space-y-6">
                      <div className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-700 dark:bg-white/10 dark:text-sky-300">
                        <Laptop className="h-3.5 w-3.5" />
                        <span>Desktop & Android · Offline AI</span>
                      </div>
                      <h2 className="font-display text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
                        Offline AI Speech Processing for Video & Audio
                      </h2>
                      <p className="text-sm text-gray-600 dark:text-slate-300 leading-relaxed">
                        Live Caption Player converts spoken words into live subtitles directly on your CPU, whether that is a laptop or a phone. Movies, podcasts, voice notes or lecture recordings all stay completely on your local device.
                      </p>

                      <div className="space-y-3 font-mono text-xs text-gray-500 dark:text-slate-400">
                        <div className="flex items-center gap-2.5">
                          <CheckCircle className="h-4 w-4 text-sky-500" />
                          <span>Full Video support: MP4, MKV, AVI, MOV</span>
                        </div>
                        <div className="flex items-center gap-2.5">
                          <CheckCircle className="h-4 w-4 text-sky-500" />
                          <span>Full Audio support: MP3, WAV, M4A, AAC, FLAC</span>
                        </div>
                        <div className="flex items-center gap-2.5">
                          <CheckCircle className="h-4 w-4 text-sky-500" />
                          <span>100% private offline engine with zero cloud latency</span>
                        </div>
                      </div>
                    </div>

                    <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {[
                        { tag: 'Desktop Framework', title: 'PySide6 (Qt6 Python)', text: 'Provides a fast, native desktop user interface with real-time synchronized caption overlays.' },
                        { tag: 'Android Framework', title: 'Kotlin + Jetpack Compose', text: 'A native Android app with the Media3 player, built for smooth playback and low battery use.' },
                        { tag: 'Desktop Speech', title: 'Local Vosk AI Model', text: 'Decodes high-fidelity 16kHz PCM audio feeds in real time without sending data online.' },
                        { tag: 'Android Speech', title: 'Sherpa-ONNX + Whisper', text: 'Streaming recognition for live captions, plus an optional Whisper pass that re-reads each sentence for accuracy.' },
                        { tag: 'Universal Formats', title: 'Video & Audio Media', text: 'Transcribes video files as well as podcasts, interviews, lectures, and voice memos instantly.' },
                        { tag: 'Cross-Platform', title: 'Android, Windows, macOS & Linux', text: 'APK for Android, plus native installers for Windows (.exe), macOS (.dmg), and Linux (.AppImage).' },
                      ].map((c) => (
                        <div key={c.title} className="rounded-xl border border-gray-200 bg-white p-5 dark:border-white/5 dark:bg-white/5">
                          <span className="font-mono text-[10px] uppercase font-bold tracking-wider text-sky-500">{c.tag}</span>
                          <h4 className="font-display text-base font-bold text-gray-900 dark:text-white mt-1">{c.title}</h4>
                          <p className="text-xs text-gray-500 dark:text-slate-400 mt-2">{c.text}</p>
                        </div>
                      ))}
                    </div>

                  </div>
                </div>
              </section>

              {/* Dedicated Multi-Platform Download Segment */}
              <section className="bg-white py-16 dark:bg-[#0F172A] border-t border-gray-100 dark:border-white/5" id="download-section">
                <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center">
                  <div className="mx-auto max-w-4xl">
                    <h2 className="font-display text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">
                      Download Live Caption Player
                    </h2>
                    <p className="mt-4 text-sm text-gray-600 dark:text-slate-300">
                      Choose your device. Every version starts with a free 30-minute trial.
                    </p>

                    <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 text-left">
                      {DOWNLOAD_CARDS.map((d) => (
                        <div key={d.id} className={`relative rounded-2xl border p-5 flex flex-col justify-between ${d.card}`} id={`download-card-${d.id}`}>
                          {d.badge && (
                            <span className="absolute -top-2.5 right-4 rounded-full bg-emerald-500 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-white shadow">
                              {d.badge}
                            </span>
                          )}
                          <div>
                            <div className="flex items-center gap-2 mb-2">
                              {d.icon}
                              <h3 className="font-bold text-sm text-gray-900 dark:text-white">{d.title}</h3>
                            </div>
                            <p className="text-[11px] text-gray-500 dark:text-slate-400">{d.sub}</p>
                            <p className="mt-1 font-mono text-[10px] text-gray-400 dark:text-slate-500">{d.size}</p>
                          </div>
                          <a
                            href={d.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`mt-6 inline-flex items-center justify-center gap-1.5 w-full py-2.5 px-3 rounded-xl text-xs font-bold text-white transition duration-200 shadow-sm ${d.btn}`}
                          >
                            <Download className="h-4 w-4" />
                            <span>{d.button}</span>
                          </a>
                        </div>
                      ))}

                      {/* Microsoft Store */}
                      <div className="rounded-2xl border border-emerald-300 bg-emerald-50/10 p-5 dark:border-emerald-500/30 dark:bg-white/5 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <Store className="h-5 w-5 text-emerald-400" />
                            <h3 className="font-bold text-sm text-gray-900 dark:text-white">MS Store</h3>
                          </div>
                          <p className="text-[11px] text-gray-500 dark:text-slate-400">Auto-updating Windows listing</p>
                        </div>
                        <a
                          href={MS_STORE_WEB_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-6 inline-flex items-center justify-center gap-1.5 w-full py-2.5 px-3 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 transition duration-200 shadow-sm"
                        >
                          <Store className="h-4 w-4" />
                          <span>Microsoft Store</span>
                        </a>
                      </div>
                    </div>

                    <p className="mt-6 text-xs text-gray-500 dark:text-slate-400">
                      Looking for checksums or older versions? See the{' '}
                      <a href={RELEASES_PAGE_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-sky-600 hover:underline dark:text-sky-400">
                        official release page
                      </a>
                      .
                    </p>
                  </div>
                </div>
              </section>

              {/* FAQs Section */}
              <section className="bg-gray-50 py-16 dark:bg-[#0B1120] border-t border-gray-100 dark:border-white/5" id="faqs-section">
                <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                  <div className="text-center max-w-3xl mx-auto mb-12">
                    <HelpCircle className="h-8 w-8 text-sky-500 mx-auto" />
                    <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
                      Checkout & Product FAQs
                    </h2>
                  </div>

                  <div className="space-y-6">
                    {FAQS.map((faq) => (
                      <div key={faq.q} className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-white/5 dark:bg-white/5">
                        <h4 className="text-sm font-bold text-gray-900 dark:text-white font-display">{faq.q}</h4>
                        <p className="mt-2 text-xs text-gray-600 dark:text-slate-400 leading-relaxed">{faq.a}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

            </motion.div>
          )}

          {currentPath === 'pricing' && (
            <motion.div
              key="pricing"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Pricing />
            </motion.div>
          )}

          {(currentPath === 'terms' || currentPath === 'privacy' || currentPath === 'refunds') && (
            <motion.div
              key="legal"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Legal view={currentPath} navigateTo={navigateTo} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer navigateTo={navigateTo} />
    </div>
  );
}
