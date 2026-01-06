
import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="px-5 md:px-10 py-20 min-h-[80vh] flex flex-col md:flex-row">
      <div className="md:w-1/2 mb-20 md:mb-0">
        <h2 className="text-6xl md:text-9xl font-black uppercase leading-[0.8] [filter:url(#tectonic-distortion)]">
          Reach<br/>Out
        </h2>
        <div className="mt-10 mono text-xs space-y-4">
          <div>
            <div className="text-[#2a2a2a] mb-1">Inquiries</div>
            <div className="text-[#d1d1d1]">studio@rubyliu.art</div>
          </div>
          <div>
            <div className="text-[#2a2a2a] mb-1">Press</div>
            <div className="text-[#d1d1d1]">media@rubyliu.art</div>
          </div>
          <div className="pt-10">
            <div className="text-[#2a2a2a] mb-2 uppercase tracking-widest text-[9px]">Loc: 31.2304° N, 121.4737° E</div>
          </div>
        </div>
      </div>
      
      <div className="md:w-1/2 border border-[#2a2a2a] p-10 bg-[#121212]">
        {sent ? (
          <div className="h-full flex flex-col justify-center items-center text-center">
            <div className="text-4xl font-black uppercase mb-4 tracking-tighter">Transmission Successful</div>
            <div className="mono text-[10px]">Waiting for response...</div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-10">
            <div className="space-y-2">
              <label className="mono text-[9px] text-[#2a2a2a]">Identification</label>
              <input 
                type="text" required
                placeholder="YOUR_NAME / AGENCY"
                className="w-full bg-transparent border-b border-[#2a2a2a] py-4 mono text-xs focus:outline-none focus:border-[#d1d1d1] transition-colors"
              />
            </div>
            <div className="space-y-2">
              <label className="mono text-[9px] text-[#2a2a2a]">Channel</label>
              <input 
                type="email" required
                placeholder="EMAIL_ADDRESS"
                className="w-full bg-transparent border-b border-[#2a2a2a] py-4 mono text-xs focus:outline-none focus:border-[#d1d1d1] transition-colors"
              />
            </div>
            <div className="space-y-2">
              <label className="mono text-[9px] text-[#2a2a2a]">Payload</label>
              <textarea 
                rows={4} required
                placeholder="MESSAGE_CONTENT"
                className="w-full bg-transparent border border-[#2a2a2a] p-4 mono text-xs focus:outline-none focus:border-[#d1d1d1] transition-colors resize-none"
              />
            </div>
            <button 
              type="submit"
              className="w-full border border-[#d1d1d1] py-5 uppercase font-black tracking-widest hover:bg-[#d1d1d1] hover:text-[#080808] transition-all"
            >
              Initiate Transmission
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Contact;
