
import React, { useState, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Page, Artwork } from './types';
import { INITIAL_ARTWORKS } from './constants';
import CustomCursor from './components/CustomCursor';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';

gsap.registerPlugin(ScrollTrigger);

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.Home);
  // Always use INITIAL_ARTWORKS directly to ensure new files are loaded
  const artworks: Artwork[] = INITIAL_ARTWORKS;

  useLayoutEffect(() => {
    // Title Distortion on Scroll for Home Page
    if (currentPage === Page.Home) {
      const title = document.getElementById('hero-title');
      if (title) {
        gsap.to(title, {
          scrollTrigger: {
            trigger: "header",
            start: "top top",
            end: "bottom top",
            scrub: 1
          },
          y: 150,
          opacity: 0,
          scale: 0.9,
          filter: "blur(20px)"
        });
      }
    }
  }, [currentPage]);

  const renderPage = () => {
    switch(currentPage) {
      case Page.Home: return <Home artworks={artworks} />;
      case Page.About: return <About />;
      case Page.Contact: return <Contact />;
      default: return <Home artworks={artworks} />;
    }
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden">
      <CustomCursor />
      
      {/* Navigation Layer */}
      <header className={`px-5 md:px-10 py-10 flex flex-col justify-between ${currentPage === Page.Home ? 'h-screen' : 'h-auto mb-10'}`}>
        <div className="grid grid-cols-2 md:grid-cols-4 border-t border-[#2a2a2a] pt-5">
          <div className="mono text-[10px] text-[#d1d1d1]">Artist: Ruby Liu</div>
          <div className="mono text-[10px] text-[#2a2a2a] hidden md:block">Role: Visual Tactician</div>
          <div className="mono text-[10px] text-[#2a2a2a] hidden md:block">Loc: 31.2304° N, 121.4737° E</div>
          <div className="mono text-[10px] text-[#d1d1d1] text-right">Status: Formulating</div>
        </div>

        {currentPage === Page.Home ? (
          <h1 id="hero-title" className="text-[clamp(4rem,15vw,16rem)] font-black leading-[0.8] tracking-tighter uppercase [filter:url(#tectonic-distortion)] my-20 pointer-events-none">
            Ruby<br/>Liu
          </h1>
        ) : (
          <div className="py-10">
            <button 
              onClick={() => setCurrentPage(Page.Home)}
              className="text-4xl font-black uppercase hover:opacity-50 transition-opacity"
            >
              R/L
            </button>
          </div>
        )}

        <div className="grid grid-cols-3 border-t border-[#2a2a2a] pt-5">
          <button 
            onClick={() => setCurrentPage(Page.Home)}
            className={`mono text-[10px] text-left hover:text-white transition-colors ${currentPage === Page.Home ? 'text-white underline underline-offset-8' : 'text-[#2a2a2a]'}`}
          >
            01. Works
          </button>
          <button 
            onClick={() => setCurrentPage(Page.About)}
            className={`mono text-[10px] text-center hover:text-white transition-colors ${currentPage === Page.About ? 'text-white underline underline-offset-8' : 'text-[#2a2a2a]'}`}
          >
            02. About
          </button>
          <button 
            onClick={() => setCurrentPage(Page.Contact)}
            className={`mono text-[10px] text-right hover:text-white transition-colors ${currentPage === Page.Contact ? 'text-white underline underline-offset-8' : 'text-[#2a2a2a]'}`}
          >
            03. Reach
          </button>
        </div>
      </header>

      <main>
        {renderPage()}
      </main>

      <footer className="px-5 md:px-10 py-20 border-t border-[#2a2a2a] flex justify-between items-end bg-[#080808]">
        <div className="text-6xl font-black leading-none">R/L</div>
        <div className="text-right">
          <div className="mono text-[10px] text-[#d1d1d1] mb-4">Submission / Synthesis / Data</div>
          <div className="mono text-[8px] text-[#2a2a2a]">©2024 Ruby Liu Studio. All Rights Reserved.</div>
        </div>
      </footer>
    </div>
  );
};

export default App;
