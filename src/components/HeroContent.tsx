import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Heart } from 'lucide-react';
import { HERO_PHOTO } from '../photos';
import { getGuestFromLocation } from '../guest';
import { BRIDE_NAME, GROOM_NAME } from '../wedding';

export const HeroContent: React.FC = () => {
  const guest = getGuestFromLocation(window.location);

  return (
    <section className="relative min-h-screen min-h-[100svh] flex items-end lg:items-center justify-center overflow-hidden bg-[#2b1a12]">
      {/* Phones & tablets: the sunset photo fills the screen, faces kept clear above the text */}
      <div className="absolute inset-0 lg:hidden">
        <img src={HERO_PHOTO} alt="Deshani and Sampath on the beach at sunset" className="w-full h-full object-cover object-top" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1f120c] via-[#1f120c]/75 via-35% to-transparent to-60%" />
      </div>

      {/* Desktop: the same sunset, softly blurred, behind the framed photo */}
      <div className="absolute inset-0 hidden lg:block" aria-hidden="true">
        <img src={HERO_PHOTO} alt="" className="w-full h-full object-cover object-top scale-110 blur-2xl" />
        <div className="absolute inset-0 bg-[#1f120c]/55" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-10 pt-[46svh] pb-20 lg:py-16 lg:grid lg:grid-cols-[auto_1fr] lg:gap-16 xl:gap-24 lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="hidden lg:block p-3 bg-white/15 border border-white/30 rounded-t-full rounded-b-3xl shadow-[0_30px_80px_rgba(0,0,0,0.45)]"
        >
          <img
            src={HERO_PHOTO}
            alt="Deshani and Sampath on the beach at sunset"
            className="block h-[min(78vh,760px)] aspect-[831/1248] object-cover rounded-t-full rounded-b-2xl"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center text-center text-white"
        >
          <div className="flex items-center gap-3 mb-4 lg:mb-8">
            <div className="h-[1px] w-12 sm:w-20 bg-gradient-to-l from-white/70 to-transparent" />
            <Heart className="w-5 h-5 text-white fill-white/40" />
            <div className="h-[1px] w-12 sm:w-20 bg-gradient-to-r from-white/70 to-transparent" />
          </div>

          <span className="uppercase tracking-[0.35em] sm:tracking-[0.5em] text-[11px] sm:text-sm font-semibold mb-4 lg:mb-8 block font-sans text-white/90">
            The Celebration of Love
          </span>

          <h1 className="font-display leading-none mb-5 lg:mb-10 text-[clamp(2.6rem,12vw,6rem)] lg:text-7xl xl:text-8xl drop-shadow-lg whitespace-nowrap lg:whitespace-normal">
            {BRIDE_NAME}{' '}
            <span className="italic font-light text-[0.8em] text-[#f3cfae] lg:block lg:my-3">&amp;</span>{' '}
            {GROOM_NAME}
          </h1>

          <p className="text-lg sm:text-2xl font-serif italic text-white/90 max-w-xl text-balance leading-relaxed mb-7 lg:mb-12">
            {guest ? (
              <>
                We cordially invite{' '}
                <span data-testid="guest" className="block not-italic font-display text-3xl sm:text-5xl leading-tight text-[#f3cfae] my-1.5 sm:my-3 break-words">{guest}</span>{' '}
                to celebrate our special day with us.
              </>
            ) : (
              'Together with our families, we joyfully invite you to join us'
            )}
          </p>

          <div className="px-7 sm:px-12 py-3.5 sm:py-5 bg-white/15 backdrop-blur-md border border-white/40 rounded-full">
            <span className="text-xl sm:text-3xl font-serif tracking-[0.1em] sm:tracking-[0.25em] font-medium flex items-center gap-3 sm:gap-4 whitespace-nowrap">
              <Sparkles className="w-4 h-4 text-[#f3cfae]" />
              04 . 03 . 2027
              <Sparkles className="w-4 h-4 text-[#f3cfae]" />
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
