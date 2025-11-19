import React from 'react';
import { BrainCircuit } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="w-full py-8 px-6 border-b border-slate-800 glass-panel mb-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-water-900/50 rounded-xl border border-water-500/30">
            <BrainCircuit className="w-8 h-8 text-water-400" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
              Aqua<span className="text-water-400">Strategist</span> AI
            </h1>
            <p className="text-slate-400 text-sm md:text-base mt-1">
              Advanced Research Proposal Generator for Water Resources Science
            </p>
          </div>
        </div>
        <div className="hidden md:block text-right">
          <div className="text-xs font-mono text-water-300 bg-water-950/50 px-3 py-1 rounded-full border border-water-800">
            Model: Gemini 3 Pro
          </div>
        </div>
      </div>
    </header>
  );
};