import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  Info,
  Layers,
} from 'lucide-react';
import {
  MissionStage,
  PHOTOROOM_AFTER_IMAGE,
  PHOTOROOM_BEFORE_IMAGE,
} from '../data/missionData';
import { DioramaFrame } from './KnittedDecorations';

interface StageTwoViewProps {
  stage: MissionStage;
  totalStages: number;
  isCompleted: boolean;
  onToggleComplete: (stageId: number) => void;
  onPrev: () => void;
  onNext: () => void;
  onGoHome: () => void;
}

const PHOTOROOM_STEPS: { number: string; text: string; copyHint?: string }[] = [
  { number: '01', text: 'Открой новую вкладку браузера.' },
  { number: '02', text: 'Открой Google или Яндекс.' },
  {
    number: '03',
    text: 'Введи в поиске: Photoroom удалить фон онлайн.',
    copyHint: 'Photoroom удалить фон онлайн',
  },
  { number: '04', text: 'Найди официальный сайт PhotoRoom.' },
  {
    number: '05',
    text: 'Открой инструмент Background Remover (Удаление фона).',
  },
  { number: '06', text: 'Нажми Upload Image / Загрузить изображение.' },
  {
    number: '07',
    text: 'Найди на компьютере изображение своего персонажа, которое ты сохранил на предыдущем этапе.',
  },
  { number: '08', text: 'Дождись автоматического удаления фона.' },
  {
    number: '09',
    text: 'Внимательно проверь результат. Посмотри, не исчезли ли части персонажа: волосы, уши, одежда, руки и другие детали.',
  },
  {
    number: '10',
    text: 'Если результат тебя устраивает, нажми Download / Скачать.',
  },
  {
    number: '11',
    text: 'Сохрани изображение в формате PNG, если доступен такой вариант.',
  },
  {
    number: '12',
    text: 'Назови файл понятно, например: my_new_year_character.png.',
    copyHint: 'my_new_year_character.png',
  },
];

const CHECKLIST_STORAGE_KEY = 'design_lab_stage2_checklist_v1';
const REMINDER_TEXT =
  'Запомни, где сохранил PNG-файл. Он понадобится на следующем этапе!';

