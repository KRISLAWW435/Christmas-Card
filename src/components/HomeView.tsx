import React from 'react';
import { ArrowRight, Check, Sparkles } from 'lucide-react';
import { HERO_BANNER_IMAGE, MISSION_STAGES } from '../data/missionData';
import { AcademyDivider, DioramaFrame } from './KnittedDecorations';
import { ScreenRoute } from './ProgressTracker';

interface HomeViewProps {
  completedStages: number[];
  missionFinished: boolean;
  onStartMission: () => void;
  onNavigate: (route: ScreenRoute) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  completedStages,
  missionFinished,
  onStartMission,
  onNavigate,
}) => {
  const hasProgress = completedStages.length > 0;

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* Hero Section: Entrance to the Miniature Knitted Academy of Digital Magic */}
      <section className="relative overflow-hidden rounded-2xl academy-surface-teal diorama-showcase-frame p-6 sm:p-10 lg:p-12">
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left column: Academy Welcome & CTA */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6 py-1">
            <div>
              <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#dfaf48] mb-4">
                <Sparkles className="w-4 h-4 text-[#dfaf48] shrink-0" />
                <span>Академия цифровой магии</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#efe5d5]">Миссия 12–15</span>
              </div>

              <h1
                className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold leading-[1.06] academy-hero-title mb-4"
                style={{ textWrap: 'balance' }}
              >
                DESIGN LAB
              </h1>

              <p className="font-display text-lg sm:text-xl font-semibold text-[#dfaf48] mb-4">
                Мастерская новогоднего дизайна
              </p>

              <p className="text-base sm:text-lg leading-relaxed text-[#f6efe4]/95 max-w-xl">
                Создай собственную новогоднюю открытку — от первой идеи до
                готового цифрового подарка.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={onStartMission}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl text-sm sm:text-base font-bold tracking-wider uppercase academy-btn-primary whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#dfaf48]"
              >
                <span>НАЧАТЬ МИССИЮ</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              {missionFinished ? (
                <button
                  type="button"
                  onClick={() => onNavigate('final')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold bg-[#092628]/80 text-[#dfaf48] border border-[#dfaf48]/45 hover:bg-[#092628] transition-colors whitespace-nowrap shrink-0"
                >
                  Открыть финал
                </button>
              ) : hasProgress ? (
                <span className="text-xs sm:text-sm text-[#efe5d5] font-medium">
                  Пройдено этапов: {completedStages.length} из {MISSION_STAGES.length}
                </span>
              ) : null}
            </div>
          </div>

          {/* Right column: 3D Knitted Miniature Academy Diorama */}
          <div className="lg:col-span-7 flex items-stretch">
            <DioramaFrame
              src={HERO_BANNER_IMAGE}
              alt="Миниатюрная 3D-диорама Академии цифровой магии из мягкой пряжи со светящимися окнами, вязаными ёлками, подарками и совёнком с мини-ноутбуком у входа"
              fallbackTitle="DESIGN LAB · Академия цифровой магии"
              aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full"
              className="w-full"
            />
          </div>
        </div>
      </section>

      <AcademyDivider />

      {/* Four Interactive Mission Stages with Miniature Diorama Previews */}
      <section aria-labelledby="mission-stages-heading" className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs sm:text-sm font-semibold text-[#7d1d26] mb-1">
              Программа мастерской
            </p>
            <h2
              id="mission-stages-heading"
              className="font-display text-2xl sm:text-3xl font-bold academy-title-dark"
              style={{ textWrap: 'balance' }}
            >
              Четыре этапа твоей миссии
            </h2>
          </div>
          <p className="text-sm text-[#4b5d5f] max-w-md">
            Выбери любой шаг или проходи миссию по порядку — твой прогресс
            сохраняется автоматически.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {MISSION_STAGES.map((stage) => {
            const isCompleted = completedStages.includes(stage.id);
            const route = `stage-${stage.id}` as ScreenRoute;

            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => onNavigate(route)}
                className="group text-left storybook-card-snow rounded-2xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0e383a]/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7d1d26] flex flex-col"
              >
                {/* Miniature 3D Diorama Preview Thumbnail */}
                <div className="relative w-full aspect-[16/9] bg-[#092628] overflow-hidden">
                  <img
                    src={stage.imageSrc}
                    alt={stage.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#092628]/70 via-transparent to-transparent"
                  />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2 text-xs font-medium text-[#fcfbf8]">
                    <span className="font-mono-num font-bold tracking-wide text-[#dfaf48]">
                      Этап {stage.code} · {stage.tool}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 font-semibold ${
                        isCompleted ? 'text-[#dfaf48]' : 'text-[#efe5d5]'
                      }`}
                    >
                      {isCompleted && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                      {isCompleted ? 'Выполнено' : 'Открыть'}
                    </span>
                  </div>
                </div>

                {/* Stage Copy */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <h3 className="font-display text-base sm:text-lg font-bold text-[#0b2e30] group-hover:text-[#7d1d26] transition-colors mb-1.5">
                      {stage.title}
                    </h3>
                    <p className="text-sm text-[#4b5d5f] leading-relaxed">
                      {stage.headlineSummary}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-[#0e383a]/10 text-xs font-semibold text-[#0e383a]">
                    <span>Перейти к заданию</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
