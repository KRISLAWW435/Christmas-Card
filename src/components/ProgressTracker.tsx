import React from 'react';
import { Check } from 'lucide-react';
import { MissionStage } from '../data/missionData';

export type ScreenRoute = 'home' | 'stage-1' | 'stage-2' | 'stage-3' | 'stage-4' | 'final';

interface ProgressTrackerProps {
  stages: MissionStage[];
  completedStages: number[];
  currentRoute: ScreenRoute;
  onNavigate: (route: ScreenRoute) => void;
}

export const ProgressTracker: React.FC<ProgressTrackerProps> = ({
  stages,
  completedStages,
  currentRoute,
  onNavigate,
}) => {
  const completedCount = completedStages.length;

  return (
    <section
      aria-label="Прогресс миссии"
      className="w-full storybook-card-snow rounded-2xl p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#132527]">
          <span className="font-semibold">Маршрут миссии</span>
          <span aria-hidden="true" className="text-[#c99737]">
            ·
          </span>
          <span className="text-[#4b5d5f]">4 творческих этапа</span>
        </div>
        <div className="text-xs sm:text-sm font-semibold text-[#0e383a] font-mono-num">
          Выполнено: {completedCount} из {stages.length}
        </div>
      </div>

      {/* Progress rail */}
      <div className="relative">
        <div
          aria-hidden="true"
          className="hidden md:block absolute top-6 left-10 right-10 h-[3px] bg-[#efe5d5] rounded-full overflow-hidden"
        >
          <div
            className="h-full bg-gradient-to-r from-[#7d1d26] to-[#dfaf48] transition-all duration-300"
            style={{
              width: `${(completedCount / stages.length) * 100}%`,
            }}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 relative z-10">
          {stages.map((stage) => {
            const stageRoute = `stage-${stage.id}` as ScreenRoute;
            const isActive = currentRoute === stageRoute;
            const isCompleted = completedStages.includes(stage.id);

            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => onNavigate(stageRoute)}
                className={`group text-left rounded-xl p-3 transition-all duration-200 border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7d1d26] ${
                  isActive
                    ? 'academy-surface-teal text-[#fcfbf8] border-[#dfaf48]/60 shadow-md'
                    : isCompleted
                      ? 'bg-[#f6efe4] text-[#132527] border-[#c99737]/50 hover:bg-white'
                      : 'bg-white text-[#132527] border-[#0e383a]/12 hover:border-[#0e383a]/35'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span
                    className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-mono-num font-semibold border transition-colors ${
                      isCompleted
                        ? 'bg-[#7d1d26] text-[#fcfbf8] border-[#dfaf48]/70'
                        : isActive
                          ? 'bg-[#dfaf48] text-[#092628] border-[#fcfbf8]/50'
                          : 'bg-[#f6efe4] text-[#0e383a] border-[#0e383a]/20'
                    }`}
                  >
                    {isCompleted ? <Check className="w-3.5 h-3.5 stroke-[2.6]" /> : stage.code}
                  </span>

                  <span
                    className={`text-[11px] font-medium whitespace-nowrap ${
                      isActive
                        ? 'text-[#dfaf48]'
                        : isCompleted
                          ? 'text-[#7d1d26]'
                          : 'text-[#4b5d5f]'
                    }`}
                  >
                    {isCompleted ? 'Выполнено' : isActive ? 'Открыт' : 'В плане'}
                  </span>
                </div>

                <p
                  className={`text-xs font-semibold leading-snug line-clamp-1 ${
                    isActive ? 'text-[#fcfbf8]' : 'text-[#132527]'
                  }`}
                >
                  {stage.title}
                </p>
                <p
                  className={`text-[11px] mt-0.5 truncate ${
                    isActive ? 'text-[#efe5d5]' : 'text-[#4b5d5f]'
                  }`}
                >
                  {stage.tool}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
