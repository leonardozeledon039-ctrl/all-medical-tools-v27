import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, Calculator, ArrowRight, BookOpen, Layers, Activity } from 'lucide-react';
import { TOOLS_REGISTRY } from '../data/toolsRegistry';
import { hasSpecificInterface, isReleaseCandidate, releaseCandidateCounts } from '../data/availability';
import { SPECIALTY_CATEGORIES } from '../data/categories';
import { MedicalTool } from '../types';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<MedicalTool[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const availableTools = TOOLS_REGISTRY.filter(t => isReleaseCandidate(t.slug));

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setQuery('');
      setResults(availableTools.slice(0, 8));
      setSelectedIndex(0);
    }
  }, [isOpen]);

  useEffect(() => {
    const q = query.toLowerCase().trim();
    if (!q) {
      setResults(availableTools.slice(0, 8));
      setSelectedIndex(0);
      return;
    }

    const filtered = availableTools.filter((tool) => {
      const matchName = tool.name.toLowerCase().includes(q);
      const matchShort = tool.shortName.toLowerCase().includes(q);
      const matchAcronym = tool.acronym ? tool.acronym.toLowerCase().includes(q) : false;
      const matchSynonyms = (tool.synonyms || []).some(s => s.toLowerCase().includes(q));
      const matchKeywords = (tool.keywords || []).some(k => k.toLowerCase().includes(q));
      const matchSlug = tool.slug.toLowerCase().includes(q);
      const matchCat = tool.category.toLowerCase().includes(q);

      return matchName || matchShort || matchAcronym || matchSynonyms || matchKeywords || matchSlug || matchCat;
    });

    setResults([...filtered].sort((a,b) => Number(hasSpecificInterface(b.slug))-Number(hasSpecificInterface(a.slug))).slice(0, 10));
    setSelectedIndex(0);
  }, [query]);

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev < results.length - 1 ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev > 0 ? prev - 1 : results.length - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (results[selectedIndex]) {
        handleSelect(results[selectedIndex]);
      }
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  const handleSelect = (tool: MedicalTool) => {
    onClose();
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    if (document.documentElement) document.documentElement.scrollTop = 0;
    if (document.body) document.body.scrollTop = 0;
    navigate(tool.route);
  };

  if (!isOpen) return null;

  return (
    <div 
      id="global-search-modal-backdrop" 
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-slate-950/80 backdrop-blur-md animate-fade-in"
      onClick={onClose}
    >
      <div 
        id="global-search-modal-container"
        className="w-full max-w-2xl bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-slate-800 bg-slate-900/90 gap-3">
          <Search className="w-5 h-5 text-teal-400 shrink-0" />
          <input
            id="global-search-input"
            ref={inputRef}
            type="text"
            className="w-full bg-transparent border-none text-slate-100 placeholder-slate-400 text-base sm:text-lg focus:outline-none"
            placeholder="Buscar por nombre, acrónimo (TFG, GCS, Wells), score o fórmula..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button 
              onClick={() => setQuery('')}
              className="p-1 rounded-md text-slate-400 hover:text-slate-200 hover:bg-slate-800"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <kbd className="hidden sm:inline-block px-2 py-0.5 text-xs text-slate-400 bg-slate-800 border border-slate-700 rounded font-mono">
            ESC
          </kbd>
        </div>

        {/* Quick Specialty Chips when query is empty */}
        {!query && (
          <div className="px-4 py-2.5 bg-slate-950/40 border-b border-slate-800 flex items-center gap-1.5 overflow-x-auto text-xs">
            <span className="text-slate-500 font-medium whitespace-nowrap mr-1">Especialidades:</span>
            {SPECIALTY_CATEGORIES.slice(0, 6).map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  onClose();
                  navigate(`/categoria/${cat.slug}`);
                }}
                className="px-2.5 py-1 rounded-lg bg-slate-800/80 text-slate-300 hover:text-teal-300 hover:bg-slate-700 whitespace-nowrap transition-colors"
              >
                {cat.name}
              </button>
            ))}
          </div>
        )}

        {/* Results List */}
        <div className="overflow-y-auto p-2 divide-y divide-slate-800/40">
          {results.length > 0 ? (
            results.map((tool, index) => {
              const isSelected = index === selectedIndex;
              return (
                <div
                  key={tool.id}
                  id={`search-item-${tool.slug}`}
                  className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all ${
                    isSelected 
                      ? 'bg-teal-500/15 border border-teal-500/30 text-teal-200' 
                      : 'hover:bg-slate-800/60 text-slate-200'
                  }`}
                  onClick={() => handleSelect(tool)}
                  onMouseEnter={() => setSelectedIndex(index)}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`p-2 rounded-lg shrink-0 ${
                      isSelected ? 'bg-teal-500/20 text-teal-300' : 'bg-slate-800 text-slate-400'
                    }`}>
                      {tool.type === 'score' ? (
                        <Activity className="w-4 h-4" />
                      ) : tool.type === 'educational' ? (
                        <BookOpen className="w-4 h-4" />
                      ) : (
                        <Calculator className="w-4 h-4" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-slate-100 truncate text-sm sm:text-base">
                          {tool.name}
                        </span>
                        {tool.acronym && (
                          <span className="px-1.5 py-0.5 rounded text-[11px] font-mono font-medium bg-slate-800 text-teal-400 border border-slate-700">
                            {tool.acronym}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-400 truncate mt-0.5">
                        {tool.shortDescription}
                      </p>
                      {!hasSpecificInterface(tool.slug) && <span className="text-[10px] text-amber-300">Pendiente de implementación</span>}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 ml-3">
                    <span className="hidden sm:inline-block px-2 py-0.5 rounded text-[10px] font-medium uppercase tracking-wider bg-slate-800 text-slate-400 border border-slate-700/60">
                      {tool.category}
                    </span>
                    <ArrowRight className={`w-4 h-4 transition-transform ${isSelected ? 'translate-x-0.5 text-teal-400' : 'text-slate-500'}`} />
                  </div>
                </div>
              );
            })
          ) : (
            <div className="text-center py-10 px-4">
              <Calculator className="w-8 h-8 text-slate-600 mx-auto mb-2" />
              <p className="text-slate-300 font-medium">No se encontraron herramientas para "{query}"</p>
              <p className="text-slate-500 text-xs mt-1">Prueba buscando por nombre genérico, fórmula o acrónimo clínico.</p>
            </div>
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="px-4 py-2.5 bg-slate-950/80 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-3">
            <span><kbd className="px-1.5 py-0.5 bg-slate-800 rounded font-mono text-[10px] border border-slate-700">↑</kbd> <kbd className="px-1.5 py-0.5 bg-slate-800 rounded font-mono text-[10px] border border-slate-700">↓</kbd> Navegar</span>
            <span><kbd className="px-1.5 py-0.5 bg-slate-800 rounded font-mono text-[10px] border border-slate-700">↵</kbd> Seleccionar</span>
          </div>
          <span className="font-mono text-[11px] text-teal-400/90 font-medium">{releaseCandidateCounts.candidate} herramientas · sin validación clínica publicada</span>
        </div>
      </div>
    </div>
  );
};
