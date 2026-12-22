import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Award,
  Check,
  Copy,
  Download,
  MessageSquare,
  Presentation,
  Sparkles,
} from 'lucide-react';
import {
  MissionStage,
  STAGE4_EXPORT_CARD_IMAGE,
} from '../data/missionData';
import { DioramaFrame } from './KnittedDecorations';

interface StageFourViewProps {
  stage: MissionStage;
  totalStages: number;
  isCompleted: boolean;
  onToggleComplete: (stageId: number) => void;
  onPrev: () => void;
  onCompleteMission: () => void;
  onGoHome: () => void;
}

const FINAL_CHECK_STEPS: string[] = [
  'Посмотри на открытку целиком.',
  'Проверь, хорошо ли виден твой персонаж.',
  'Убедись, что поздравительная надпись читается.',
  'Проверь, нет ли опечаток.',
  'Убедись, что важные элементы не обрезаны.',
  'Проверь, что композиция выглядит гармонично.',
];

const EXPORT_STEPS: { num: string; text: string; copyHint?: string }[] = [
  { num: '1', text: 'Выдели свой макет в Figma.' },
  { num: '2', text: 'Найди раздел Export.' },
  { num: '3', text: 'Выбери формат PNG.' },
  { num: '4', text: 'Нажми Export.' },
  { num: '5', text: 'Сохрани изображение на компьютер.' },
  {
    num: '6',
    text: 'Назови файл, например: my_new_year_card.png.',
    copyHint: 'my_new_year_card.png',
  },
];

const PRESENTATION_QUESTIONS: string[] = [
  'Какую идею ты придумал для своей открытки?',
  'Какой образ персонажа ты выбрал?',
  'Какие нейросети и цифровые инструменты использовал?',
  'Что оказалось самым интересным?',
  'С каким этапом пришлось повозиться больше всего?',
  'Что бы ты улучшил, если бы у тебя было больше времени?',
];

const CHECKLIST_STORAGE_KEY = 'design_lab_stage4_checklist_v1';
const NOTES_STORAGE_KEY = 'design_lab_stage4_presentation_notes_v1';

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

