
import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Artwork } from '../types';

gsap.registerPlugin(ScrollTrigger);

interface Props {
  artwork: Artwork;
  index: number;
}

const ArtworkPlate: React.FC<Props> = ({ artwork, index }) => {
  const plateRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (plateRef.current) {
      gsap.from(plateRef.current, {
        scrollTrigger: {
          trigger: plateRef.current,
          start: "top bottom-=100px",
          toggleActions: "play none none reverse"
        },
        y: 100,
        opacity: 0,
        duration: 1.5,
        delay: (index % 3) * 0.1,
        ease: "expo.out"
      });
    }
  }, [index]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!plateRef.current || !imgRef.current) return;
    const rect = plateRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    gsap.to(imgRef.current, {
      x: x * 30,
      y: y * 30,
      rotationX: -y * 10,
      rotationY: x * 10,
      duration: 1,
      ease: "power2.out"
    });
  };

  const handleMouseLeave = () => {
    if (!imgRef.current) return;
    gsap.to(imgRef.current, {
      x: 0, y: 0, rotationX: 0, rotationY: 0, 
      duration: 1.5, 
      ease: "elastic.out(1, 0.3)"
    });
  };

  return (
    <div 
      ref={plateRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`plate group relative bg-[#121212] overflow-hidden border border-[#2a2a2a] transition-colors duration-500 hover:border-[#d1d1d1] ${artwork.layoutClass}`}
    >
      <img 
        ref={imgRef}
        src={artwork.imageUrl} 
        alt={artwork.title} 
        className="plate-img w-full h-full object-cover grayscale contrast-125 brightness-75 transition-all duration-700 group-hover:scale-105 group-hover:brightness-100 group-hover:grayscale-0 opacity-70 group-hover:opacity-100"
      />
      <div className="plate-meta absolute bottom-4 left-4 z-10 pointer-events-none">
        <div className="mono text-[10px] text-[#2a2a2a] group-hover:text-[#d1d1d1] transition-colors">
          {artwork.title} // {artwork.medium}
        </div>
        <div className="mono text-[9px] text-[#2a2a2a] group-hover:text-[#d1d1d1] transition-colors mt-1">
          {artwork.dimensions} • {artwork.date}
        </div>
      </div>
      
      {/* Decorative Blob */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#2a2a2a] opacity-20 blur-[80px] rounded-full pointer-events-none" />
    </div>
  );
};

export default ArtworkPlate;
