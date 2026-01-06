
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const CustomCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const slurryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      
      if (slurryRef.current) {
        slurryRef.current.style.setProperty('--x', `${clientX}px`);
        slurryRef.current.style.setProperty('--y', `${clientY}px`);
      }

      if (cursorRef.current) {
        gsap.to(cursorRef.current, {
          x: clientX - 20,
          y: clientY - 20,
          duration: 0.6,
          ease: "power3.out"
        });
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, []);

  return (
    <>
      <div 
        ref={slurryRef}
        className="fixed inset-0 pointer-events-none z-[9997]"
        style={{
          background: 'radial-gradient(circle at var(--x, 50%) var(--y, 50%), rgba(60,60,60,0.15) 0%, transparent 60%)'
        }}
      />
      <div 
        ref={cursorRef}
        className="fixed w-10 h-10 bg-[#d1d1d1] rounded-full pointer-events-none z-[10000] mix-blend-difference"
      />
    </>
  );
};

export default CustomCursor;
