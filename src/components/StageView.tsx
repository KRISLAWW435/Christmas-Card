import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Sparkles } from 'lucide-react';
import { MissionStage } from '../data/missionData';
import { DioramaFrame } from './KnittedDecorations';

interface StageViewProps {
  stage: MissionStage;
  totalStages: number;
  isCompleted: boolean;
  onToggleComplete: (stageId: number) => void;
  onPrev: () => void;
  onNext: () => void;
  onGoHome: () => void;
}

export const StageView: React.FC<StageViewProps> = ({
  stage,
  totalStages,
  isCompleted,
  onToggleComplete,
  onPrev,
  onNext,
  onGoHome,
}) => {
  const [checkedSubSteps, setCheckedSubSteps] = useState<Record<string, boolean>>({});

  const toggleSubStep = (key: string) => {
    setCheckedSubSteps((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const isLastStage = stage.id === totalStages;

  return (
    <article className="space-y-6 sm:space-y-8">
      {/* Stage Top Header Bar */}
      <div className="storybook-card-snow rounded-2xl p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <button
            type="button"
            onClick={onGoHome}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0e383a] hover:text-[#7d1d26] transition-colors whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>На главную</span>
          </button>

          <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#4b5d5f]">
            <span className="font-mono-num font-semibold text-[#0e383a]">
              Этап {stage.code} из 0{totalStages}
            </span>
            <span aria-hidden="true">·</span>
            <span>{stage.tool}</span>
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold academy-title-dark leading-tight"
              style={{ textWrap: 'balance' }}
            >
              {stage.code} {stage.title}
            </h1>
            <p className="text-base sm:text-lg font-semibold text-[#7d1d26] mt-1.5">
              {stage.tool}
            </p>
          </div>

          <div className="text-sm font-medium text-[#0e383a]">
            {isCompleted ? (
              <span className="inline-flex items-center gap-2 text-[#7d1d26] font-semibold">
                <Check className="w-4 h-4 stroke-[2.5]" />
                Этап отмечен как выполненный
              </span>
            ) : (
              <span className="text-[#4b5d5f]">Статус: в работе</span>
            )}
          </div>
        </div>

        <p className="text-sm sm:text-base text-[#132527]/85 leading-relaxed mt-4 max-w-3xl">
          {stage.headlineSummary}
        </p>
      </div>

      {/* Two-Zone Educational Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Zone: 3D Knitted Miniature Diorama & Studio Checklist */}
        <div className="lg:col-span-5 space-y-5">
          <DioramaFrame
            src={stage.imageSrc}
            alt={stage.imageAlt}
            fallbackTitle={`${stage.code} ${stage.title}`}
            aspectClass="aspect-[4/3]"
          />

          <div className="storybook-card-cream rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-[#c99737]" />
              <h2 className="font-display text-sm font-bold text-[#0b2e30]">
                Чек-лист мастера
              </h2>
            </div>
            <ul className="space-y-2.5">
              {stage.studioChecklist.map((item, idx) => {
                const key = `${stage.id}-${idx}`;
                const checked = Boolean(checkedSubSteps[key]);
                return (
                  <li key={key}>
                    <label className="flex items-center gap-3 cursor-pointer py-1 select-none group">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleSubStep(key)}
                        className="sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={`w-5 h-5 rounded-md flex items-center justify-center border transition-colors shrink-0 ${
                          checked
                            ? 'bg-[#0e383a] border-[#0e383a] text-[#fcfbf8]'
                            : 'bg-white border-[#0e383a]/30 group-hover:border-[#0e383a]'
                        }`}
                      >
                        {checked && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                      </span>
                      <span
                        className={`text-sm transition-colors ${
                          checked
                            ? 'text-[#4b5d5f] line-through'
                            : 'text-[#132527] font-medium'
                        }`}
                      >
                        {item}
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Right Zone: Instructions, Completion Checkbox & Navigation */}
        <div className="lg:col-span-7 space-y-5">
          <div className="storybook-card-snow rounded-2xl p-6 sm:p-8 space-y-6">
            <div>
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#0b2e30] mb-1">
                Инструкция к этапу
              </h2>
              <p className="text-sm text-[#4b5d5f]">
                Выполни шаги по порядку, затем отметь завершение этапа ниже.
              </p>
            </div>

            <ol className="space-y-4">
              {stage.instructions.map((step) => (
                <li
                  key={step.stepNumber}
                  className="rounded-xl bg-[#f6efe4]/75 border border-[#c99737]/25 p-4 sm:p-5"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg academy-surface-teal text-[#dfaf48] font-mono-num text-xs font-bold shrink-0 mt-0.5">
                      {step.stepNumber}
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-[#0b2e30] mb-1">
                        {step.heading}
                      </h3>
                      <p className="text-sm text-[#4b5d5f] leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>

            {/* Note slot for upcoming detailed instructions */}
            <div className="rounded-xl academy-surface-teal text-[#f6efe4] p-4 sm:p-5 border border-[#dfaf48]/35">
              <div className="flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-[#dfaf48] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#dfaf48] uppercase mb-1">
                    {stage.prepTipTitle}
                  </p>
                  <p className="text-sm text-[#f6efe4]/90 leading-relaxed">
                    {stage.prepTipText}
                  </p>
                </div>
              </div>
            </div>

            {/* Interactive Stage Completion Checkbox */}
            <div className="pt-2 border-t border-[#0e383a]/10">
              <label
                className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all select-none ${
                  isCompleted
                    ? 'bg-[#7d1d26]/8 border-[#7d1d26] shadow-sm'
                    : 'bg-white border-[#0e383a]/25 hover:border-[#0e383a]/55'
                }`}
              >
                <input
                  type="checkbox"
                  checked={isCompleted}
                  onChange={() => onToggleComplete(stage.id)}
                  className="sr-only"
                />
                <span
                  aria-hidden="true"
                  className={`w-7 h-7 rounded-lg flex items-center justify-center border-2 transition-all shrink-0 ${
                    isCompleted
                      ? 'bg-[#7d1d26] border-[#7d1d26] text-[#fcfbf8]'
                      : 'bg-[#fcfbf8] border-[#0e383a]/45'
                  }`}
                >
                  {isCompleted && <Check className="w-4 h-4 stroke-[3]" />}
                </span>
                <div className="flex-1">
                  <span className="block text-sm sm:text-base font-bold text-[#0b2e30]">
                    {stage.checkboxLabel}
                  </span>
                  <span className="block text-xs text-[#4b5d5f] mt-0.5">
                    {isCompleted
                      ? 'Отлично! Прогресс сохранён в маршруте миссии.'
                      : 'Нажми, чтобы отметить этот этап выполненным.'}
                  </span>
                </div>
              </label>
            </div>

            {/* Stage Navigation Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={onPrev}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold academy-btn-secondary whitespace-nowrap shrink-0"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{stage.id === 1 ? 'На главную' : 'Предыдущий этап'}</span>
              </button>

              <button
                type="button"
                onClick={onNext}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold tracking-wide academy-btn-primary whitespace-nowrap shrink-0"
              >
                <span>
                  {isLastStage ? 'Завершить миссию' : stage.nextButtonLabel}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};
