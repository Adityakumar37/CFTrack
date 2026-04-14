import { SearchForm } from '../components/SearchForm';
import { Activity } from 'lucide-react';

export const LandingPage = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-bg-base">
      <div className="w-full max-w-2xl text-center space-y-8 animate-fade-in">
        
        <div className="flex flex-col items-center justify-center gap-4 mb-2">
          <div className="h-16 w-16 bg-[#111111] border border-[#1e1e1e] flex items-center justify-center rounded-2xl shadow-2xl shadow-[#3b82f6]/10 mb-2">
            <Activity size={32} className="text-[#3b82f6]" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white">
            Codeprint
          </h1>
        </div>
        
        <p className="text-gray-400 text-lg md:text-xl font-medium tracking-wide">
          Minimal, professional Codeforces profile tracking.
        </p>

        <div className="pt-8 w-full max-w-md mx-auto">
          <SearchForm />
        </div>
        
      </div>
      
      <div className="absolute bottom-8 left-0 w-full text-center text-xs text-gray-600 font-mono uppercase tracking-widest">
        Design inspired by Vercel & Linear
      </div>
    </div>
  );
};
