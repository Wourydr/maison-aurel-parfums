import React, { useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform, MotionValue } from 'framer-motion';

interface AnimatedHeroVisualProps {
  scrollY: MotionValue<string>;
}

// Deterministic floating champagne-gold bokeh dust motes positioned mainly across the sunbeam & bottle stage
const GOLDEN_MOTES = [
  { id: 1, left: '54%', bottom: '12%', size: 3, blur: 0, duration: 9, delay: 0, driftX: 18 },
  { id: 2, left: '61%', bottom: '8%', size: 5, blur: 1, duration: 12, delay: 1.2, driftX: -22 },
  { id: 3, left: '68%', bottom: '18%', size: 2.5, blur: 0, duration: 8.5, delay: 0.5, driftX: 25 },
  { id: 4, left: '74%', bottom: '10%', size: 6, blur: 2, duration: 14, delay: 2.1, driftX: -16 },
  { id: 5, left: '80%', bottom: '22%', size: 3.5, blur: 0.5, duration: 10, delay: 0.8, driftX: 20 },
  { id: 6, left: '85%', bottom: '14%', size: 4.5, blur: 1, duration: 11.5, delay: 3.0, driftX: -24 },
  { id: 7, left: '90%', bottom: '28%', size: 3, blur: 0, duration: 9.2, delay: 1.7, driftX: 14 },
  { id: 8, left: '64%', bottom: '32%', size: 2, blur: 0, duration: 7.8, delay: 2.6, driftX: 28 },
  { id: 9, left: '72%', bottom: '26%', size: 4, blur: 1, duration: 10.8, delay: 4.0, driftX: -18 },
  { id: 10, left: '77%', bottom: '38%', size: 5.5, blur: 1.5, duration: 13.5, delay: 0.3, driftX: 22 },
  { id: 11, left: '83%', bottom: '42%', size: 2.5, blur: 0, duration: 8.2, delay: 3.4, driftX: -14 },
  { id: 12, left: '88%', bottom: '48%', size: 4, blur: 1, duration: 11, delay: 1.5, driftX: 18 },
  { id: 13, left: '58%', bottom: '24%', size: 3, blur: 0.5, duration: 9.8, delay: 4.5, driftX: 16 },
  { id: 14, left: '66%', bottom: '45%', size: 5, blur: 2, duration: 15, delay: 2.2, driftX: -20 },
  { id: 15, left: '76%', bottom: '16%', size: 2.5, blur: 0, duration: 8.8, delay: 5.1, driftX: 24 },
  { id: 16, left: '82%', bottom: '8%', size: 3.5, blur: 0.5, duration: 10.4, delay: 2.8, driftX: -19 },
  { id: 17, left: '93%', bottom: '20%', size: 4.5, blur: 1.5, duration: 12.6, delay: 0.9, driftX: -12 },
  { id: 18, left: '50%', bottom: '18%', size: 2.5, blur: 0.5, duration: 11.2, delay: 3.8, driftX: 20 },
  { id: 19, left: '70%', bottom: '5%', size: 3.5, blur: 0.5, duration: 9.5, delay: 1.9, driftX: 15 },
  { id: 20, left: '79%', bottom: '55%', size: 3, blur: 0.5, duration: 8.6, delay: 0.4, driftX: -22 },
  { id: 21, left: '86%', bottom: '60%', size: 2.5, blur: 0, duration: 7.6, delay: 2.4, driftX: -18 },
  { id: 22, left: '62%', bottom: '52%', size: 4, blur: 1.5, duration: 13, delay: 4.2, driftX: 14 },
];

