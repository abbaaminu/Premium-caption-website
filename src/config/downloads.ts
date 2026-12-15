/**
 * Single source of truth for every download link on the site.
 * To ship a new release: change RELEASE_TAG (and file names/sizes below) — nothing else.
 */
export const RELEASE_TAG = 'v1.0.1';

const BASE = `https://github.com/abbaaminu/caption-player-releases/releases/download/${RELEASE_TAG}`;

export type PlatformId = 'android' | 'win' | 'mac' | 'linux';

export interface DownloadInfo {
  url: string;
  /** Button / card label */
  label: string;
  /** File extension shown on buttons */
  ext: string;
  /** File size shown to visitors (from the GitHub release page) */
  size: string;
  /** One-line requirement note */
  meta: string;
}

export const DOWNLOADS: Record<PlatformId, DownloadInfo> = {
  android: {
    url: `${BASE}/live-caption-player-1.0.0.apk`,
    label: 'Android',
    ext: '.apk',
    size: '237 MB',
    meta: 'Android 8.0+ · 64-bit (arm64) · 237 MB · Installs directly, no Play Store needed',
  },
  win: {
    url: `${BASE}/LiveCaptionPlayer-Setup-v1.0.0.exe`,
    label: 'Windows',
    ext: '.exe',
    size: '113 MB',
    meta: 'Windows 10/11 (x64) · 113 MB installer',
  },
  mac: {
    url: `${BASE}/LiveCaptionPlayer-macOS.dmg`,
    label: 'macOS',
    ext: '.dmg',
    size: '153 MB',
    meta: 'macOS · 153 MB disk image',
  },
  linux: {
    url: `${BASE}/LiveCaptionPlayer-Linux.AppImage`,
    label: 'Linux',
    ext: '.AppImage',
    size: '128 MB',
    meta: 'Linux x64 · 128 MB AppImage (chmod +x, then run)',
  },
};

export const MS_STORE_WEB_URL = 'https://apps.microsoft.com/detail/9MWH9VJ9QR2R';

export const RELEASES_PAGE_URL = `https://github.com/abbaaminu/caption-player-releases/releases/tag/${RELEASE_TAG}`;

/** Pick the most likely platform for the current visitor (phones get Android). */
export function detectPlatform(): PlatformId {
  if (typeof navigator === 'undefined') return 'win';
  const ua = navigator.userAgent || '';
  if (/android/i.test(ua)) return 'android';
  if (/iphone|ipad|ipod/i.test(ua)) return 'win';
  if (/mac/i.test(ua)) return 'mac';
  if (/linux|x11/i.test(ua)) return 'linux';
  return 'win';
}
