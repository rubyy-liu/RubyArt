
import React, { useState } from 'react';
import { GoogleGenAI, Type } from "@google/genai";
import { Artwork } from '../types';
import { Plus, Loader2, Sparkles } from 'lucide-react';

interface Props {
  onAdd: (artwork: Artwork) => void;
}

const Admin: React.FC<Props> = ({ onAdd }) => {
  const [loading, setLoading] = useState(false);
  const [aiGenerating, setAiGenerating] = useState(false);
  const [form, setForm] = useState({
    title: '',
    dimensions: '',
    date: new Date().getFullYear().toString(),
    medium: '',
    imageUrl: '',
    description: ''
  });

  const generateDescription = async () => {
    if (!form.title || !form.medium) {
      alert("Please provide at least a title and medium for AI inspiration.");
      return;
    }

    setAiGenerating(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Write a single, moody, brutalist sentence describing an artwork titled "${form.title}" made of ${form.medium}. Focus on textures like obsidian, charcoal, and viscidity. Keep it under 20 words.`,
      });
      setForm(prev => ({ ...prev, description: response.text || '' }));
    } catch (error) {
      console.error("AI Generation failed:", error);
    } finally {
      setAiGenerating(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    const newArt: Artwork = {
      ...form,
      id: Math.random().toString(36).substr(2, 9),
      layoutClass: Math.random() > 0.5 ? 'md:col-span-6 h-[60vh]' : 'md:col-span-4 h-[50vh]'
    };

    setTimeout(() => {
      onAdd(newArt);
      setLoading(false);
      setForm({ title: '', dimensions: '', date: '2024', medium: '', imageUrl: '', description: '' });
      alert("Artwork formulated successfully.");
    }, 800);
  };

  return (
    <div className="px-5 md:px-10 py-20 min-h-[80vh]">
      <div className="max-w-4xl mx-auto border border-[#2a2a2a] p-10 bg-[#121212]">
        <div className="flex items-center gap-4 mb-10">
          <Plus className="w-8 h-8" />
          <h2 className="text-4xl font-black uppercase">Formulate Work</h2>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="mono text-[9px] text-[#2a2a2a]">Title</label>
              <input 
                value={form.title}
                onChange={e => setForm({...form, title: e.target.value})}
                required
                className="w-full bg-transparent border-b border-[#2a2a2a] py-2 mono text-xs focus:outline-none focus:border-[#d1d1d1]"
              />
            </div>
            <div className="space-y-2">
              <label className="mono text-[9px] text-[#2a2a2a]">Medium</label>
              <input 
                value={form.medium}
                onChange={e => setForm({...form, medium: e.target.value})}
                required
                className="w-full bg-transparent border-b border-[#2a2a2a] py-2 mono text-xs focus:outline-none focus:border-[#d1d1d1]"
              />
            </div>
            <div className="space-y-2">
              <label className="mono text-[9px] text-[#2a2a2a]">Dimensions</label>
              <input 
                value={form.dimensions}
                onChange={e => setForm({...form, dimensions: e.target.value})}
                placeholder="e.g. 100 x 100 cm"
                className="w-full bg-transparent border-b border-[#2a2a2a] py-2 mono text-xs focus:outline-none focus:border-[#d1d1d1]"
              />
            </div>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <label className="mono text-[9px] text-[#2a2a2a]">Date</label>
              <input 
                value={form.date}
                onChange={e => setForm({...form, date: e.target.value})}
                className="w-full bg-transparent border-b border-[#2a2a2a] py-2 mono text-xs focus:outline-none focus:border-[#d1d1d1]"
              />
            </div>
            <div className="space-y-2">
              <label className="mono text-[9px] text-[#2a2a2a]">Image URL</label>
              <input 
                value={form.imageUrl}
                onChange={e => setForm({...form, imageUrl: e.target.value})}
                placeholder="https://images.unsplash.com/..."
                className="w-full bg-transparent border-b border-[#2a2a2a] py-2 mono text-xs focus:outline-none focus:border-[#d1d1d1]"
              />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="mono text-[9px] text-[#2a2a2a]">Description</label>
                <button 
                  type="button" 
                  onClick={generateDescription}
                  disabled={aiGenerating}
                  className="mono text-[8px] text-[#d1d1d1] hover:text-white flex items-center gap-1 bg-[#2a2a2a] px-2 py-1 transition-colors"
                >
                  {aiGenerating ? <Loader2 className="w-2 h-2 animate-spin" /> : <Sparkles className="w-2 h-2" />}
                  AI Generate
                </button>
              </div>
              <textarea 
                value={form.description}
                onChange={e => setForm({...form, description: e.target.value})}
                className="w-full bg-transparent border border-[#2a2a2a] p-3 mono text-[10px] h-20 resize-none focus:outline-none focus:border-[#d1d1d1]"
              />
            </div>
          </div>

          <div className="md:col-span-2 pt-6">
            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-[#d1d1d1] text-[#080808] py-5 uppercase font-black tracking-widest hover:bg-white flex items-center justify-center gap-2 transition-all disabled:opacity-50"
            >
              {loading && <Loader2 className="w-5 h-5 animate-spin" />}
              Inject Into Archive
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Admin;
