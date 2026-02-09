
import React from 'react';
import { MessageSquare, Globe, Activity, BookOpen, Terminal, Languages, LogOut, Package, Sliders, Mic2, Grid, Fingerprint, Music, Palette, Zap } from 'lucide-react';
import { Language, ViewMode, NavOverrides } from '../types';
import { TRANSLATIONS } from '../constants';
import { Tooltip } from './Tooltip';

interface NavigationProps {
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  isMobile?: boolean;
  language: Language;
  setLanguage: (lang: Language) => void;
  onLogout: () => void;
  overrides?: NavOverrides; // New: Custom labels
}

export const Navigation: React.FC<NavigationProps> = ({ viewMode, setViewMode, isMobile = false, language, setLanguage, onLogout, overrides }) => {
  const t = TRANSLATIONS[language].nav;
  const tooltips = TRANSLATIONS[language].tooltips;

  // Use overrides if available, otherwise default to translation
  const getLabel = (key: keyof NavOverrides, defaultText: string) => {
      return overrides && overrides[key] ? overrides[key] : defaultText;
  };

  const navItems = [
    { mode: 'FOCUS', label: getLabel('chat', t.chat), icon: MessageSquare, tooltip: tooltips.nav_chat },
    { mode: 'SYNESTHESIA', label: getLabel('synesthesia', t.synesthesia), icon: Zap, tooltip: 'Audio-Visual Resonance Core' },
    { mode: 'DESIGN_STUDIO', label: t.design, icon: Palette, tooltip: 'Customization & Store' }, 
    { mode: 'EVOLUTION', label: getLabel('profile', t.profile), icon: Fingerprint, tooltip: 'Identity & Evolution Profile' }, 
    // Music Lab replaced/enhanced by Synesthesia, but kept for legacy/granular control
    { mode: 'MUSIC_LAB', label: getLabel('music', t.music), icon: Music, tooltip: 'AI Music Generation Agents' },
    { mode: 'SPLIT_CODE', label: getLabel('code', t.codelab), icon: Terminal, tooltip: tooltips.nav_codelab },
    { mode: 'IMMERSIVE_SPACE', label: getLabel('space', t.space), icon: Globe, tooltip: tooltips.nav_space },
    { mode: 'MATRIX', label: t.matrix, icon: Grid, tooltip: 'Text-Based Reality Perception' },
    { mode: 'NEURAL_STUDIO', label: t.neural, icon: Mic2, tooltip: 'Local Brain Fine-Tuning' },
    { mode: 'DEPLOY', label: getLabel('deploy', t.deploy), icon: Package, tooltip: tooltips.nav_deploy },
    { mode: 'SETTINGS', label: t.settings, icon: Sliders, tooltip: 'Manual State Override' }, 
    { mode: 'WIKI', label: t.wiki, icon: BookOpen, tooltip: tooltips.nav_wiki },
  ];

  const containerClasses = isMobile
    ? "fixed bottom-0 left-0 w-full bg-slate-950/90 backdrop-blur-xl border-t border-slate-800 flex justify-around p-3 z-50 overflow-x-auto no-scrollbar"
    : "hidden md:flex flex-col w-16 h-screen bg-slate-950 border-r border-slate-800 py-6 items-center z-50 transition-colors duration-500 overflow-y-auto no-scrollbar";

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ru' : 'en');
  };

  const handleModeClick = (mode: string) => {
      if (viewMode === mode) {
          setViewMode('FOCUS');
      } else {
          setViewMode(mode as ViewMode);
      }
  };

  return (
    <nav className={containerClasses} style={{ backgroundColor: 'var(--color-bg)', borderColor: 'rgba(255,255,255,0.1)' }}>
      {!isMobile && (
        <div className="mb-8 flex flex-col items-center space-y-4">
          <Activity className="w-8 h-8 animate-pulse text-cyan-400" />
        </div>
      )}
      
      <div className={`flex ${isMobile ? 'flex-row w-full justify-start gap-4 px-4' : 'flex-col space-y-4 w-full px-2 items-center'}`}>
          {navItems.map((item) => (
            <Tooltip key={item.mode} content={item.label} position={isMobile ? 'top' : 'right'}>
                <button
                onClick={() => handleModeClick(item.mode)}
                className={`flex items-center justify-center p-3 rounded-xl transition-all duration-300 group shrink-0
                    ${viewMode === item.mode 
                    ? 'bg-cyan-500/20 text-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.2)] scale-110' 
                    : 'text-slate-400 hover:text-slate-100 hover:bg-white/5'
                    }`}
                >
                <item.icon className={`w-5 h-5 ${viewMode === item.mode ? 'scale-110' : 'group-hover:scale-110 transition-transform'}`} />
                </button>
            </Tooltip>
          ))}
      </div>

      <div className="flex-1" />
      
      {!isMobile && (
        <div className="flex flex-col space-y-4 items-center mb-4 mt-4">
             <Tooltip content={language === 'en' ? 'Switch to Russian' : 'Switch to English'} position="right">
                <button 
                    onClick={toggleLanguage}
                    className="p-2 text-xs border border-slate-700 rounded-lg hover:bg-white/5 transition-colors text-slate-400 font-bold"
                >
                    {language === 'en' ? 'EN' : 'RU'}
                </button>
            </Tooltip>

             <Tooltip content={t.logout} position="right">
                <button
                    onClick={onLogout}
                    className="p-3 rounded-xl text-red-400/70 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                >
                    <LogOut className="w-5 h-5" />
                </button>
            </Tooltip>
        </div>
      )}

       {isMobile && (
        <div className="flex space-x-2 shrink-0 ml-4 items-center">
            <button onClick={toggleLanguage} className="p-2 text-slate-500"><Languages className="w-5 h-5"/></button>
            <button onClick={onLogout} className="p-2 text-red-500/70"><LogOut className="w-5 h-5"/></button>
        </div>
      )}
    </nav>
  );
};
