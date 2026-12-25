import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useLanguage } from '../LanguageContext';
import { useResume, useSiteContent } from '../ContentContext';
import { tweenWillChange } from '../lib/motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Copy, Check, Calendar, Package, TrendingUp, Camera, Pin, ChevronLeft, ChevronRight, Pause, Play } from './Icons';

/* Metric → icon. Silver numerals, one icon each, no colour noise. */
const METRICS = [
  { icon: Calendar },
  { icon: Package },
  { icon: TrendingUp },
  { icon: Camera },
];

/* Work-photo carousel replacing the static portrait. Cross-fades a small
   set of stills, autoplays on a gentle interval, pauses on hover/focus, and
   honours prefers-reduced-motion (no timer, no cross-fade). */
const WORK_PHOTOS = [
  // Relative paths: the site is deployed under a project path
  // (wxzstudio.github.io/homepage) with Vite base './'. A leading slash
  // would resolve against the domain root and 404.
  `${import.meta.env.BASE_URL}profile-work-1.webp`,
  `${import.meta.env.BASE_URL}profile-work-2.webp`,
  `${import.meta.env.BASE_URL}profile-work-3.webp`,
];

const ProfileCarousel: React.FC<{ name: string; c: any }> = ({ name, c }) => {
  const [index, setIndex] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [interactionPaused, setInteractionPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const rootRef = useRef<HTMLDivElement>(null);
  const total = WORK_PHOTOS.length;

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const go = useCallback((dir: number) => {
    setIndex((i) => (i + dir + total) % total);
  }, [total]);

  /* Autoplay only when motion is allowed, not paused, and the card is on screen. */
  useEffect(() => {
    if (userPaused || interactionPaused || reducedMotion) return;
    const el = rootRef.current;
    if (!el) return;
    let visible = false;
    const io = new IntersectionObserver(
      ([e]) => { visible = e.isIntersecting; },
      { threshold: 0.4 }
    );
    io.observe(el);
    const id = window.setInterval(() => {
      if (visible && !document.hidden) setIndex((i) => (i + 1) % total);
    }, 4800);
    return () => { io.disconnect(); window.clearInterval(id); };
  }, [userPaused, interactionPaused, reducedMotion, total]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
  };

  return (
    <div
      ref={rootRef}
      className="profile-carousel"
      role="group"
      aria-roledescription="carousel"
      aria-label={c?.label}
      tabIndex={0}
      onKeyDown={onKeyDown}
      onMouseEnter={() => setInteractionPaused(true)}
      onMouseLeave={() => setInteractionPaused(false)}
      onFocus={(e) => {
        if (!(e.target as HTMLElement).closest('.profile-carousel-pause')) {
          setInteractionPaused(true);
        }
      }}
      onBlur={() => setInteractionPaused(false)}
    >
      <div className="profile-carousel-frame">
        {WORK_PHOTOS.map((src, i) => (
          <img
            key={src}
            src={src}
            width={1536}
            height={1024}
            alt={i === index ? `${name} — ${c?.alts?.[i] ?? ''}` : ''}
            aria-hidden={i === index ? undefined : true}
            loading={i === 0 ? 'eager' : 'lazy'}
            draggable={false}
            className={`profile-carousel-slide${i === index ? ' is-active' : ''}`}
          />
        ))}
      </div>
      <div className="profile-carousel-controls">
        <button
          type="button"
          onClick={() => go(-1)}
          className="carousel-arrow profile-carousel-arrow"
          aria-label={c?.prev}
        >
          <ChevronLeft size={16} />
        </button>
        <div className="profile-carousel-dots">
          {WORK_PHOTOS.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={c?.goTo?.replace('{cur}', String(i + 1))}
              aria-current={i === index ? 'true' : undefined}
              className={`profile-carousel-dot${i === index ? ' is-active' : ''}`}
            />
          ))}
        </div>
        <div className="flex items-center gap-1.5">
          {!reducedMotion && (
            <button
              type="button"
              onClick={() => setUserPaused((v) => !v)}
              className="carousel-arrow profile-carousel-arrow profile-carousel-pause"
              aria-pressed={userPaused}
              aria-label={userPaused ? c?.play : c?.pause}
            >
              {userPaused ? <Play size={14} /> : <Pause size={14} />}
            </button>
          )}
          <button
            type="button"
            onClick={() => go(1)}
            className="carousel-arrow profile-carousel-arrow"
            aria-label={c?.next}
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
      <span className="sr-only" aria-live="polite">
        {c?.slide?.replace('{cur}', String(index + 1)).replace('{total}', String(total))}
      </span>
    </div>
  );
};

gsap.registerPlugin(ScrollTrigger);

/* Count-up: eased 0 → target, runs once when the grid enters the viewport.
   Honours prefers-reduced-motion by snapping straight to the final value. */
const useCountUp = (target: number, run: boolean, duration = 1600) => {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!run) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setN(target);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, target, duration]);
  return n;
};

