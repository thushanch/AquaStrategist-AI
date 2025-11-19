import React from 'react';
import { ResearchIdea } from '../types';
import { MapPin, ScanEye, Lightbulb, Zap, ScrollText, CheckCircle2 } from 'lucide-react';

interface IdeaCardProps {
  idea: ResearchIdea;
}

export const IdeaCard: React.FC<IdeaCardProps> = ({ idea }) => {
  return (
    <div className="glass-card rounded-xl p-6 flex flex-col h-full animate-[fadeIn_0.6s_ease-out]">
      {/* Header */}
      <div className="mb-4 border-b border-slate-700/50 pb-4">
        <div className="flex justify-between items-start gap-4 mb-2">
          <span className="inline-block px-2 py-1 rounded-md bg-teal-900/50 text-teal-200 text-[10px] font-bold uppercase tracking-wider border border-teal-800/50">
            {idea.domain}
          </span>
        </div>
        <h3 className="text-xl font-semibold text-white leading-snug font-sans">
          {idea.title}
        </h3>
      </div>

      {/* Content Grid */}
      <div className="flex-grow space-y-5">
        {/* Problem */}
        <div className="flex gap-3">
          <div className="mt-1 flex-shrink-0">
            <Zap className="w-5 h-5 text-amber-400" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-1">The Challenge</h4>
            <p className="text-sm text-slate-300 leading-relaxed">{idea.problemStatement}</p>
          </div>
        </div>

        {/* Gap & Novelty */}
        <div className="flex gap-3 bg-slate-800/30 p-3 rounded-lg border border-slate-700/30">
          <div className="mt-1 flex-shrink-0">
            <Lightbulb className="w-5 h-5 text-water-400" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-water-400 uppercase tracking-wide mb-1">Scientific Novelty</h4>
            <p className="text-sm text-slate-200 leading-relaxed">{idea.scientificGap}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Study Area */}
          <div className="flex gap-3">
             <div className="mt-0.5 flex-shrink-0">
              <MapPin className="w-4 h-4 text-slate-500" />
            </div>
            <div>
               <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">Study Area</h4>
               <p className="text-sm text-slate-300 font-medium">{idea.studyArea}</p>
            </div>
          </div>
          
          {/* Tech */}
          <div className="flex gap-3">
             <div className="mt-0.5 flex-shrink-0">
              <ScanEye className="w-4 h-4 text-slate-500" />
            </div>
            <div>
               <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">Key Tech/Data</h4>
               <p className="text-sm text-slate-300 font-medium">{idea.technology}</p>
            </div>
          </div>
        </div>

        {/* Feasibility */}
        <div className="flex gap-3 pt-4 border-t border-slate-700/30">
           <div className="mt-0.5 flex-shrink-0">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          </div>
           <div>
             <h4 className="text-[10px] font-bold text-emerald-500/80 uppercase tracking-wide mb-1">Regional Feasibility</h4>
             <p className="text-xs text-slate-400 italic leading-relaxed">
               {idea.feasibility}
             </p>
           </div>
        </div>
      </div>
    </div>
  );
};