export const AnimatedHeroVisual: React.FC<AnimatedHeroVisualProps> = ({ scrollY }) => {
  // Interactive smooth spring-damped mouse parallax across the hero canvas
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 45, damping: 18, mass: 0.8 });
  const smoothY = useSpring(mouseY, { stiffness: 45, damping: 18, mass: 0.8 });

  // Bottle photograph gently glides & subtly tilts in 3D response to cursor
  const photoX = useTransform(smoothX, [-0.5, 0.5], [16, -16]);
  const photoY = useTransform(smoothY, [-0.5, 0.5], [11, -11]);
  const photoRotateY = useTransform(smoothX, [-0.5, 0.5], [-2.2, 2.2]);
  const photoRotateX = useTransform(smoothY, [-0.5, 0.5], [1.6, -1.6]);

  // Opposite parallax depth for volumetric sunbeams & golden motes
  const lightX = useTransform(smoothX, [-0.5, 0.5], [-22, 22]);
  const lightY = useTransform(smoothY, [-0.5, 0.5], [-14, 14]);
  const motesX = useTransform(smoothX, [-0.5, 0.5], [-30, 30]);
  const motesY = useTransform(smoothY, [-0.5, 0.5], [-18, 18]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      mouseX.set(nx);
      mouseY.set(ny);
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      style={{ y: scrollY }}
      className="absolute inset-0 z-0 pointer-events-none overflow-hidden [perspective:1200px]"
    >
      {/* ================================================================ */}
      {/* LAYER 1: CINEMATIC KEN BURNS + 3D INTERACTIVE MOUSE PARALLAX     */}
      {/* ================================================================ */}
      <motion.div
        style={{
          x: photoX,
          y: photoY,
          rotateX: photoRotateX,
          rotateY: photoRotateY,
        }}
        className="absolute -inset-6 will-change-transform"
      >
        <motion.img
          src="/images/hero-master.jpg"
          alt="Maison Aurel — Extrait de Parfum Haute Parfumerie"
          initial={{ scale: 1.12, opacity: 0.85 }}
          animate={{
            scale: [1.04, 1.11, 1.07, 1.12, 1.04],
            x: ['0%', '-1.4%', '0.5%', '-0.9%', '0%'],
            y: ['0%', '-1.0%', '0.6%', '-0.6%', '0%'],
            opacity: 1,
          }}
          transition={{
            opacity: { duration: 1.4, ease: 'easeOut' },
            scale: { duration: 20, repeat: Infinity, ease: 'easeInOut' },
            x: { duration: 20, repeat: Infinity, ease: 'easeInOut' },
            y: { duration: 20, repeat: Infinity, ease: 'easeInOut' },
          }}
          className="w-full h-full object-cover object-[72%_center] sm:object-right will-change-transform"
        />
      </motion.div>

      {/* ================================================================ */}
      {/* LAYER 2: ANIMATED VOLUMETRIC GOLDEN SUNBEAMS (TOP-RIGHT BEAM)    */}
      {/* ================================================================ */}
      <motion.div
        style={{ x: lightX, y: lightY }}
        className="absolute inset-0 mix-blend-screen will-change-transform"
      >
        {/* Main diagonal golden sunbeam aligned with the photograph's natural sunbeam */}
        <motion.div
          animate={{
            opacity: [0.22, 0.52, 0.28, 0.46, 0.22],
            x: ['-2%', '2.5%', '-1%', '1.8%', '-2%'],
            scaleY: [1, 1.06, 0.98, 1.04, 1],
          }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-[28%] right-[2%] sm:right-[6%] w-[260px] sm:w-[380px] h-[140%] origin-top rotate-[36deg]"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(230,192,120,0.08) 25%, rgba(255,222,155,0.34) 50%, rgba(210,162,88,0.1) 75%, transparent 100%)',
            filter: 'blur(26px)',
          }}
        />

        {/* Secondary fine refracted ray sweeping gently across the crystal flacon */}
        <motion.div
          animate={{
            opacity: [0.05, 0.36, 0.08],
            x: ['-18%', '14%', '-18%'],
          }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
          className="absolute -top-[22%] right-[14%] sm:right-[18%] w-[110px] sm:w-[150px] h-[135%] origin-top rotate-[36deg]"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(255,236,184,0.38) 50%, transparent 100%)',
            filter: 'blur(18px)',
          }}
        />
      </motion.div>

      {/* ================================================================ */}
      {/* LAYER 3: LIQUID AMBER CRYSTAL SHIMMER & BASALT CAUSTIC PULSE     */}
      {/* ================================================================ */}
      {/* Breathing golden-amber core glow directly behind/through the crystal bottle */}
      <motion.div
        animate={{
          opacity: [0.22, 0.55, 0.26, 0.48, 0.22],
          scale: [0.94, 1.08, 0.98, 1.05, 0.94],
        }}
        transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute right-[8%] sm:right-[13%] top-[24%] w-[280px] sm:w-[360px] h-[340px] sm:h-[420px] rounded-full mix-blend-screen"
        style={{
          background:
            'radial-gradient(circle, rgba(255,198,92,0.36) 0%, rgba(200,140,48,0.15) 45%, transparent 72%)',
          filter: 'blur(36px)',
        }}
      />

      {/* Shimmering liquid amber caustic reflection across the dark basalt stone plinth */}
      <motion.div
        animate={{
          opacity: [0.18, 0.52, 0.22],
          scaleX: [0.92, 1.12, 0.92],
          x: ['-10px', '14px', '-10px'],
        }}
        transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute right-[12%] sm:right-[18%] bottom-[10%] sm:bottom-[14%] w-[260px] sm:w-[420px] h-[72px] rounded-full mix-blend-screen"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(255,204,102,0.44) 0%, rgba(212,148,52,0.16) 52%, transparent 76%)',
          filter: 'blur(22px)',
        }}
      />

      {/* Specular crystal facet glint periodically sweeping over the glass */}
      <motion.div
        animate={{
          x: ['-120%', '220%'],
          opacity: [0, 0.55, 0],
        }}
        transition={{
          duration: 3.4,
          repeat: Infinity,
          repeatDelay: 4.2,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="absolute right-[10%] sm:right-[15%] top-[26%] w-[180px] h-[280px] rotate-[24deg] mix-blend-screen"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgba(255,245,214,0.34) 50%, transparent 100%)',
          filter: 'blur(14px)',
        }}
      />

      {/* ================================================================ */}
      {/* LAYER 4: LIVING RISING OUD INCENSE VAPOR WISPS                   */}
      {/* ================================================================ */}
      <div className="absolute right-0 top-0 bottom-0 w-[68%] sm:w-[56%] mix-blend-screen overflow-hidden">
        {[
          { left: '22%', width: 170, duration: 13, delay: 0, curve: -26 },
          { left: '48%', width: 210, duration: 16, delay: 3.5, curve: 32 },
          { left: '72%', width: 160, duration: 14, delay: 6.5, curve: -20 },
        ].map((wisp, i) => (
          <motion.svg
            key={i}
            viewBox="0 0 180 420"
            fill="none"
            initial={{ y: '18%', opacity: 0, scale: 0.9 }}
            animate={{
              y: ['24%', '-26%'],
              x: [0, wisp.curve, -wisp.curve * 0.5, 0],
              opacity: [0, 0.34, 0.24, 0],
              scale: [0.9, 1.08, 1.18],
            }}
            transition={{
              duration: wisp.duration,
              repeat: Infinity,
              delay: wisp.delay,
              ease: 'easeInOut',
            }}
            style={{
              left: wisp.left,
              width: `${wisp.width}px`,
              filter: 'blur(18px)',
            }}
            className="absolute bottom-[-8%] h-[78%] will-change-transform"
          >
            <path
              d="M90 410 C 40 320, 145 245, 85 160 C 35 90, 125 40, 95 0"
              stroke={`url(#oudVaporGrad-${i})`}
              strokeWidth="28"
              strokeLinecap="round"
            />
            <defs>
              <linearGradient
                id={`oudVaporGrad-${i}`}
                x1="90"
                y1="410"
                x2="90"
                y2="0"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#C8A26A" stopOpacity="0" />
                <stop offset="35%" stopColor="#E6C282" stopOpacity="0.65" />
                <stop offset="72%" stopColor="#F5DEB3" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#FFF2D6" stopOpacity="0" />
              </linearGradient>
            </defs>
          </motion.svg>
        ))}
      </div>

      {/* ================================================================ */}
      {/* LAYER 5: FLOATING CHAMPAGNE-GOLD DUST MOTES IN THE SUNBEAM       */}
      {/* ================================================================ */}
      <motion.div
        style={{ x: motesX, y: motesY }}
        className="absolute inset-0 will-change-transform"
      >
        {GOLDEN_MOTES.map((mote) => (
          <motion.span
            key={mote.id}
            initial={{ opacity: 0, y: 0, x: 0 }}
            animate={{
              y: [0, -180, -340],
              x: [0, mote.driftX, mote.driftX * 0.4],
              opacity: [0, 0.85, 0.65, 0],
              scale: [0.7, 1.2, 0.85],
            }}
            transition={{
              duration: mote.duration,
              repeat: Infinity,
              delay: mote.delay,
              ease: 'easeInOut',
            }}
            style={{
              left: mote.left,
              bottom: mote.bottom,
              width: `${mote.size}px`,
              height: `${mote.size}px`,
              filter: mote.blur ? `blur(${mote.blur}px)` : undefined,
              boxShadow: '0 0 10px rgba(245, 212, 138, 0.85)',
            }}
            className="absolute rounded-full bg-[#FCE6B4] will-change-transform"
          />
        ))}
      </motion.div>

      {/* ================================================================ */}
      {/* EDITORIAL CONTRAST MASKS (PRESERVING RAZOR-SHARP LEFT TEXT)      */}
      {/* ================================================================ */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0A0908] via-[#0A0908]/80 sm:via-[#0A0908]/64 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0908] via-transparent to-[#0A0908]/45" />
    </motion.div>
  );
};
