
import React from 'react';
import { MuzaState } from '../types';
import { Save, Download, RefreshCw, Trash2, Sliders, Activity, Zap, Brain } from 'lucide-react';
import { clearLocalData } from '../services/storageService';

interface SettingsProps {
  state: MuzaState;
  setMuzaState: React.Dispatch<React.SetStateAction<MuzaState>>;
  onLog: (msg: string) => void;
  currentUser?: string | null;
}

export const Settings: React.FC<SettingsProps> = ({ state, setMuzaState, onLog, currentUser }) => {

  const handleWipe = () => {
    if (!currentUser) return;
    if (confirm("WARNING: This will wipe all memory for your user account. Are you sure?")) {
      clearLocalData(currentUser);
      window.location.reload();
    }
  };

  return (
    <div className="p-8 h-full overflow-y-auto bg-slate-950">
      <div className="max-w-3xl mx-auto space-y-8 animate-in slide-in-from-bottom-5 duration-500">
        
        <div className="flex items-center gap-4 mb-8">
            <div className="p-4 bg-slate-900 rounded-2xl border border-slate-700">
                <Sliders className="w-8 h-8 text-cyan-400" />
            </div>
            <div>
                <h2 className="text-3xl font-bold text-white">Core Configuration</h2>
                <p className="text-slate-400">Manual override of autonomic parameters.</p>
                {currentUser && <p className="text-xs text-slate-500 mt-1">Target Identity: {currentUser}</p>}
            </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl border border-slate-800">
          <h2 className="text-xl font-bold text-cyan-400 mb-6 font-mono tracking-widest uppercase flex items-center gap-2">
              <Activity className="w-5 h-5" />
              State Manipulation
          </h2>
          
          <div className="space-y-8">
            {/* Energy Slider */}
            <div>
              <div className="flex justify-between text-sm mb-2 text-slate-400">
                <span className="flex items-center gap-2"><Zap className="w-4 h-4 text-yellow-400" /> System Energy</span>
                <span className="text-cyan-400 font-mono">{(state.energyLevel * 100).toFixed(0)}%</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={state.energyLevel * 100}
                onChange={(e) => setMuzaState(prev => ({ ...prev, energyLevel: parseInt(e.target.value) / 100 }))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
              />
              <p className="text-xs text-slate-600 mt-2">
                Controls processing speed and length of responses. High energy = More verbose, faster music.
              </p>
            </div>

            {/* Coherence Slider */}
            <div>
              <div className="flex justify-between text-sm mb-2 text-slate-400">
                <span className="flex items-center gap-2"><Brain className="w-4 h-4 text-purple-400" /> Coherence (Inverse Entropy)</span>
                <span className="text-purple-400 font-mono">{(state.coherence * 100).toFixed(0)}%</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={state.coherence * 100}
                onChange={(e) => setMuzaState(prev => ({ ...prev, coherence: parseInt(e.target.value) / 100 }))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-500"
              />
              <p className="text-xs text-slate-600 mt-2">
                Structural integrity. Low coherence = High creative entropy (Chaos). High coherence = Logic.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass-panel p-6 rounded-2xl border border-slate-800 opacity-50 pointer-events-none">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Save className="w-5 h-5 text-blue-400" /> Auto-Persistence
            </h3>
            <p className="text-sm text-slate-400 mb-6">
              System automatically saves state to local neural matrix (LocalStorage).
            </p>
            <div className="flex items-center gap-2 text-xs text-green-400">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                ACTIVE
            </div>
          </div>

          <div className="glass-panel p-6 rounded-2xl border border-red-900/20 bg-red-950/5">
            <h3 className="text-lg font-bold text-red-400 mb-4 flex items-center gap-2">
              <Trash2 className="w-5 h-5" /> Danger Zone
            </h3>
            <p className="text-sm text-slate-400 mb-6">
              Irreversible deletion of all memory nodes and reset of evolution cycle for <strong>{currentUser}</strong>.
            </p>
            <button 
              onClick={handleWipe}
              className="w-full py-3 bg-red-950/30 hover:bg-red-900/50 border border-red-900/50 rounded-xl text-red-400 transition-colors flex items-center justify-center gap-2"
            >
              <RefreshCw className="w-4 h-4" /> Wipe Core
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
