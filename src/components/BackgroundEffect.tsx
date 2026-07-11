import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

interface Ripple {
  id: number;
  x: number;
  y: number;
}

export const BackgroundEffect: React.FC = () => {
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs for tracking the cursor
  const springConfig = { damping: 25, stiffness: 250, mass: 0.5 };
  const glowX = useSpring(mouseX, springConfig);
  const glowY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Center the glow orb relative to its size (width/height is 400px, so subtract 200)
      mouseX.set(e.clientX - 200);
      mouseY.set(e.clientY - 200);
    };

    const handleGlobalClick = (e: MouseEvent) => {
      const newRipple = {
        id: Date.now() + Math.random(),
        x: e.clientX,
        y: e.clientY
      };
      setRipples(prev => [...prev, newRipple].slice(-8));
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('click', handleGlobalClick);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleGlobalClick);
    };
  }, [mouseX, mouseY]);

  return (
    <div className="fixed inset-0 -z-50 w-full h-full overflow-hidden transition-colors duration-300 select-none pointer-events-none" style={{ backgroundColor: 'var(--bg-theme)' }}>
      {/* Radiant glow spots - using vw sizes to prevent overflow bleed on mobile */}
      <div 
        className="glow-orb bg-blue-600/10 dark:bg-blue-600/5 animate-pulse-glow" 
        style={{ width: '50vw', height: '50vw', maxWidth: 400, maxHeight: 400, left: '-10vw', top: '5vh', animationDuration: '8s' }}
      />
      <div 
        className="glow-orb bg-indigo-600/5 dark:bg-indigo-600/5 animate-pulse-glow" 
        style={{ width: '50vw', height: '50vw', maxWidth: 400, maxHeight: 400, right: '-5vw', top: '-5vh', animationDuration: '10s' }}
      />
      <div 
        className="glow-orb bg-sky-600/5 dark:bg-sky-600/5 animate-pulse-glow" 
        style={{ width: '40vw', height: '40vw', maxWidth: 350, maxHeight: 350, left: '30%', bottom: '5vh', animationDuration: '9s' }}
      />

      {/* Desktop Mouse Tracking Glow */}
      <motion.div
        className="hidden md:block absolute w-[400px] h-[400px] rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 blur-[80px] pointer-events-none"
        style={{
          x: glowX,
          y: glowY,
        }}
      />

      {/* Interactive Ripple and Spark particles (Aesthetic click effects) */}
      {ripples.map(ripple => (
        <React.Fragment key={ripple.id}>
          {/* Ring ripple */}
          <motion.div
            initial={{ opacity: 0.6, scale: 0 }}
            animate={{ opacity: 0, scale: 3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            onAnimationComplete={() => {
              setRipples(prev => prev.filter(r => r.id !== ripple.id));
            }}
            className="absolute rounded-full border border-blue-500/30 bg-blue-500/5 pointer-events-none"
            style={{
              left: ripple.x - 20,
              top: ripple.y - 20,
              width: 40,
              height: 40,
            }}
          />
          {/* Sparkles burst */}
          {[...Array(5)].map((_, idx) => {
            const angle = (idx * 72) + (Math.random() * 15 - 7.5);
            const distance = 35 + Math.random() * 35;
            const targetX = Math.cos((angle * Math.PI) / 180) * distance;
            const targetY = Math.sin((angle * Math.PI) / 180) * distance;
            return (
              <motion.div
                key={idx}
                initial={{ x: ripple.x, y: ripple.y, scale: 1, opacity: 0.8 }}
                animate={{ x: ripple.x + targetX, y: ripple.y + targetY, scale: 0, opacity: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="absolute w-1.5 h-1.5 rounded-full bg-gradient-to-r from-blue-400 to-indigo-500 pointer-events-none"
                style={{
                  left: -3,
                  top: -3,
                }}
              />
            );
          })}
        </React.Fragment>
      ))}

      {/* Fine-grain vignette overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0)_0%,var(--bg-theme)_80%)]" />
    </div>
  );
};
