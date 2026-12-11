import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Heart } from 'lucide-react';

export const CoupleDetails: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
      {/* Decorative ambient background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-radial from-brand-primary/15 to-transparent rounded-full blur-[100px] pointer-events-none" />



      <div className="flex flex-col items-center justify-center gap-16 sm:gap-24 relative z-10">
        


        {/* Groom Details */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="text-center w-full max-w-xl mx-auto"
        >
          <div className="mb-4 flex flex-col items-center">
            <span className="text-brand-primary uppercase tracking-[0.4em] text-xs sm:text-sm font-bold mb-4 block">The Groom</span>
            <h3 className="text-6xl sm:text-7xl lg:text-8xl font-display text-stone-800 drop-shadow-sm mb-3">Sampath</h3>
            <p className="text-stone-500/90 font-serif italic text-lg sm:text-xl max-w-lg text-center">Son of Late Mr. Ariyadasa Perera &amp; Late Mrs. Jayanthi Piyaseeli Kumarage</p>
          </div>
        </motion.div>

        {/* Bride Details */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.4 }}
          className="text-center w-full max-w-xl mx-auto"
        >
          <div className="mb-4 flex flex-col items-center">
            <span className="text-brand-primary uppercase tracking-[0.4em] text-xs sm:text-sm font-bold mb-4 block">The Bride</span>
            <h3 className="text-6xl sm:text-7xl lg:text-8xl font-display text-stone-800 drop-shadow-sm mb-3">Deshani</h3>
            <p className="text-stone-500/90 font-serif italic text-lg sm:text-xl max-w-lg text-center">Daughter of Mr. Moley Perera &amp; Mrs. Vishaka Ranasinghe</p>
          </div>
        </motion.div>

      </div>
    </div>
  );
};
