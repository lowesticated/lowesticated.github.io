import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  computeGlyphFlight,
  INTRO_TIMINGS,
  WORDMARK_LAYOUT,
  type FlightTransform,
  type IntroPhase,
} from '../utils/portfolioLogic';

interface IntroLogoStageProps {
  phase: IntroPhase;
  onPhaseChange: (next: IntroPhase) => void;
  onSkip: () => void;
}

export function IntroLogoStage({
  phase,
  onPhaseChange,
  onSkip,
}: IntroLogoStageProps) {
  const jRef = useRef<HTMLDivElement | null>(null);
  const wheelRef = useRef<HTMLDivElement | null>(null);

  const [jFlight, setJFlight] = useState<FlightTransform>({ x: 0, y: 0, scale: 1 });
  const [wheelFlight, setWheelFlight] = useState<FlightTransform>({ x: 0, y: 0, scale: 1 });

  // Drive the sequential intro phases: initial -> steering -> extracting -> settled
  useEffect(() => {
    if (phase === 'settled') return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      onPhaseChange('settled');
      return;
    }

    const t1 = window.setTimeout(() => {
      onPhaseChange('steering');
    }, INTRO_TIMINGS.steeringStartMs);

    const t2 = window.setTimeout(() => {
      onPhaseChange('extracting');
    }, INTRO_TIMINGS.extractingStartMs);

    const t3 = window.setTimeout(() => {
      onPhaseChange('settled');
    }, INTRO_TIMINGS.settledStartMs);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [onPhaseChange]);

  // Measure exact source and upper-left navbar anchor rectangles right when extraction begins
  useLayoutEffect(() => {
    if (phase !== 'extracting') return;

    const anchorJ = document.getElementById('jo-anchor-j');
    const anchorO = document.getElementById('jo-anchor-o');

    if (jRef.current && anchorJ) {
      const src = jRef.current.getBoundingClientRect();
      const dst = anchorJ.getBoundingClientRect();
      setJFlight(computeGlyphFlight(src, dst));
    }

    if (wheelRef.current && anchorO) {
      const src = wheelRef.current.getBoundingClientRect();
      const dst = anchorO.getBoundingClientRect();
      setWheelFlight(computeGlyphFlight(src, dst));
    }
  }, [phase]);

  if (phase === 'settled') {
    return null;
  }

  const isSteering = phase === 'steering';
  const isExtracting = phase === 'extracting';

  return (
    <div
      data-testid="intro-logo-stage"
      data-intro-phase={phase}
      aria-label="Juliana Olaño animated logo introduction"
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
    >
      {/* Matching canvas backdrop in both Light and Dark modes */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 bg-[#F3F5FF] dark:bg-[#0D0E1D]"
        initial={{ opacity: 1 }}
        animate={{ opacity: isExtracting ? 0 : 1 }}
        transition={{
          duration: 0.72,
          delay: isExtracting ? 0.36 : 0,
          ease: [0.22, 1, 0.36, 1],
        }}
      />

      {/* Exact wordmark proportioned directly from the uploaded image */}
      <div
        className="relative z-10 w-[82vw] max-w-[640px] select-none"
        style={{ aspectRatio: `${WORDMARK_LAYOUT.aspectRatio}` }}
      >
        {/* Letter J (extracts to upper-left JO logo) */}
        <motion.div
          ref={jRef}
          data-testid="intro-glyph-j"
          className="absolute will-change-transform"
          style={{
            left: `${WORDMARK_LAYOUT.j.leftPct}%`,
            top: `${WORDMARK_LAYOUT.j.topPct}%`,
            width: `${WORDMARK_LAYOUT.j.widthPct}%`,
            height: `${WORDMARK_LAYOUT.j.heightPct}%`,
          }}
          initial={{ x: 0, y: 0, scale: 1, opacity: 0 }}
          animate={
            isExtracting
              ? {
                  x: jFlight.x,
                  y: jFlight.y,
                  scale: jFlight.scale,
                  opacity: 1,
                }
              : { x: 0, y: 0, scale: 1, opacity: 1 }
          }
          transition={
            isExtracting
              ? { duration: 1.12, ease: [0.22, 1, 0.36, 1] }
              : { duration: 0.45, ease: [0.16, 1, 0.3, 1] }
          }
        >
          <img
            src="/assets/logo/glyph-j.png"
            alt="J"
            draggable={false}
            className="w-full h-full object-contain dark:brightness-0 dark:invert"
          />
        </motion.div>

        {/* Remaining top-row letters (stationary during steering, fade out on extract) */}
        <motion.div
          className="absolute will-change-transform"
          style={{
            left: `${WORDMARK_LAYOUT.uliana.leftPct}%`,
            top: `${WORDMARK_LAYOUT.uliana.topPct}%`,
            width: `${WORDMARK_LAYOUT.uliana.widthPct}%`,
            height: `${WORDMARK_LAYOUT.uliana.heightPct}%`,
          }}
          initial={{ opacity: 0 }}
          animate={{
            opacity: isExtracting ? 0 : 1,
            y: isExtracting ? -6 : 0,
            filter: isExtracting ? 'blur(5px)' : 'blur(0px)',
          }}
          transition={{
            duration: isExtracting ? 0.52 : 0.45,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <img
            src="/assets/logo/glyph-uliana.png"
            alt="ULIANA"
            draggable={false}
            className="w-full h-full object-contain dark:brightness-0 dark:invert"
          />
        </motion.div>

        {/* Letter L (stationary during steering, fades out on extract) */}
        <motion.div
          className="absolute will-change-transform"
          style={{
            left: `${WORDMARK_LAYOUT.l2.leftPct}%`,
            top: `${WORDMARK_LAYOUT.l2.topPct}%`,
            width: `${WORDMARK_LAYOUT.l2.widthPct}%`,
            height: `${WORDMARK_LAYOUT.l2.heightPct}%`,
          }}
          initial={{ opacity: 0 }}
          animate={{
            opacity: isExtracting ? 0 : 1,
            y: isExtracting ? 6 : 0,
            filter: isExtracting ? 'blur(5px)' : 'blur(0px)',
          }}
          transition={{
            duration: isExtracting ? 0.48 : 0.45,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <img
            src="/assets/logo/glyph-l2.png"
            alt="L"
            draggable={false}
            className="w-full h-full object-contain dark:brightness-0 dark:invert"
          />
        </motion.div>

        {/* Existing Steering Wheel O (steers side-to-side, then glides into JO logo) */}
        <motion.div
          ref={wheelRef}
          data-testid="intro-glyph-wheel"
          className="absolute will-change-transform"
          style={{
            left: `${WORDMARK_LAYOUT.wheel.leftPct}%`,
            top: `${WORDMARK_LAYOUT.wheel.topPct}%`,
            width: `${WORDMARK_LAYOUT.wheel.widthPct}%`,
            height: `${WORDMARK_LAYOUT.wheel.heightPct}%`,
          }}
          initial={{ x: 0, y: 0, scale: 1, opacity: 0 }}
          animate={
            isExtracting
              ? {
                  x: wheelFlight.x,
                  y: wheelFlight.y,
                  scale: wheelFlight.scale,
                  opacity: 1,
                }
              : { x: 0, y: 0, scale: 1, opacity: 1 }
          }
          transition={
            isExtracting
              ? { duration: 1.12, ease: [0.22, 1, 0.36, 1] }
              : { duration: 0.45, ease: [0.16, 1, 0.3, 1] }
          }
        >
          <motion.img
            src="/assets/logo/glyph-wheel-o.png"
            alt="O steering wheel"
            draggable={false}
            className="w-full h-full object-contain origin-center dark:grayscale dark:invert dark:brightness-125"
            initial={{ rotate: 0 }}
            animate={
              isSteering
                ? { rotate: [0, -34, 38, -22, 14, 0] }
                : isExtracting
                  ? { rotate: 0 }
                  : { rotate: 0 }
            }
            transition={
              isSteering
                ? {
                    duration: 1.85,
                    times: [0, 0.24, 0.52, 0.74, 0.89, 1],
                    ease: 'easeInOut',
                  }
                : { duration: 0.35, ease: 'easeOut' }
            }
          />
        </motion.div>

        {/* Remaining bottom-row letters (stationary during steering, fade out on extract) */}
        <motion.div
          className="absolute will-change-transform"
          style={{
            left: `${WORDMARK_LAYOUT.uise.leftPct}%`,
            top: `${WORDMARK_LAYOUT.uise.topPct}%`,
            width: `${WORDMARK_LAYOUT.uise.widthPct}%`,
            height: `${WORDMARK_LAYOUT.uise.heightPct}%`,
          }}
          initial={{ opacity: 0 }}
          animate={{
            opacity: isExtracting ? 0 : 1,
            y: isExtracting ? 6 : 0,
            filter: isExtracting ? 'blur(5px)' : 'blur(0px)',
          }}
          transition={{
            duration: isExtracting ? 0.52 : 0.45,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <img
            src="/assets/logo/glyph-uise.png"
            alt="UISE"
            draggable={false}
            className="w-full h-full object-contain dark:brightness-0 dark:invert"
          />
        </motion.div>
      </div>

      {/* Subtle Skip Intro button */}
      {!isExtracting && (
        <button
          type="button"
          onClick={onSkip}
          className="absolute bottom-7 right-7 z-20 min-h-[40px] px-4 py-2 text-xs font-medium text-[#4D4F75] dark:text-[#A6ABD1] hover:text-[#220DA2] dark:hover:text-[#8F9CFF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#220DA2] dark:focus-visible:ring-[#7C8BFF] rounded-md"
        >
          Skip intro
        </button>
      )}
    </div>
  );
}
