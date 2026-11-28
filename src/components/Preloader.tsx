import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const Preloader: React.FC = () => {
  const [visible, setVisible] = useState(() => {
    try {
      return !sessionStorage.getItem('aurel_intro_seen');
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(() => {
      setVisible(false);
      try {
        sessionStorage.setItem('aurel_intro_seen', '1');
      } catch {}
    }, 1150);
    return () => clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#080706] select-none"
        >
          {/* Ambient golden core glow */}
          <div className="absolute w-[340px] h-[340px] rounded-full bg-[#C8A26A]/10 blur-[110px] pointer-events-none" />

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center text-center px-6"
          >
            <div className="w-16 h-16 rounded-full border border-[#C8A26A]/45 flex items-center justify-center mb-5 relative">
              <span className="font-italiana text-2xl tracking-[0.18em] text-[#E6C994]">
                MA
              </span>
              <motion.span
                initial={{ rotate: 0 }}
                animate={{ rotate: 360 }}
                transition={{ duration: 4, ease: 'linear', repeat: Infinity }}
                className="absolute -inset-1.5 rounded-full border border-dashed border-[#C8A26A]/25"
              />
            </div>

            <h2 className="font-display text-3xl sm:text-4xl tracking-[0.34em] text-[#F4EFE6] font-light uppercase">
              MAISON AUREL
            </h2>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="w-44 h-[1px] bg-gradient-to-r from-transparent via-[#C8A26A] to-transparent my-4 origin-center"
            />

            <p className="text-[10.5px] tracking-[0.38em] uppercase text-[#C8A26A]/85">
              Haute Parfumerie · Paris · Dakar · Abidjan
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
