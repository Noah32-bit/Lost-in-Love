import React from 'react';
import { motion } from 'motion/react';

/**
 * ============================================================================
 * ARTIST'S NOTE
 * ============================================================================
 */
export function ArtistNote() {
  return (
    <section
      id="note"
      aria-labelledby="artist-note-heading"
      className="relative bg-[#FFF6F4] px-6 py-24 text-[#2D0A12] sm:px-10 md:py-32"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-2xl"
      >
        {/* Editorial section header */}
        <div className="mb-8 border-b border-[#F2C6CE] pb-4">
          <h2
            id="artist-note-heading"
            className="font-[var(--font-serif-display)] text-3xl font-medium tracking-tight text-[#881337] sm:text-4xl"
          >
            200 words caption
          </h2>
        </div>

        {/* Handwritten-style note surface (single hairline border, bright rose-ivory paper) */}
        <article
          aria-label="Handwritten artist note"
          className="relative rounded-sm border border-[#F2C6CE] bg-[#FFFCFB] px-7 py-9 shadow-[0_14px_40px_-24px_rgba(159,18,57,0.18)] sm:px-12 sm:py-12"
        >
          <div className="space-y-5 font-[var(--font-handwritten)] text-[1.4rem] leading-[1.6] text-[#350B15] sm:text-[1.58rem]">
            <p>
              <em>Monsoon Wedding</em> deeply engaged me with how women, can be lost in love or
              their break up relationships, as seen from Aditi&rsquo;s dilemma, hence the title,{' '}
              <em>Lost in love</em>. The first image, at its core, explains Aditi&rsquo;s emotional
              love dilemma. Even though she&rsquo;s ready to start a new relationship with a good
              man, Hemant, whom her parents chose for her, she was still completely lost in feelings
              for her boyfriend, Vikram, who already had a wife. Her secret relationship offered
              familiarity and illusion even though she knew it had no future. Letting go of that
              shadow hand was not merely about choosing one man over another; it was about choosing
              honesty over a life built in half-light.
            </p>
            <p>
              After deep reflection, she decided to tell her fiancé everything about her boyfriend
              because her conscience would not allow her to start a new relationship based on lies.
              When told the truth, Vikram was hurt. However, with empathy, he understood Aditi&rsquo;s
              situation, forgave her and was still willing to marry her. Aditi agreed to move on from
              her past and the two fell in love eventually and proceeded with the marriage. This
              caption reflects the happy ending of the second image.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-[#F7DCE1] pt-5 text-sm text-[#7F293B]">
            <span className="font-[var(--font-handwritten)] text-xl text-[#5E1123]">
              — By Noah Tembo
            </span>
            <span className="text-xs">Response to Monsoon Wedding (2001)</span>
          </div>
        </article>

        {/* Quiet closing footer with anchor back to the opening */}
        <footer className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[#F2C6CE] pt-8 text-sm text-[#7F293B] sm:flex-row">
          <p>
            Lost in Love · Creative response to <em>Monsoon Wedding</em> (dir. Mira Nair)
          </p>
          <a
            href="#opening"
            className="border-b border-[#B91C3C]/40 py-1 text-xs tracking-widest text-[#9F1239] transition-colors hover:border-[#9F1239] hover:text-[#4C0D19] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E11D48]"
          >
            Return to top
          </a>
        </footer>
      </motion.div>
    </section>
  );
}
