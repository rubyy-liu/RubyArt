
import React, { useRef, useEffect, useState } from 'react';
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
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (plateRef.current) {
      gsap.from(plateRef.current, {
        scrollTrigger: {
          trigger: plateRef.current,
          start: "top bottom-=50px",
          toggleActions: "play none none reverse"
        },
        y: 30,
        opacity: 0,
        duration: 1,
        delay: (index % 3) * 0.05,
        ease: "power2.out"
      });
    }
  }, [index]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!plateRef.current || !imgRef.current) return;
    const rect = plateRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    gsap.to(imgRef.current, {
      x: x * 20,
      y: y * 20,
      rotationX: -y * 5,
      rotationY: x * 5,
      duration: 0.8,
      ease: "power2.out"
    });
  };

  const handleMouseLeave = () => {
    if (!imgRef.current) return;
    gsap.to(imgRef.current, {
      x: 0, y: 0, rotationX: 0, rotationY: 0, 
      duration: 1.2, 
      ease: "power3.out"
    });
  };

  return (
    <div 
      ref={plateRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`plate group relative bg-[#0a0a0a] overflow-hidden border border-[#1a1a1a] transition-colors duration-700 hover:border-[#d1d1d1] ${artwork.layoutClass}`}
    >
      {/* Loading Placeholder */}
      <div className={`absolute inset-0 bg-[#121212] transition-opacity duration-1000 ${isLoaded ? 'opacity-0' : 'opacity-100'}`}>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-4 h-4 border-t-2 border-[#2a2a2a] rounded-full animate-spin"></div>
        </div>
      </div>

      <img 
        ref={imgRef}
        src={artwork.imageUrl} 
        alt={artwork.title} 
        loading="lazy"
        decoding="async"
        onLoad={() => setIsLoaded(true)}
        className={`plate-img w-full h-full object-cover transition-all duration-1000 ease-out 
          ${isLoaded ? 'opacity-70 scale-100 grayscale brightness-75' : 'opacity-0 scale-105'} 
          group-hover:scale-105 group-hover:brightness-100 group-hover:grayscale-0 group-hover:opacity-100`}
      />
      
      <div className={`plate-meta absolute bottom-4 left-4 z-10 pointer-events-none transition-opacity duration-700 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
        <div className="mono text-[10px] text-[#2a2a2a] group-hover:text-[#d1d1d1] transition-colors">
          {artwork.title} // {artwork.medium}
        </div>
        <div className="mono text-[9px] text-[#2a2a2a] group-hover:text-[#d1d1d1] transition-colors mt-1">
          {artwork.dimensions} • {artwork.date}
        </div>
      </div>
      
      {/* Decorative Blur Mask */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
    </div>
  );
};

export default ArtworkPlate;
