import React from 'react';
import { NounsGlasses } from './NounsGlasses';
import { ArrowLeft } from 'lucide-react';
import { AppState } from '../types';

interface Props {
  currentState: AppState;
  onGoHome: () => void;
  onBack: () => void;
}

export const Header: React.FC<Props> = ({ currentState, onGoHome, onBack }) => {
  if (currentState === AppState.LANDING) return null;

  return (
    <header className="bg-nounYellow border-b-4 border-black p-4 sticky top-0 z-50 shadow-hard-sm">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        
        <div className="flex items-center gap-4">
          {/* Back Button logic */}
          {(currentState === AppState.FORM || currentState === AppState.RESULT) && (
            <button 
              onClick={onBack}
              className="p-2 bg-white border-2 border-black shadow-hard-sm hover:translate-y-1 hover:shadow-none transition-all"
              title="Volver"
            >
              <ArrowLeft size={24} />
            </button>
          )}

          {/* Logo / Home Link */}
          <button onClick={onGoHome} className="flex items-center gap-2 group">
            <div className="w-12 h-8 relative">
                <NounsGlasses className="w-full h-full" color="#E63433" />
            </div>
            <span className="font-black text-xl md:text-2xl uppercase pixel-font tracking-tighter group-hover:text-nounRed transition-colors">
              BeeNouns
            </span>
          </button>
        </div>

        <div>
           {/* Placeholder circle removed as requested */}
        </div>
      </div>
    </header>
  );
};