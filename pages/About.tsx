
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="px-5 md:px-10 py-20 min-h-[80vh] flex flex-col md:flex-row gap-10">
      <div className="md:w-1/3">
        <h2 className="text-6xl md:text-8xl font-black uppercase leading-[0.8] mb-10 [filter:url(#tectonic-distortion)]">
          The<br/>Vision
        </h2>
        <div className="mono text-xs space-y-4 text-[#d1d1d1]">
          <p>Ruby Liu (b. 1994, Shanghai) is a multi-disciplinary artist working at the intersection of tectonic materiality and digital viscidity.</p>
          <p>Her practice explores the weight of the digital and the fluidity of the physical, often utilizing hydraulic pressure and procedural generation to formulate new visual languages.</p>
        </div>
      </div>
      <div className="md:w-2/3 border-l border-[#2a2a2a] pl-10">
        <div className="mono text-xs text-[#2a2a2a] mb-8">Selected Exhibitions</div>
        <div className="space-y-6">
          <div className="border-b border-[#2a2a2a] pb-4">
            <div className="flex justify-between items-baseline mb-2">
              <span className="text-xl font-bold uppercase">Carbon Lattice Mono</span>
              <span className="mono text-[10px]">2024</span>
            </div>
            <div className="mono text-[10px] text-[#d1d1d1]">MoMA PS1, New York</div>
          </div>
          <div className="border-b border-[#2a2a2a] pb-4">
            <div className="flex justify-between items-baseline mb-2">
              <span className="text-xl font-bold uppercase">Hydraulic Pressures</span>
              <span className="mono text-[10px]">2023</span>
            </div>
            <div className="mono text-[10px] text-[#d1d1d1]">UCCA Center for Contemporary Art, Beijing</div>
          </div>
          <div className="border-b border-[#2a2a2a] pb-4">
            <div className="flex justify-between items-baseline mb-2">
              <span className="text-xl font-bold uppercase">The Viscous Turn</span>
              <span className="mono text-[10px]">2022</span>
            </div>
            <div className="mono text-[10px] text-[#d1d1d1]">Tate Modern, London</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