const MetricTile: React.FC<{ m: any; run: boolean; icon: any; unit: string }> = ({
  m,
  run,
  icon: Icon,
  unit,
}) => {
  const n = useCountUp(Number(m.value) || 0, run);
  const suffix = m.suffix ?? '';
  return (
    <div className="tile p-5 md:p-6 flex flex-col justify-between min-h-[9rem] md:min-h-[10rem]">
      <span className="chip w-8 h-8 text-paper-70">
        <Icon size={14} />
      </span>
      <div>
        <div className="text-4xl sm:text-5xl text-paper font-light tracking-tight leading-none tabular-nums">
          {n}
          {suffix}
        </div>
        <div className="eyebrow mt-2.5">{unit}</div>
      </div>
    </div>
  );
};

const ExperienceSection: React.FC = () => {
  const { ui, language } = useLanguage();
  const { t } = useSiteContent();
  const { profile, metrics, experiences } = useResume();
  const sectionRef = useRef<HTMLElement>(null);
  const metricsRef = useRef<HTMLDivElement>(null);
  const [metricsInView, setMetricsInView] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const el = metricsRef.current;
    if (!el) return;
    const ob = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMetricsInView(true);
          ob.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    ob.observe(el);
    return () => ob.disconnect();
  }, []);

  useEffect(() => {
    /* Gate every transform/opacity tween behind the motion preference.
       gsap.matchMedia reverts its context when the query flips to reduce,
       so reduced-motion users keep elements at their natural, visible state. */
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          '.exp-title-line',
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 1.2,
            ease: 'expo.out',
            ...tweenWillChange,
            scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' }
          }
        );

        gsap.fromTo(
          '.exp-stagger-item',
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power3.out',
            stagger: 0.08,
            scrollTrigger: { trigger: '.exp-content-trigger', start: 'top 82%' }
          }
        );
      }, sectionRef);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, [language]);

  const email = profile.email || 'ro3eandcat@gmail.com';
  const displayName = profile.name || 'ZHENG CANFENG';
  const nameLines = displayName.split(/\s+/).filter(Boolean);
  const location = t(profile.location) || 'Seoul, KR';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const careerRows = experiences.length
    ? experiences
    : [];

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative py-24 md:py-36"
    >
      <div className="max-w-1700 mx-auto px-6 md:px-12">
        {/* Section head */}
        <div className="mb-12">
          <div className="eyebrow mb-4">{ui.experience.tag}</div>
          <div className="overflow-hidden py-1">
            <h2 className="exp-title-line section-line text-[clamp(2.2rem,5.4vw,4.5rem)] leading-[1.02]">
              {ui.experience.title}
            </h2>
          </div>
        </div>

        <div className="exp-content-trigger grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
          {/* Identity */}
          <div className="lg:col-span-4 exp-stagger-item tile p-7 md:p-8">
            <ProfileCarousel name={displayName} c={ui.experience?.carousel} />
            <div className="mt-6 text-[clamp(2.2rem,3.6vw,3rem)] leading-[1.05] text-paper font-medium tracking-tight">
              {nameLines.map((line, i) => (
                <React.Fragment key={i}>
                  {i > 0 && <br />}
                  {line}
                </React.Fragment>
              ))}
            </div>
            <div className="mt-3 text-sm text-muted">{t(profile.role) || ui.nav.title}</div>

            <div className="mt-8 pt-6 border-t border-rule space-y-3">
              <button
                onClick={handleCopyEmail}
                className="w-full flex items-center gap-2.5 text-sm text-muted hover:text-paper transition-colors cursor-pointer"
              >
                <Mail size={14} />
                <span className="truncate">{email}</span>
                {copiedEmail ? (
                  <Check size={13} className="text-paper shrink-0" />
                ) : (
                  <Copy size={13} className="shrink-0" />
                )}
              </button>
              <div className="flex items-center gap-2.5 text-sm text-muted">
                <Pin size={14} />
                {location}
              </div>
            </div>
          </div>

          {/* Bio + metrics + career */}
          <div className="lg:col-span-8 space-y-4 lg:space-y-6">
            <p className="exp-stagger-item tile p-7 md:p-8 text-base sm:text-lg text-paper-70 leading-[1.75]">
              {t(profile.bio) || ui.experience.bioP1}
            </p>

            {/* Metrics — icon, silver numeral counting up on reveal */}
            <div ref={metricsRef} className="exp-stagger-item grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
              {metrics.map((m: any, idx: number) => {
                const meta = METRICS[idx % METRICS.length];
                return (
                  <MetricTile
                    key={m.id ?? idx}
                    m={m}
                    run={metricsInView}
                    icon={meta.icon}
                    unit={t(m.unit)}
                  />
                );
              })}
            </div>

            {/* Career — hairline rows */}
            <div className="exp-stagger-item border-t border-rule">
              {careerRows.map((career: any, idx: number) => (
                <div
                  key={career.id ?? idx}
                  className="grid grid-cols-[2.5rem_1fr_auto] gap-x-4 items-center py-5 border-b border-rule-soft"
                >
                  <span className="text-[11px] tracking-[0.15em] text-faint">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-lg sm:text-xl text-paper leading-tight font-medium">
                      {t(career.company)}
                    </h3>
                    <div className="text-xs text-faint mt-1">{t(career.role)}</div>
                  </div>
                  <span className="text-[11px] tracking-[0.1em] text-muted whitespace-nowrap">
                    {career.period}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