export const StageFourView: React.FC<StageFourViewProps> = ({
  stage,
  totalStages,
  isCompleted,
  onToggleComplete,
  onPrev,
  onCompleteMission,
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

  const [notes, setNotes] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(NOTES_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (
          Array.isArray(parsed) &&
          parsed.length === PRESENTATION_QUESTIONS.length
        ) {
          return parsed.map((item) => String(item ?? ''));
        }
      }
    } catch {
      // Ignore storage errors
    }
    return PRESENTATION_QUESTIONS.map(() => '');
  });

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

  useEffect(() => {
    try {
      localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes));
    } catch {
      // Ignore storage errors
    }
  }, [notes]);

  const toggleChecklistItem = (index: number) => {
    setChecklistState((prev) =>
      prev.map((val, idx) => (idx === index ? !val : val))
    );
  };

  const updateNote = (index: number, value: string) => {
    setNotes((prev) => prev.map((item, idx) => (idx === index ? value : item)));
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

  const hasAnyNotes = notes.some((n) => n.trim().length > 0);
  const compiledStory = PRESENTATION_QUESTIONS.map((q, i) => {
    const ans = notes[i].trim();
    return `${i + 1}. ${q}\n${ans ? ans : '—'}`;
  }).join('\n\n');

  return (
    <article className="space-y-6 sm:space-y-8">
      {/* Stage 04 Header & Introduction */}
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
              «Ты почти у цели! Твоя открытка готова. Осталось проверить детали,
              правильно сохранить результат и представить свою работу».
            </p>

            <div className="text-xs sm:text-sm font-medium text-[#4b5d5f]">
              {isCompleted ? (
                <span className="inline-flex items-center gap-1.5 text-[#7d1d26] font-semibold">
                  <Check className="w-4 h-4 stroke-[2.5]" />
                  Этап выполнен
                </span>
              ) : (
                'Последний шаг перед завершением творческой миссии'
              )}
            </div>
          </div>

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

      {/* SECTION 1. ФИНАЛЬНАЯ ПРОВЕРКА */}
      <section className="storybook-card-snow rounded-2xl p-6 sm:p-8 space-y-5">
        <div>
          <p className="text-xs font-semibold text-[#7d1d26] uppercase tracking-wide mb-1">
            Раздел 01
          </p>
          <h2 className="font-display text-xl sm:text-2xl font-bold academy-title-dark">
            ФИНАЛЬНАЯ ПРОВЕРКА
          </h2>
          <p className="text-sm text-[#4b5d5f] mt-1">
            Осмотри свой макет в Figma перед экспортом и убедись, что всё
            аккуратно.
          </p>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {FINAL_CHECK_STEPS.map((text, idx) => (
            <li
              key={text}
              className="rounded-xl bg-[#f6efe4]/70 border border-[#c99737]/25 p-4 flex items-start gap-3.5"
            >
              <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg academy-surface-teal text-[#dfaf48] font-mono-num text-xs font-bold shrink-0 mt-0.5">
                0{idx + 1}
              </span>
              <p className="text-sm text-[#132527] font-medium leading-relaxed">
                {text}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* SECTION 2. СОХРАНИ ОТКРЫТКУ + Visual Export Panel & Finished Card */}
      <section className="storybook-card-snow rounded-2xl p-6 sm:p-8 space-y-6">
        <div>
          <p className="text-xs font-semibold text-[#7d1d26] uppercase tracking-wide mb-1">
            Раздел 02
          </p>
          <h2 className="font-display text-xl sm:text-2xl font-bold academy-title-dark">
            СОХРАНИ ОТКРЫТКУ
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Export steps */}
          <div className="lg:col-span-6 space-y-4">
            <ol className="space-y-3">
              {EXPORT_STEPS.map((step) => (
                <li
                  key={step.num}
                  className="rounded-xl bg-[#f6efe4]/70 border border-[#c99737]/25 p-4 flex items-start gap-3.5"
                >
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[#7d1d26] text-[#fcfbf8] font-mono-num text-xs font-bold shrink-0 mt-0.5">
                    0{step.num}
                  </span>
                  <div className="flex-1 space-y-2">
                    <p className="text-sm sm:text-base text-[#132527] font-medium leading-relaxed">
                      {step.text}
                    </p>
                    {step.copyHint && (
                      <button
                        type="button"
                        onClick={() => handleCopy(step.copyHint!, 'card-name')}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-white text-[#0e383a] border border-[#0e383a]/20 hover:border-[#0e383a] transition-colors"
                      >
                        {copiedId === 'card-name' ? (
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
          </div>

          {/* Visual Illustration: Figma Export Panel + Finished Christmas Greeting Card */}
          <div className="lg:col-span-6 space-y-5">
            <DioramaFrame
              src={STAGE4_EXPORT_CARD_IMAGE}
              alt="Миниатюрная 3D-диорама: готовая новогодняя открытка на мольберте рядом с вязаным ноутбуком, показывающим экспорт файла"
              fallbackTitle="Экспорт готовой открытки"
              aspectClass="aspect-[4/3]"
            />

            {/* Clean Figma Export Panel Schematic */}
            <div className="rounded-xl academy-surface-teal text-[#fcfbf8] p-5 border border-[#dfaf48]/35 space-y-3">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-[#dfaf48] uppercase tracking-wider">
                  Ориентир панели Export в Figma
                </span>
                <span className="font-mono-num text-[#efe5d5]">
                  my_new_year_card.png
                </span>
              </div>

              <div className="rounded-lg bg-[#092628]/85 border border-[#dfaf48]/25 p-4 space-y-3">
                <div className="flex items-center justify-between text-xs font-semibold text-[#efe5d5]">
                  <span>Export</span>
                  <span className="font-mono-num text-[#dfaf48]">+</span>
                </div>

                <div className="grid grid-cols-2 gap-2.5 text-xs">
                  <div className="rounded-md bg-[#0e383a] border border-[#dfaf48]/20 px-3 py-2 flex items-center justify-between">
                    <span className="text-[#efe5d5]/80">Масштаб</span>
                    <span className="font-mono-num font-bold text-[#fcfbf8]">
                      1x
                    </span>
                  </div>
                  <div className="rounded-md bg-[#0e383a] border border-[#dfaf48]/20 px-3 py-2 flex items-center justify-between">
                    <span className="text-[#efe5d5]/80">Формат</span>
                    <span className="font-mono-num font-bold text-[#dfaf48]">
                      PNG
                    </span>
                  </div>
                </div>

                <div className="rounded-md bg-[#7d1d26] border border-[#dfaf48]/45 px-3 py-2 text-center text-xs font-bold tracking-wide text-[#fcfbf8] flex items-center justify-center gap-2">
                  <Download className="w-3.5 h-3.5" />
                  <span>Export my_new_year_card</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3. ПОДГОТОВЬСЯ К ПРЕЗЕНТАЦИИ */}
      <section className="storybook-card-snow rounded-2xl p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-[#7d1d26] uppercase tracking-wide mb-1">
              Раздел 03
            </p>
            <h2 className="font-display text-xl sm:text-2xl font-bold academy-title-dark">
              ПОДГОТОВЬСЯ К ПРЕЗЕНТАЦИИ
            </h2>
            <p className="text-sm sm:text-base text-[#132527] font-medium mt-1">
              Подготовь короткий рассказ о своей работе. Ответь на вопросы:
            </p>
          </div>

          {hasAnyNotes && (
            <button
              type="button"
              onClick={() => handleCopy(compiledStory, 'story')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-[#f6efe4] text-[#0b2e30] border border-[#c99737]/40 hover:bg-[#efe5d5] transition-colors whitespace-nowrap"
            >
              {copiedId === 'story' ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#7d1d26]" />
                  <span>Рассказ скопирован</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Скопировать мои ответы</span>
                </>
              )}
            </button>
          )}
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {PRESENTATION_QUESTIONS.map((question, idx) => (
            <li
              key={question}
              className="rounded-xl bg-[#f6efe4]/65 border border-[#c99737]/25 p-4 space-y-2.5"
            >
              <label
                htmlFor={`presentation-q-${idx}`}
                className="flex items-start gap-2.5 cursor-pointer"
              >
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-md academy-surface-teal text-[#dfaf48] font-mono-num text-xs font-bold shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span className="text-sm font-bold text-[#0b2e30] leading-snug">
                  {question}
                </span>
              </label>

              <textarea
                id={`presentation-q-${idx}`}
                rows={2}
                value={notes[idx]}
                onChange={(e) => updateNote(idx, e.target.value)}
                placeholder="Запиши короткий ответ для выступления (по желанию)..."
                className="w-full rounded-lg bg-white border border-[#0e383a]/20 px-3 py-2 text-sm text-[#132527] placeholder:text-[#4b5d5f]/65 focus:outline-none focus:border-[#0e383a] focus:ring-2 focus:ring-[#0e383a]/15 resize-none"
              />
            </li>
          ))}
        </ol>
      </section>

      {/* SECTION 4. ПОКАЖИ СВОЙ РЕЗУЛЬТАТ + FINAL CHECKLIST + COMPLETION BUTTON */}
      <section className="storybook-card-snow rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="rounded-xl storybook-card-cream p-5 flex items-start gap-3.5">
          <Presentation className="w-5 h-5 text-[#7d1d26] shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-wide text-[#7d1d26]">
              Раздел 04 · ПОКАЖИ СВОЙ РЕЗУЛЬТАТ
            </p>
            <p className="text-sm sm:text-base font-semibold text-[#132527]">
              Подготовь сохранённую открытку, чтобы показать её тьютору и другим
              участникам лаборатории.
            </p>
          </div>
        </div>

        {/* FINAL CHECKLIST */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-lg sm:text-xl font-bold academy-title-dark">
              Финальный чек-лист
            </h2>
            <span className="font-mono-num text-xs font-semibold text-[#0e383a]">
              {checklistState.filter(Boolean).length} /{' '}
              {stage.studioChecklist.length}
            </span>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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

        {/* Stage 04 Completion Checkbox */}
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
                  ? 'Отлично! Теперь нажми кнопку завершения миссии ниже.'
                  : 'Отметь этап или сразу нажми кнопку завершения миссии, когда будешь готов.'}
              </span>
            </div>
          </label>
        </div>

        {/* Navigation + Main Completion Button */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <button
            type="button"
            onClick={onPrev}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold tracking-wide academy-btn-secondary whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>НАЗАД К ДИЗАЙНУ</span>
          </button>

          <button
            type="button"
            onClick={onCompleteMission}
            className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl text-sm sm:text-base font-bold tracking-wide academy-btn-primary whitespace-nowrap shrink-0"
          >
            <Award className="w-5 h-5 text-[#dfaf48]" />
            <span>Я ЗАВЕРШИЛ МИССИЮ!</span>
            <Sparkles className="w-4 h-4 text-[#dfaf48]" />
          </button>
        </div>

        <p className="text-xs text-[#4b5d5f] flex items-center gap-1.5">
          <MessageSquare className="w-3.5 h-3.5 text-[#0e383a] shrink-0" />
          <span>
            Финальный экран награды откроется после нажатия на кнопку «Я ЗАВЕРШИЛ
            МИССИЮ!».
          </span>
        </p>
      </section>
    </article>
  );
};
