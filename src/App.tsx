import React, { useRef, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { MotionConfig, motion, useMotionValueEvent, useScroll, useTransform } from 'motion/react';
import { MarigoldPetals } from './components/MarigoldPetals';
import { ScrollScrubVideo, EndingVideoStill } from './components/ScrollScrubVideo';
import { ArtistNote } from './components/ArtistNote';
import { useReducedMotion } from './hooks/useReducedMotion';

const WEDDING_CLIP_SRC = `${import.meta.env.BASE_URL}assets/aistudio/Woman_embracing_man_at_wedding_f0f1abb0_62725d6f.mp4`;
const CONFESSION_LINES = [
  "I didn't want to begin with a lie.",
  'There is something you need to know.',
  'I was holding onto someone who could never truly stay.',
  "I'm telling you because I want to start honestly.",
];

export default function App() {
  const reducedMotion = useReducedMotion();

  // Scroll-driven video scrub progress: 0 (beginning of clip) -> 1 (end of clip)
  const [releaseProgress, setReleaseProgress] = useState(0);

  const openingRef = useRef<HTMLElement | null>(null);
  const dilemmaTrackRef = useRef<HTMLElement | null>(null);
  const confessionRef = useRef<HTMLElement | null>(null);
  const endingRef = useRef<HTMLElement | null>(null);

  // Opening parallax fade as visitor scrolls down into The Dilemma
  const { scrollYProgress: openingScroll } = useScroll({
    target: openingRef,
    offset: ['start start', 'end start'],
  });
  const openingContentOpacity = useTransform(openingScroll, [0, 0.75], [1, 0]);
  const openingContentY = useTransform(openingScroll, [0, 1], [0, -48]);

  // Sticky Dilemma scroll track:
  // Scrolling down moves video forward; scrolling up moves video in reverse; stopping pauses it.
  const { scrollYProgress: dilemmaScroll } = useScroll({
    target: dilemmaTrackRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(dilemmaScroll, 'change', (latest) => {
    // Map [0.05, 0.90] of the sticky track to [0, 1] so the opening and final frames linger cleanly
    const mapped = Math.max(0, Math.min(1, (latest - 0.05) / 0.85));
    setReleaseProgress(mapped);
  });

  // Smooth scale/opacity in The Ending as visitor scrolls in
  const { scrollYProgress: endingScroll } = useScroll({
    target: endingRef,
    offset: ['start end', 'center center'],
  });
  const endingScale = useTransform(endingScroll, [0, 1], [0.95, 1]);
  const endingOpacity = useTransform(endingScroll, [0, 0.75], [0.35, 1]);

  const hasReleased = releaseProgress >= 0.92;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full overflow-x-clip bg-[#FFF7F6] text-[#2D0A12]">
        <main>
          {/* =================================================================
              1. OPENING — Bright Overcast Monsoon & Crimson Title
             ================================================================= */}
          <section
            id="opening"
            ref={openingRef}
            aria-labelledby="opening-title"
            className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#F2E7EA] via-[#FCE7EB] to-[#FADCE2] px-6 py-20 text-center"
          >
            {/* Soft bright crimson-rose radial bloom */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(225,29,72,0.12),transparent_62%)]"
            />

            <motion.div
              style={
                reducedMotion
                  ? undefined
                  : { opacity: openingContentOpacity, y: openingContentY }
              }
              className="relative z-10 mx-auto max-w-3xl"
            >
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="mb-5 text-xs tracking-[0.2em] text-[#7F293B]"
              >
                Monsoon Wedding · Dir. Mira Nair · By Noah Tembo
              </motion.p>

              <motion.h1
                id="opening-title"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="mx-auto max-w-2xl text-balance font-[var(--font-serif-display)] text-5xl font-medium tracking-tight text-[#9F1239] sm:text-7xl md:text-[5.75rem] md:leading-[1.02]"
              >
                Lost in Love
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.26, ease: [0.16, 1, 0.3, 1] }}
                className="mt-5 font-[var(--font-serif-display)] text-xl italic tracking-wide text-[#4C0D19] sm:text-2xl"
              >
                A response to <em>Monsoon Wedding</em>
              </motion.p>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.42 }}
                className="mt-4 font-[var(--font-handwritten)] text-2xl text-[#B91C3C] sm:text-[1.75rem]"
              >
                between the storm outside and the choice within
              </motion.p>

              {/* Pure scroll invitation — no buttons */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.6 }}
                className="mt-14 flex flex-col items-center gap-2 text-[#881337]"
              >
                <span className="text-xs tracking-[0.2em]">Scroll to begin</span>
                <ArrowDown
                  aria-hidden="true"
                  className={`h-4 w-4 text-[#E11D48] ${
                    reducedMotion ? '' : 'animate-scroll-float'
                  }`}
                />
              </motion.div>
            </motion.div>
          </section>

          {/* =================================================================
              2. THE DILEMMA — Sticky Scroll-Scrubbed Film Scene
                 Scroll down = forward, scroll up = reverse, stop = paused.
                 Zero play/pause buttons or media-player chrome.
             ================================================================= */}
          <section
            id="dilemma"
            ref={dilemmaTrackRef}
            aria-labelledby="dilemma-heading"
            className="relative h-[280vh] w-full"
          >
            <div
              className="sticky top-0 flex h-screen w-full flex-col items-center justify-center overflow-hidden px-5 py-10 transition-colors duration-700 sm:px-8"
              style={{
                background:
                  releaseProgress > 0.65
                    ? 'linear-gradient(180deg, #FCE4E8 0%, #FFF1F0 55%, #FFF7F5 100%)'
                    : 'linear-gradient(180deg, #FADCE2 0%, #F7E1E6 55%, #FCECEF 100%)',
              }}
            >
              <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center">
                <div className="mb-4 text-center">
                  <p className="text-xs tracking-[0.2em] text-[#881337]">Part I · The Dilemma</p>
                  <h2
                    id="dilemma-heading"
                    className="mt-1 font-[var(--font-serif-display)] text-2xl font-medium tracking-wide text-[#4C0D19] sm:text-3xl"
                  >
                    {hasReleased ? 'She lets go and holds him freely' : 'Torn between two holds'}
                  </h2>
                </div>

                {/* Pure scroll-scrubbed clip — no buttons, no progress bar, no player controls */}
                <ScrollScrubVideo
                  src={WEDDING_CLIP_SRC}
                  progress={releaseProgress}
                  ariaLabel="Scene of a woman in wedding attire embracing her fiancé while letting go of another man's hand as you scroll"
                />

                {/* Evolving poetic caption */}
                <div className="mt-6 flex w-full max-w-lg flex-col items-center text-center">
                  <p className="font-[var(--font-handwritten)] text-2xl text-[#9F1239] sm:text-[1.75rem]">
                    {hasReleased
                      ? 'The past steps away. Only truth remains.'
                      : releaseProgress > 0.25
                        ? 'Letting go, moment by moment…'
                        : 'One hand holds him. The other still reaches back.'}
                  </p>

                  <p className="mt-3 text-xs tracking-widest text-[#7F293B]">
                    {hasReleased ? 'Keep scrolling into the quiet' : 'Scroll slowly to let go'}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* =================================================================
              3. THE CONFESSION — Vivid Crimson Minimal Sanctuary
                 Lines animate smoothly into view one by one on scroll.
             ================================================================= */}
          <section
            id="confession"
            ref={confessionRef}
            aria-labelledby="confession-heading"
            className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#B4182D] via-[#9F1239] to-[#881337] px-6 py-28 text-center text-[#FFFDFB]"
          >
            {/* Soft warm crimson glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(251,113,133,0.22),transparent_65%)]"
            />

            <div className="relative z-10 mx-auto max-w-2xl">
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.8 }}
                transition={{ duration: 0.6 }}
                className="mb-3 text-xs tracking-[0.2em] text-[#FECDD3]"
              >
                Part II · The Confession
              </motion.p>
              <h2 id="confession-heading" className="sr-only">
                The Confession
              </h2>

              <div className="mt-10 space-y-8 sm:space-y-10">
                {CONFESSION_LINES.map((line, index) => (
                  <motion.p
                    key={line}
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{
                      duration: 0.85,
                      delay: index * 0.16,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="font-[var(--font-serif-display)] text-2xl leading-snug tracking-wide text-[#FFFDFB] sm:text-4xl sm:leading-snug"
                  >
                    &ldquo;{line}&rdquo;
                  </motion.p>
                ))}
              </div>

              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.8 }}
                transition={{ duration: 0.8, delay: 0.55 }}
                className="mt-12 font-[var(--font-handwritten)] text-2xl text-[#FFE4E6] sm:text-[1.75rem]"
              >
                spoken quietly, without hiding
              </motion.p>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.8 }}
                transition={{ duration: 0.8, delay: 0.7 }}
                className="mt-12 flex flex-col items-center gap-2 text-[#FECDD3]"
              >
                <span className="text-xs tracking-[0.2em]">Scroll forward</span>
                <ArrowDown
                  aria-hidden="true"
                  className={`h-4 w-4 ${reducedMotion ? '' : 'animate-scroll-float'}`}
                />
              </motion.div>
            </div>
          </section>

          {/* =================================================================
              4. THE ENDING — Bright Scarlet, Marigold & Rose-Gold Light
             ================================================================= */}
          <section
            id="ending"
            ref={endingRef}
            aria-labelledby="ending-heading"
            className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_50%_38%,#FFF9EC_0%,#FFE4D6_45%,#FFD4DF_85%,#FFF6F4_100%)] px-6 py-24 text-center text-[#2D0A12]"
          >
            <div className="pointer-events-none absolute inset-0">
              <MarigoldPetals active reducedMotion={reducedMotion} />
            </div>

            <motion.div
              style={
                reducedMotion
                  ? undefined
                  : { scale: endingScale, opacity: endingOpacity }
              }
              className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center"
            >
              <p className="mb-4 text-xs tracking-[0.2em] text-[#9F1239]">
                Part III · Morning Light
              </p>
              <h2 id="ending-heading" className="sr-only">
                The Ending
              </h2>

              <EndingVideoStill
                src={WEDDING_CLIP_SRC}
                ariaLabel="Final embrace under warm golden wedding lights, both hands holding freely"
              />

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                className="mt-8 text-balance font-[var(--font-serif-display)] text-3xl font-medium tracking-tight text-[#881337] sm:text-5xl"
              >
                Honesty was the beginning.
              </motion.p>

              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.85, delay: 0.2 }}
                className="mt-4 font-[var(--font-handwritten)] text-2xl text-[#B91C3C] sm:text-[1.75rem]"
              >
                both hands holding on, in crimson and marigold light
              </motion.p>
            </motion.div>
          </section>

          {/* =================================================================
              5. ARTIST'S NOTE — Handwritten-Style Reflection Placeholder
             ================================================================= */}
          <ArtistNote />
        </main>
      </div>
    </MotionConfig>
  );
}
