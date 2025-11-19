import React from 'react';
import { DOMAIN_CONFIG } from '../constants';
import { ResearchDomain } from '../types';
import { Check } from 'lucide-react';

interface DomainSelectorProps {
  selected: ResearchDomain[];
  onChange: (domains: ResearchDomain[]) => void;
  disabled: boolean;
}

export const DomainSelector: React.FC<DomainSelectorProps> = ({ selected, onChange, disabled }) => {
  const toggleDomain = (domain: ResearchDomain) => {
    if (selected.includes(domain)) {
      onChange(selected.filter((d) => d !== domain));
    } else {
      // Limit to 3 to keep prompt focused, or allow more but warn user
      if (selected.length >= 5) {
        // Optional: Replace the oldest or just block. Let's just allow up to 5.
        return; 
      }
      onChange([...selected, domain]);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-end">
        <label className="text-sm font-semibold text-slate-300 uppercase tracking-wider">
          Select Areas of Interest (Max 5)
        </label>
        <span className="text-xs text-slate-500 font-mono">{selected.length}/5 Selected</span>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
        {DOMAIN_CONFIG.map((item) => {
          const isSelected = selected.includes(item.id);
          const Icon = item.icon;
          
          return (
            <button
              key={item.id}
              onClick={() => toggleDomain(item.id)}
              disabled={disabled || (!isSelected && selected.length >= 5)}
              className={`
                relative flex items-center gap-3 p-3 rounded-lg border transition-all duration-200 text-left
                ${isSelected 
                  ? 'bg-water-900/40 border-water-500 text-water-100 shadow-[0_0_15px_rgba(14,165,233,0.15)]' 
                  : 'bg-slate-800/40 border-slate-700/50 text-slate-400 hover:border-slate-600 hover:bg-slate-800/60'}
                ${(disabled || (!isSelected && selected.length >= 5)) ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
              `}
            >
              <Icon className={`w-5 h-5 ${isSelected ? 'text-water-400' : 'text-slate-500'}`} />
              <span className="text-sm font-medium leading-tight">{item.label}</span>
              {isSelected && (
                <div className="absolute top-2 right-2">
                  <Check className="w-3 h-3 text-water-400" />
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};