import React, { useEffect, useRef, useState } from 'react';
import { useSiteContent } from '../ContentContext';
import { useLanguage } from '../LanguageContext';
import { useMotionProfile } from '../hooks/useMotionProfile';
import { Play } from './Icons';

/* Local defaults — replaced by SiteSettings.hero when the CMS is
   configured. Keeping them here means the hero never goes empty. */
const HERO_VIDEO_FALLBACK = 'hero-keyflip.mp4';
const HERO_POSTER_FALLBACK = 'hero-poster.jpg';

const PauseGlyph: React.FC = () => (
  <svg viewBox="0 0 24 24" width={13} height={13} aria-hidden="true" fill="currentColor">
    <rect x="6" y="5" width="4" height="14" rx="1" />
    <rect x="14" y="5" width="4" height="14" rx="1" />
  </svg>
);

const HeroSection: React.FC = () => {
  const { settings, t } = useSiteContent();
  const { language } = useLanguage();
  const { reduced } = useMotionProfile();
  const videoRef = useRef<HTMLVideoElement>(null);
  const userPausedRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const headline1 = t(settings.hero.headline1);
  const headline2 = t(settings.hero.headline2);
  const videoSrc = settings.hero.video?.url || HERO_VIDEO_FALLBACK;
  const posterSrc = settings.hero.poster || HERO_POSTER_FALLBACK;
  const wantAutoplay = settings.hero.video?.autoplay !== false && !reduced;

  // The sub reads as two quiet lines, split from the discipline string.
  const parts = (t(settings.hero.narrative) || '').split('·').map((s: string) => s.trim());
  const subLine1 = parts.slice(0, 3).join('  ·  ');
  const subLine2 = parts.slice(3).join('  ·  ');

  const playLabel =
    language === 'ko'
      ? isPlaying ? '배경 영상 일시정지' : '배경 영상 재생'
      : (language as string) === 'en'
        ? isPlaying ? 'Pause background video' : 'Play background video'
        : isPlaying ? '暂停背景视频' : '播放背景视频';

  /* ----------------------------------------------------------------
     Mobile autoplay.

     iOS / Android only allow a video to start on its own when the
     element is *already* muted and marked inline at the moment play()
     is attempted — relying on the JSX attributes alone is unreliable
     (React applies `muted` as a property after insertion, and some
     browsers reject the first play()). So: force the flags imperatively,
     then retry on every event that can unlock playback — including the
     first user gesture, which covers the browsers that gate autoplay
     until the page has been touched. A sticky `userPausedRef` makes an
     explicit pause win over all of these retries. When reduced motion
     is requested we never autoplay — the poster frame stands in.
     ---------------------------------------------------------------- */
  useEffect(() => {
    const v = videoRef.current;
    if (!v || !wantAutoplay) return;

    const arm = () => {
      // must be set before play() — this is what mobile browsers check
      v.muted = true;
      v.defaultMuted = true;
      v.playsInline = true;
      (v as any).webkitPlaysInline = true;
      v.setAttribute('playsinline', '');
      v.setAttribute('webkit-playsinline', '');
      v.setAttribute('muted', '');
    };

    let retry: number | undefined;
    const tryPlay = () => {
      if (document.hidden || userPausedRef.current) return;
      arm();
      const p = v.play();
      if (p && typeof (p as Promise<void>).catch === 'function') {
        (p as Promise<void>).catch(() => {
          if (retry) window.clearTimeout(retry);
          retry = window.setTimeout(() => {
            if (userPausedRef.current) return;
            arm();
            v.play().catch(() => undefined);
          }, 400);
        });
      }
    };

    const syncPlaying = () => setIsPlaying(!v.paused);
    v.addEventListener('play', syncPlaying);
    v.addEventListener('pause', syncPlaying);

    arm();
    tryPlay();
    v.addEventListener('loadedmetadata', tryPlay);
    v.addEventListener('canplay', tryPlay);
    v.addEventListener('suspend', tryPlay);

    const onVisible = () => {
      if (document.visibilityState === 'visible') tryPlay();
    };
    document.addEventListener('visibilitychange', onVisible);

    // First gesture unlocks the stricter browsers (iOS Low Power, data saver)
    const onGesture = () => tryPlay();
    window.addEventListener('touchstart', onGesture, { once: true, passive: true });
    window.addEventListener('pointerdown', onGesture, { once: true });
    window.addEventListener('click', onGesture, { once: true });

    return () => {
      if (retry) window.clearTimeout(retry);
      v.removeEventListener('play', syncPlaying);
      v.removeEventListener('pause', syncPlaying);
      v.removeEventListener('loadedmetadata', tryPlay);
      v.removeEventListener('canplay', tryPlay);
      v.removeEventListener('suspend', tryPlay);
      document.removeEventListener('visibilitychange', onVisible);
      window.removeEventListener('touchstart', onGesture);
      window.removeEventListener('pointerdown', onGesture);
      window.removeEventListener('click', onGesture);
    };
  }, [wantAutoplay, videoSrc]);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      userPausedRef.current = false;
      v.muted = true;
      v.play().catch(() => undefined);
    } else {
      userPausedRef.current = true;
      v.pause();
    }
  };

  return (
    <section className="stage" id="hero">
      <div className="plate">
        <video
          ref={videoRef}
          className="plate-video"
          autoPlay={wantAutoplay}
          muted
          defaultMuted
          loop={settings.hero.video?.loop !== false}
          playsInline
          poster={posterSrc}
          preload="auto"
          disablePictureInPicture
          aria-hidden="true"
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      </div>

      {/* Explicit playback control — video no longer plays without a way out. */}
      {!reduced && (
        <button
          type="button"
          onClick={togglePlay}
          aria-label={playLabel}
          aria-pressed={isPlaying}
          className="video-toggle chip absolute z-20 text-paper/80 hover:text-paper transition-colors cursor-pointer"
        >
          {isPlaying ? <PauseGlyph /> : <Play size={13} />}
        </button>
      )}

      <div className="hero-flow">
        <h1 className="headline rise-headline">
          <span>{headline1}</span>
          <span>{headline2}</span>
        </h1>

        <p className="sub rise-sub">
          <span>{subLine1}</span>
          {subLine2 && <span>{subLine2}</span>}
        </p>

      </div>
    </section>
  );
};

export default HeroSection;
