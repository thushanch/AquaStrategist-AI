import React, { useState } from 'react';
import { Header } from './components/Header';
import { DomainSelector } from './components/DomainSelector';
import { IdeaCard } from './components/IdeaCard';
import { generateIdeas } from './services/geminiService';
import { ResearchDomain, ResearchIdea } from './types';
import { Sparkles, Loader2, AlertTriangle } from 'lucide-react';

const App: React.FC = () => {
  const [selectedDomains, setSelectedDomains] = useState<ResearchDomain[]>([]);
  const [ideas, setIdeas] = useState<ResearchIdea[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (selectedDomains.length === 0) return;
    
    setIsLoading(true);
    setError(null);
    // Clear previous ideas to focus user on new generation or keep them? 
    // Let's scroll to new ones. For now, clear to avoid clutter.
    setIdeas([]);

    try {
      const newIdeas = await generateIdeas(selectedDomains);
      setIdeas(newIdeas);
    } catch (err) {
      setError("Failed to generate research ideas. Please verify your API Key and try again.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen pb-20 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-water-900/20 rounded-full blur-[128px]"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-teal-900/10 rounded-full blur-[128px]"></div>
      </div>

      <Header />

      <main className="max-w-7xl mx-auto px-6 space-y-10">
        {/* Controls Section */}
        <section className="glass-panel rounded-2xl p-6 md:p-8 shadow-xl shadow-black/20">
          <div className="flex flex-col gap-8">
            <DomainSelector 
              selected={selectedDomains} 
              onChange={setSelectedDomains} 
              disabled={isLoading}
            />
            
            <div className="flex justify-end items-center gap-4 border-t border-slate-700/50 pt-6">
              {selectedDomains.length === 0 && (
                <span className="text-sm text-slate-500 animate-pulse">
                  Select at least one domain to start
                </span>
              )}
              <button
                onClick={handleGenerate}
                disabled={isLoading || selectedDomains.length === 0}
                className={`
                  flex items-center gap-2 px-8 py-3 rounded-full font-bold text-sm tracking-wide transition-all duration-300
                  ${isLoading || selectedDomains.length === 0 
                    ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
                    : 'bg-gradient-to-r from-water-600 to-water-500 text-white hover:shadow-[0_0_20px_rgba(14,165,233,0.4)] hover:scale-105 active:scale-95'}
                `}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Synthesizing...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    <span>Generate Proposal Strategies</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </section>

        {/* Error State */}
        {error && (
          <div className="p-4 bg-red-900/20 border border-red-800/50 rounded-lg flex items-center gap-3 text-red-200">
            <AlertTriangle className="w-5 h-5" />
            <p>{error}</p>
          </div>
        )}

        {/* Loading State Placeholder */}
        {isLoading && ideas.length === 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
             {[1, 2, 3].map((i) => (
               <div key={i} className="h-96 bg-slate-800/30 rounded-xl border border-slate-700/30"></div>
             ))}
          </div>
        )}

        {/* Results Grid */}
        {ideas.length > 0 && (
          <section className="space-y-6">
            <div className="flex items-center gap-4 mb-6">
              <h2 className="text-2xl font-bold text-white">Generated Strategies</h2>
              <div className="h-px flex-grow bg-gradient-to-r from-slate-700 to-transparent"></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {ideas.map((idea) => (
                <IdeaCard key={idea.id} idea={idea} />
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
};

export default App;