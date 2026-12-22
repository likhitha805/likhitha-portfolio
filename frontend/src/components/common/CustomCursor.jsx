import { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

const CustomCursor = () => {
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [enabled, setEnabled] = useState(false);

  const springConfig = { damping: 28, stiffness: 360, mass: 0.5 };
  const x = useSpring(-100, springConfig);
  const y = useSpring(-100, springConfig);
  const dotX = useSpring(-100, { damping: 45, stiffness: 900 });
  const dotY = useSpring(-100, { damping: 45, stiffness: 900 });

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      dotX.set(e.clientX);
      dotY.set(e.clientY);
      setVisible(true);
    };

    const over = (e) => {
      const target = e.target;
      if (target.closest('a, button, input, textarea, select, [role="button"]')) {
        setHovering(true);
      } else {
        setHovering(false);
      }
    };

    const leave = () => setVisible(false);

    window.addEventListener('mousemove', move);
    window.addEventListener('mouseover', over);
    document.addEventListener('mouseleave', leave);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseover', over);
      document.removeEventListener('mouseleave', leave);
    };
  }, [x, y, dotX, dotY]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] hidden lg:block">
      <motion.div
        style={{ x, y, translateX: '-50%', translateY: '-50%' }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: hovering ? 1.55 : 1,
          borderColor: hovering ? 'rgba(168, 85, 247, 0.85)' : 'rgba(34, 211, 238, 0.55)',
          backgroundColor: hovering ? 'rgba(168, 85, 247, 0.08)' : 'rgba(34, 211, 238, 0.03)',
        }}
        transition={{ duration: 0.16 }}
        className="h-9 w-9 rounded-full border backdrop-blur-[1px]"
      />
      <motion.div
        style={{ x: dotX, y: dotY, translateX: '-50%', translateY: '-50%' }}
        animate={{ opacity: visible ? 1 : 0, scale: hovering ? 0.55 : 1 }}
        className="h-2 w-2 rounded-full bg-electric-cyan shadow-[0_0_12px_rgba(34,211,238,0.9)]"
      />
    </div>
  );
};

export default CustomCursor;
