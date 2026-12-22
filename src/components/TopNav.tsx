import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { MISSION_STAGES } from '../data/missionData';
import { ScreenRoute } from './ProgressTracker';

interface TopNavProps {
  currentRoute: ScreenRoute;
  missionFinished: boolean;
  onNavigate: (route: ScreenRoute) => void;
}

export const TopNav: React.FC<TopNavProps> = ({
  currentRoute,
  missionFinished,
  onNavigate,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (route: ScreenRoute) => {
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#092628]/95 backdrop-blur-md border-b border-[#dfaf48]/25 shadow-[0_8px_24px_-12px_rgba(4,18,19,0.7)]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#fcfbf8] hover:text-[#dfaf48] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#dfaf48]"
        >
          DESIGN LAB
        </button>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Навигация по этапам"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#efe5d5]/85"
        >
          <button
            type="button"
            onClick={() => handleNav('home')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
              currentRoute === 'home'
                ? 'border-[#dfaf48] text-[#fcfbf8]'
                : 'border-transparent hover:text-[#fcfbf8] hover:border-[#dfaf48]/40'
            }`}
          >
            Главная
          </button>
          {MISSION_STAGES.map((stage) => {
            const route = `stage-${stage.id}` as ScreenRoute;
            const isActive = currentRoute === route;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => handleNav(route)}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                  isActive
                    ? 'border-[#dfaf48] text-[#fcfbf8]'
                    : 'border-transparent hover:text-[#fcfbf8] hover:border-[#dfaf48]/40'
                }`}
              >
                {stage.shortNavLabel}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action + mobile drawer trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav(missionFinished ? 'final' : 'stage-1')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-lg text-xs font-semibold tracking-wide academy-btn-primary whitespace-nowrap shrink-0"
          >
            {missionFinished ? 'Финал миссии' : 'Начать миссию'}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#dfaf48]/35 text-[#fcfbf8] hover:bg-[#0e383a] transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive mobile drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#dfaf48]/20 bg-[#092628] px-4 py-4">
          <nav className="flex flex-col gap-2" aria-label="Мобильное меню">
            <button
              type="button"
              onClick={() => handleNav('home')}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                currentRoute === 'home'
                  ? 'bg-[#164e52] text-[#fcfbf8]'
                  : 'text-[#efe5d5] hover:bg-[#0e383a]'
              }`}
            >
              Главная
            </button>
            {MISSION_STAGES.map((stage) => {
              const route = `stage-${stage.id}` as ScreenRoute;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => handleNav(route)}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    currentRoute === route
                      ? 'bg-[#164e52] text-[#fcfbf8]'
                      : 'text-[#efe5d5] hover:bg-[#0e383a]'
                  }`}
                >
                  {stage.code} {stage.title} — {stage.tool}
                </button>
              );
            })}
            {missionFinished && (
              <button
                type="button"
                onClick={() => handleNav('final')}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                  currentRoute === 'final'
                    ? 'bg-[#7d1d26] text-[#fcfbf8]'
                    : 'text-[#dfaf48] hover:bg-[#0e383a]'
                }`}
              >
                Финал миссии
              </button>
            )}
          </nav>
        </div>
      )}
    </header>
  );
};