async function copyTextSafe(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export const StageTwoView: React.FC<StageTwoViewProps> = ({
  stage,
  totalStages,
  isCompleted,
  onToggleComplete,
  onPrev,
  onNext,
  onGoHome,
}) => {
  const [checklistState, setChecklistState] = useState<boolean[]>(() => {
    try {
      const saved = localStorage.getItem(CHECKLIST_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (
          Array.isArray(parsed) &&
          parsed.length === stage.studioChecklist.length
        ) {
          return parsed.map(Boolean);
        }
      }
    } catch {
      // Ignore storage errors
    }
    return stage.studioChecklist.map(() => false);
  });

  const [comparisonView, setComparisonView] = useState<'split' | 'before' | 'after'>('split');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(
        CHECKLIST_STORAGE_KEY,
        JSON.stringify(checklistState)
      );
    } catch {
      // Ignore storage errors
    }
  }, [checklistState]);

  const toggleChecklistItem = (index: number) => {
    setChecklistState((prev) =>
      prev.map((val, idx) => (idx === index ? !val : val))
    );
  };

  const handleCopy = async (text: string, id: string) => {
    const ok = await copyTextSafe(text);
    if (ok) {
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 2200);
    }
  };

  const allChecklistDone = checklistState.every(Boolean);

  return (
    <article className="space-y-6 sm:space-y-8">
      {/* Stage 02 Header & Introduction */}
      <section className="storybook-card-snow rounded-2xl p-6 sm:p-8">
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div>
              <h1
                className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold academy-title-dark leading-tight"
                style={{ textWrap: 'balance' }}
              >
                {stage.code} {stage.title}
              </h1>
              <p className="text-base sm:text-lg font-semibold text-[#7d1d26] mt-1">
                {stage.tool}
              </p>
            </div>

            <p className="text-base sm:text-lg text-[#132527] leading-relaxed font-medium">
              «Твой герой уже создан! Теперь нужно подготовить его к размещению
              на новогодней открытке. Для этого мы уберём лишний фон и сохраним
              персонажа отдельно».
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1 text-xs sm:text-sm font-medium text-[#4b5d5f]">
              {isCompleted ? (
                <span className="inline-flex items-center gap-1.5 text-[#7d1d26] font-semibold">
                  <Check className="w-4 h-4 stroke-[2.5]" />
                  Этап выполнен
                </span>
              ) : (
                <span>
                  Сначала посмотри пример «ДО и ПОСЛЕ» и изучи 12 шагов ниже, а
                  затем переходи в PhotoRoom.
                </span>
              )}
            </div>
          </div>

          {/* Knitted miniature illustration of a character being separated from its background */}
          <div className="lg:col-span-5">
            <DioramaFrame
              src={stage.imageSrc}
              alt={stage.imageAlt}
              fallbackTitle={`${stage.code} ${stage.title}`}
              aspectClass="aspect-[4/3]"
            />
          </div>
        </div>
      </section>

      {/* Visual Comparison: BEFORE vs AFTER */}
      <section className="storybook-card-snow rounded-2xl p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs sm:text-sm font-semibold text-[#7d1d26] mb-1">
              Наглядный пример
            </p>
            <h2 className="font-display text-xl sm:text-2xl font-bold academy-title-dark">
              Как изменится твой персонаж: ДО и ПОСЛЕ
            </h2>
          </div>

          {/* Interactive Comparison Mode Tabs */}
          <div
            role="tablist"
            aria-label="Режим просмотра сравнения"
            className="flex items-center gap-1 p-1 rounded-xl bg-[#f6efe4] border border-[#c99737]/30"
          >
            <button
              type="button"
              role="tab"
              aria-selected={comparisonView === 'split'}
              onClick={() => setComparisonView('split')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                comparisonView === 'split'
                  ? 'bg-[#0e383a] text-[#fcfbf8]'
                  : 'text-[#132527] hover:bg-white/60'
              }`}
            >
              Оба рядом
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={comparisonView === 'before'}
              onClick={() => setComparisonView('before')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                comparisonView === 'before'
                  ? 'bg-[#0e383a] text-[#fcfbf8]'
                  : 'text-[#132527] hover:bg-white/60'
              }`}
            >
              ДО
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={comparisonView === 'after'}
              onClick={() => setComparisonView('after')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                comparisonView === 'after'
                  ? 'bg-[#7d1d26] text-[#fcfbf8]'
                  : 'text-[#132527] hover:bg-white/60'
              }`}
            >
              ПОСЛЕ
            </button>
          </div>
        </div>

        <div
          className={`grid gap-6 ${
            comparisonView === 'split'
              ? 'grid-cols-1 md:grid-cols-2'
              : 'grid-cols-1 max-w-xl mx-auto'
          }`}
        >
          {(comparisonView === 'split' || comparisonView === 'before') && (
            <div className="rounded-2xl bg-[#f6efe4]/60 border border-[#0e383a]/15 p-4 space-y-3">
              <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                <span className="font-mono-num uppercase tracking-wider text-[#0e383a]">
                  ДО · Исходный фон
                </span>
                <span className="text-[#4b5d5f]">Из Google Flow</span>
              </div>
              <DioramaFrame
                src={PHOTOROOM_BEFORE_IMAGE}
                alt="ДО удаления фона: вязаный персонаж стоит в новогодней комнате с ёлкой и огоньками на фоне"
                fallbackTitle="ДО: персонаж с исходным фоном"
                aspectClass="aspect-square"
              />
              <p className="text-xs sm:text-sm text-[#4b5d5f]">
                На исходной картинке за героем остаётся комната, ёлка и
                окружение — в макет открытки её пока сложно вставить.
              </p>
            </div>
          )}

          {(comparisonView === 'split' || comparisonView === 'after') && (
            <div className="rounded-2xl bg-[#f6efe4]/60 border border-[#7d1d26]/30 p-4 space-y-3">
              <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                <span className="font-mono-num uppercase tracking-wider text-[#7d1d26]">
                  ПОСЛЕ · Прозрачный фон (PNG)
                </span>
                <span className="text-[#0e383a]">После PhotoRoom</span>
              </div>
              <DioramaFrame
                src={PHOTOROOM_AFTER_IMAGE}
                alt="ПОСЛЕ удаления фона: тот же вязаный персонаж без фона на прозрачной шахматной сетке"
                fallbackTitle="ПОСЛЕ: персонаж на прозрачном фоне"
                aspectClass="aspect-square"
              />
              <p className="text-xs sm:text-sm text-[#4b5d5f]">
                Шахматная сетка показывает, что фон стал полностью прозрачным:
                остался только чистый силуэт твоего персонажа.
              </p>
            </div>
          )}
        </div>

        {/* Important PNG Explanation */}
        <div className="rounded-xl academy-surface-teal text-[#fcfbf8] p-5 sm:p-6 border border-[#dfaf48]/35">
          <div className="flex items-start gap-3.5">
            <Layers className="w-5 h-5 text-[#dfaf48] shrink-0 mt-0.5" />
            <div className="space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#dfaf48]">
                Важное объяснение
              </p>
              <p className="text-sm sm:text-base text-[#f6efe4] leading-relaxed">
                «Почему нужен PNG? Этот формат позволяет сохранить прозрачный
                фон. Благодаря этому ты сможешь разместить своего персонажа на
                любом фоне в Figma, не захватывая исходную фотографию или лишние
                детали».
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 12 Step-by-Step Instructions + Troubleshooting */}
      <section className="storybook-card-snow rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs sm:text-sm font-semibold text-[#7d1d26] mb-1">
              Подробная инструкция
            </p>
            <h2 className="font-display text-xl sm:text-2xl font-bold academy-title-dark">
              12 шагов для удаления фона в PhotoRoom
            </h2>
          </div>

          <span className="text-xs sm:text-sm font-medium text-[#4b5d5f]">
            Следуй шагам по порядку
          </span>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {PHOTOROOM_STEPS.map((step) => (
            <li
              key={step.number}
              className="rounded-xl bg-[#f6efe4]/70 border border-[#c99737]/25 p-4 flex items-start gap-3.5"
            >
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg academy-surface-teal text-[#dfaf48] font-mono-num text-xs font-bold shrink-0 mt-0.5">
                {step.number}
              </span>
              <div className="flex-1 min-w-0 space-y-2">
                <p className="text-sm text-[#132527] leading-relaxed font-medium">
                  {step.text}
                </p>
                {step.copyHint && (
                  <button
                    type="button"
                    onClick={() => handleCopy(step.copyHint!, `step-${step.number}`)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-white text-[#0e383a] border border-[#0e383a]/20 hover:border-[#0e383a] transition-colors"
                  >
                    {copiedId === `step-${step.number}` ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#7d1d26]" />
                        <span>Скопировано</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Скопировать: {step.copyHint}</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            </li>
          ))}
        </ol>

        {/* Troubleshooting Tip */}
        <div className="rounded-xl storybook-card-cream p-4 sm:p-5 flex items-start gap-3.5">
          <AlertTriangle className="w-5 h-5 text-[#c99737] shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-wide text-[#0b2e30]">
              Если что-то пошло не так
            </p>
            <p className="text-sm sm:text-base text-[#132527] leading-relaxed">
              «Если вокруг персонажа остались лишние фрагменты или исчезли
              важные детали, попробуй загрузить исходное изображение ещё раз или
              выбрать другой вариант персонажа».
            </p>
          </div>
        </div>
      </section>

      {/* Prominent PhotoRoom Launch Callout: Only AFTER all 12 steps */}
      <section
        aria-labelledby="stage2-launch-heading"
        className="rounded-2xl academy-surface-teal diorama-showcase-frame p-6 sm:p-8 text-[#fcfbf8] flex flex-col lg:flex-row lg:items-center justify-between gap-6"
      >
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#dfaf48]">
            Практика в PhotoRoom
          </p>
          <h2
            id="stage2-launch-heading"
            className="font-display text-xl sm:text-2xl font-bold text-[#fcfbf8]"
          >
            Ты готов убрать фон? Тогда открывай PhotoRoom!
          </h2>
          <p className="text-sm sm:text-base text-[#f6efe4]/90 leading-relaxed">
            Все 12 шагов перед глазами. Открой PhotoRoom в новой вкладке,
            загрузи своего персонажа и сохрани готовый PNG без фона.
          </p>
        </div>

        <a
          href="https://www.photoroom.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl text-sm sm:text-base font-bold tracking-wide bg-[#dfaf48] text-[#092628] hover:bg-[#eab956] transition-colors whitespace-nowrap shrink-0 self-start lg:self-center shadow-lg"
        >
          <span>ОТКРЫТЬ PHOTOROOM</span>
          <ExternalLink className="w-4 h-4" />
        </a>
      </section>

      {/* Copyable Reminder + Interactive Checklist + Navigation */}
      <section className="storybook-card-snow rounded-2xl p-6 sm:p-8 space-y-6">
        {/* Copyable Reminder */}
        <div className="rounded-xl bg-[#7d1d26]/8 border border-[#7d1d26]/30 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-[#7d1d26] shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-[#7d1d26] mb-1">
                Напоминание
              </p>
              <p className="text-sm sm:text-base font-semibold text-[#132527]">
                «{REMINDER_TEXT}»
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => handleCopy(REMINDER_TEXT, 'reminder')}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-white text-[#7d1d26] border border-[#7d1d26]/35 hover:bg-[#7d1d26] hover:text-[#fcfbf8] transition-colors whitespace-nowrap shrink-0"
          >
            {copiedId === 'reminder' ? (
              <>
                <Check className="w-4 h-4 stroke-[2.5]" />
                <span>СКОПИРОВАНО!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>СКОПИРОВАТЬ НАПОМИНАНИЕ</span>
              </>
            )}
          </button>
        </div>

        {/* 5-Item Interactive Checklist */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-lg sm:text-xl font-bold academy-title-dark">
              Чек-лист этапа
            </h2>
            <span className="font-mono-num text-xs font-semibold text-[#0e383a]">
              {checklistState.filter(Boolean).length} /{' '}
              {stage.studioChecklist.length}
            </span>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {stage.studioChecklist.map((item, idx) => {
              const checked = checklistState[idx];
              return (
                <li key={item}>
                  <label
                    className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-colors select-none h-full ${
                      checked
                        ? 'bg-[#f6efe4] border-[#c99737]'
                        : 'bg-white border-[#0e383a]/15 hover:border-[#0e383a]/40'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleChecklistItem(idx)}
                      className="sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={`w-6 h-6 rounded-md flex items-center justify-center border-2 transition-colors shrink-0 ${
                        checked
                          ? 'bg-[#0e383a] border-[#0e383a] text-[#fcfbf8]'
                          : 'bg-[#fcfbf8] border-[#0e383a]/35'
                      }`}
                    >
                      {checked && <Check className="w-4 h-4 stroke-[2.5]" />}
                    </span>
                    <span className="text-sm font-semibold text-[#132527]">
                      {item}
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Main Stage Completion Checkbox */}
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
                  ? 'Отлично! Этап 02 отмечен в маршруте миссии.'
                  : allChecklistDone
                    ? 'Все пункты чек-листа готовы — отметь этап выполненным!'
                    : 'Поставь галочку, когда сохранишь файл PNG без фона.'}
              </span>
            </div>
          </label>
        </div>

        {/* Navigation Controls: НАЗАД К ГЕРОЮ and СЛЕДУЮЩИЙ ЭТАП */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            type="button"
            onClick={onPrev}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold tracking-wide academy-btn-secondary whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>НАЗАД К ГЕРОЮ</span>
          </button>

          <button
            type="button"
            onClick={onNext}
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-bold tracking-wide academy-btn-primary whitespace-nowrap shrink-0"
          >
            <span>СЛЕДУЮЩИЙ ЭТАП</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </article>
  );
};
