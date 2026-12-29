import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Music, Music2, Volume2, VolumeX } from 'lucide-react';
import { FloatingPetals } from './components/FloatingPetals';

import { Countdown } from './components/Countdown';
import { PoruwaEvent } from './components/PoruwaEvent';
import { CoupleDetails } from './components/CoupleDetails';
import { StorySection } from './components/StorySection';
// Removed Timeline import
import { RSVPForm } from './components/RSVPForm';
import { Footer } from './components/Footer';

import { HeroContent } from './components/HeroContent';
import { CornerFlowers } from './components/CornerFlowers';
import { IntroVideo } from './components/IntroVideo';
import { COUNTDOWN_PHOTO } from './photos';

export default function App() {
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [showIntro, setShowIntro] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const weddingDate = new Date('2027-03-04T18:30:00');
  const startMusic = () => {
    if (audioRef.current && !isMusicPlaying) {
      audioRef.current.play().catch(err => console.log("Audio play blocked: ", err));
      setIsMusicPlaying(true);
    }
  };

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isMusicPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(err => console.log("Audio play blocked: ", err));
      }
      setIsMusicPlaying(!isMusicPlaying);
    }
  };

  return (
    <div className="relative min-h-screen font-sans selection:bg-brand-gold selection:text-white overflow-x-hidden bg-brand-ivory">
      <FloatingPetals />
      
      {/* Background Music */}
      <audio
        ref={audioRef}
        src="/Westlife_-_Beautifull_in_White_(mp3.pm) (1).mp3"
        loop
      />

      {/* Intro: "View Invitation" button -> intro video -> website */}
      <AnimatePresence>
        {showIntro && (
          <IntroVideo key="intro" onStart={startMusic} onComplete={() => setShowIntro(false)} />
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {!showIntro && (
          <motion.main
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
            className="relative z-10"
          >
            {/* Music Toggle Button */}
            <button
              onClick={toggleMusic}
              className="fixed bottom-4 right-4 sm:bottom-8 sm:right-8 z-[60] w-11 h-11 sm:w-14 sm:h-14 rounded-full flex items-center justify-center bg-stone-800 border border-white/20 text-brand-champagne hover:bg-stone-700 transition-all active:scale-90 shadow-2xl group"
            >
              <div className="absolute inset-0 rounded-full border border-brand-gold/20 scale-110 group-hover:scale-125 transition-transform" />
              {isMusicPlaying ? <Volume2 className="w-6 h-6" /> : <VolumeX className="w-6 h-6" />}
            </button>



            <HeroContent />

            {/* Section colours are sampled from the photo so its edges melt into the background */}
            <section id="countdown" className="relative overflow-hidden bg-gradient-to-b from-[#1b2d26] via-[#1a2b24] to-[#0a1612] lg:min-h-screen lg:flex lg:items-center">
              <img
                src={COUNTDOWN_PHOTO}
                alt="Deshani and Sampath looking at each other"
                className="photo-melt block w-full max-w-2xl mx-auto lg:max-w-none lg:absolute lg:left-0 lg:bottom-0 lg:w-[46%] lg:h-full lg:object-cover lg:object-top"
              />

              <div className="relative z-10 w-full lg:w-[54%] lg:ml-auto px-6 pt-4 pb-16 sm:pb-24 lg:py-24 flex flex-col items-center text-center">
                <div className="inline-flex items-center gap-4 mb-6">
                  <div className="w-12 h-[1px] bg-gradient-to-r from-transparent to-brand-primary-light/60" />
                  <span className="text-brand-primary-light uppercase tracking-[0.5em] text-[11px] font-semibold font-sans drop-shadow-sm">The Final Countdown</span>
                  <div className="w-12 h-[1px] bg-gradient-to-l from-transparent to-brand-primary-light/60" />
                </div>
                
                <h2 className="text-5xl sm:text-6xl xl:text-7xl font-display text-white tracking-tight mb-6 drop-shadow-sm">
                  Until We Say <span className="italic text-brand-primary-light font-light whitespace-nowrap">"I Do"</span>
                </h2>
                
                <p className="text-lg sm:text-xl font-serif italic text-white/80 mb-6 sm:mb-10 max-w-2xl text-balance text-center leading-relaxed">
                  Time is standing still as we eagerly await the moment our forever begins.
                </p>

                <Countdown targetDate={weddingDate} />
              </div>
            </section>

            <section id="couple" className="py-16 sm:py-32 bg-gradient-to-b from-brand-ivory to-brand-champagne relative overflow-hidden">
              <CornerFlowers position="top-right" opacity={0.6} scale={1.5} />
              <CornerFlowers position="bottom-left" opacity={0.6} scale={1.5} />
              <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] pointer-events-none" />
              <CoupleDetails />
            </section>

            <section id="reception">
              <PoruwaEvent />
            </section>




            <section id="rsvp" className="py-16 sm:py-32 bg-brand-ivory relative overflow-hidden">
              <CornerFlowers position="top-right" opacity={0.6} scale={1.6} />
              <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')] opacity-20 pointer-events-none" />
              <RSVPForm />
            </section>

            <Footer />
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}

