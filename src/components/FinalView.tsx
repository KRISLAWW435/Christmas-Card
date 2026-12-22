import React from 'react';
import { ArrowLeft, Check, RotateCcw, Sparkles } from 'lucide-react';
import { FINALE_GIFT_IMAGE, MISSION_STAGES } from '../data/missionData';
import { KiberonCeremonyOverlay, KiberonRewardSection } from './KiberonAward';
import {
  AcademyDivider,
  DesignerLevelCrest,
  DioramaFrame,
} from './KnittedDecorations';
import { ScreenRoute } from './ProgressTracker';

interface FinalViewProps {
  completedStages: number[];
  showAwardCeremony: boolean;
  onCloseAwardCeremony: () => void;
  onReplayAwardCeremony: () => void;
  onNavigate: (route: ScreenRoute) => void;
  onToggleStage: (stageId: number) => void;
  onResetMission: () => void;
}

export const FinalView: React.FC<FinalViewProps> = ({
  completedStages,
  showAwardCeremony,
  onCloseAwardCeremony,
  onReplayAwardCeremony,
  onNavigate,
  onToggleStage,
  onResetMission,
}) => {
  return (
    <div className="space-y-8">
      {showAwardCeremony && (
        <KiberonCeremonyOverlay onFinish={onCloseAwardCeremony} />
      )}
      {/* Main Celebration Diorama Showcase */}
      <section className="relative overflow-hidden rounded-2xl academy-surface-teal diorama-showcase-frame p-6 sm:p-10 lg:p-12">
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#dfaf48] mb-4">
                <Sparkles className="w-4 h-4 text-[#dfaf48]" />
                <span>Академия цифровой магии</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#efe5d5]">Миссия завершена</span>
              </div>

              <h1
                className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold leading-[1.1] academy-hero-title mb-4"
                style={{ textWrap: 'balance' }}
              >
                ТВОЯ МИССИЯ ВЫПОЛНЕНА!
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-[#f6efe4]/95 max-w-xl mb-6">
                Ты прошёл путь от идеи до готового цифрового дизайна. Ты создал
                собственную новогоднюю открытку, которую можно подарить близким.
              </p>

              {/* Academy Badge: DESIGNER LEVEL: UNLOCKED */}
              <div className="mb-2">
                <DesignerLevelCrest />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold academy-btn-secondary whitespace-nowrap shrink-0"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>На главную</span>
              </button>

              <button
                type="button"
                onClick={onResetMission}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-[#092628]/80 text-[#fcfbf8] border border-[#dfaf48]/40 hover:bg-[#092628] transition-colors whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Пройти заново</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 flex items-stretch">
            <DioramaFrame
              src={FINALE_GIFT_IMAGE}
              alt="Праздничный двор миниатюрной вязаной Академии цифровой магии с сияющей ёлкой, подарками, мини-ноутбуком и радостными героями"
              fallbackTitle="Миссия выполнена"
              aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full"
              className="w-full"
            />
          </div>
        </div>
      </section>

      {/* Persistent Settled Reward Composition: +10 КИБЕРОНОВ */}
      <KiberonRewardSection onReplay={onReplayAwardCeremony} />

      <AcademyDivider />

      {/* All Four Completed Stages Recap */}
      <section className="storybook-card-snow rounded-2xl p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold academy-title-dark">
              Все четыре этапа пройдены
            </h2>
            <p className="text-sm text-[#4b5d5f] mt-1">
              Ты освоил полный цикл создания цифровой открытки — к любому этапу
              можно вернуться в любой момент.
            </p>
          </div>
          <span className="font-mono-num text-sm font-semibold text-[#0e383a]">
            {completedStages.length} / {MISSION_STAGES.length}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {MISSION_STAGES.map((stage) => {
            const done = completedStages.includes(stage.id);
            const route = `stage-${stage.id}` as ScreenRoute;

            return (
              <div
                key={stage.id}
                className={`rounded-xl p-4 border transition-colors flex flex-col justify-between gap-4 ${
                  done
                    ? 'bg-[#f6efe4] border-[#c99737]/50'
                    : 'bg-white border-[#0e383a]/15'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-mono-num text-xs font-bold text-[#0e383a]">
                      {stage.code}
                    </span>
                    <button
                      type="button"
                      onClick={() => onToggleStage(stage.id)}
                      aria-label={
                        done
                          ? `Снять отметку с этапа ${stage.code}`
                          : `Отметить этап ${stage.code} выполненным`
                      }
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-md border transition-colors ${
                        done
                          ? 'bg-[#7d1d26] text-[#fcfbf8] border-[#7d1d26]'
                          : 'bg-[#fcfbf8] text-[#4b5d5f] border-[#0e383a]/20 hover:border-[#0e383a]'
                      }`}
                    >
                      {done && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                      <span>{done ? 'Выполнено' : 'Отметить'}</span>
                    </button>
                  </div>
                  <h3 className="font-display text-sm font-bold text-[#0b2e30]">
                    {stage.title}
                  </h3>
                  <p className="text-xs text-[#4b5d5f] mt-1">{stage.tool}</p>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate(route)}
                  className="text-left text-xs font-semibold text-[#0e383a] hover:text-[#7d1d26] transition-colors"
                >
                  Открыть этап →
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
