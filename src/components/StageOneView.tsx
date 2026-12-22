import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  Info,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import {
  MissionStage,
  RESULT_EXAMPLE_CHARACTER_IMAGE,
} from '../data/missionData';
import { DioramaFrame } from './KnittedDecorations';

interface StageOneViewProps {
  stage: MissionStage;
  totalStages: number;
  isCompleted: boolean;
  onToggleComplete: (stageId: number) => void;
  onPrev: () => void;
  onNext: () => void;
  onGoHome: () => void;
}

interface PromptFields {
  who: string;
  appearanceAndOutfit: string;
  character: string;
  pose: string;
  style: string;
  extraDetails: string;
}

const GOOGLE_FLOW_URL = 'https://labs.google/fx/tools/flow';

const DEFAULT_FIELDS: PromptFields = {
  who: 'оригинальный вязаный новогодний оленёнок-лисёнок',
  appearanceAndOutfit:
    'из мягкой бирюзовой и кремовой пряжи, с выразительными глазами-пуговками, в тёплом бордовом вязаном шарфе с золотой звёздочкой',
  character: 'добрый, дружелюбный и немного любопытный',
  pose: 'стоит в полный рост, приветливо машет лапкой и держит маленький подарок',
  style:
    'детализированная 3D-иллюстрация в стиле вязаной миниатюры, мягкое кинематографическое освещение',
  extraDetails:
    'уютная новогодняя атмосфера, мягкий снег, тёплые праздничные огоньки, чистый выразительный силуэт по центру',
};

const PRESET_CHARACTERS: { label: string; fields: PromptFields }[] = [
  {
    label: 'Вязаный оленёнок',
    fields: DEFAULT_FIELDS,
  },
  {
    label: 'Снежный совёнок',
    fields: {
      who: 'мудрый вязаный совёнок-волшебник',
      appearanceAndOutfit:
        'из пушистой кремовой и серо-голубой пряжи, в больших круглых очках, бордовой вязаной шапочке и маленьком шарфе',
      character: 'заботливый, спокойный и очаровательный',
      pose: 'стоит по центру кадра и держит в крыле светящийся золотой фонарик',
      style:
        'детализированная 3D-иллюстрация в стиле ручной вязаной игрушки, тёплый студийный свет',
      extraDetails:
        'новогодние гирлянды, мягкий падающий снег, праздничные искры на фоне',
    },
  },
  {
    label: 'Новогодний робот',
    fields: {
      who: 'милый игрушечный робот-почтальон',
      appearanceAndOutfit:
        'вязаный из сине-бирюзовой шерсти со светящимися золотыми глазами, в бордовом колпаке и сумке через плечо',
      character: 'весёлый, энергичный и отзывчивый',
      pose: 'слегка наклонился вперёд в приветствии и держит новогоднюю открытку',
      style:
        'детализированная 3D-иллюстрация, выразительный персонаж, мягкое кинематографическое освещение',
      extraDetails:
        'сказочная зимняя мастерская, золотые звёздочки, мягкое снежное свечение',
    },
  },
];

const READY_EXAMPLE_PROMPT =
  'Создай оригинального новогоднего персонажа: милый вязаный оленёнок-лисёнок из мягкой бирюзовой и кремовой пряжи, в бордовом шарфе с золотой звёздочкой. Характер: добрый, дружелюбный и мечтательный. Поза: стоит по центру в полный рост, приветливо машет лапкой и держит маленький подарок. Стиль: детализированная 3D-иллюстрация в стиле вязаной миниатюры, мягкое кинематографическое освещение. Дополнительные детали: уютная новогодняя атмосфера, мягкий снег и тёплые праздничные огоньки вокруг, чёткий силуэт.';

const STEP_BY_STEP_GUIDE = [
  {
    number: '01',
    title: 'Открой Google Flow',
    text: 'Когда изучишь инструкцию и подготовишь промт, нажми кнопку «ОТКРЫТЬ GOOGLE FLOW» ниже — сервис откроется в новой вкладке.',
  },
  {
    number: '02',
    title: 'Создай новый проект',
    text: 'Войди в свой аккаунт при необходимости и нажми кнопку создания нового проекта на стартовом экране.',
  },
  {
    number: '03',
    title: 'Выбери модель Nano Banana',
    text: 'Найди переключатель модели и выбери Nano Banana, если эта модель доступна в твоём аккаунте.',
  },
  {
    number: '04',
    title: 'Выбери режим Image',
    text: 'Переключи инструмент в режим генерации изображений Image, чтобы создать статичную картинку с героем.',
  },
  {
    number: '05',
    title: 'Вставь промт для создания персонажа',
    text: 'Скопируй готовый пример или текст из конструктора ниже и вставь его в поле описания.',
  },
  {
    number: '06',
    title: 'Нажми Generate Image',
    text: 'Запусти генерацию и подожди несколько секунд, пока появятся готовые варианты персонажа.',
  },
  {
    number: '07',
    title: 'Выбери понравившийся результат',
    text: 'Посмотри на позу, выражение лица и детали — лучше всего подойдёт герой с чётким силуэтом по центру.',
  },
  {
    number: '08',
    title: 'Скачай изображение на устройство',
    text: 'Нажми кнопку скачивания на выбранной картинке и сохрани файл на свой компьютер или планшет.',
  },
];

const CHECKLIST_STORAGE_KEY = 'design_lab_stage1_checklist_v1';
const FIELDS_STORAGE_KEY = 'design_lab_stage1_prompt_fields_v2';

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

export const StageOneView: React.FC<StageOneViewProps> = ({
  stage,
  totalStages,
  isCompleted,
  onToggleComplete,
  onPrev,
  onNext,
  onGoHome,
}) => {
  const [fields, setFields] = useState<PromptFields>(() => {
    try {
      const saved = localStorage.getItem(FIELDS_STORAGE_KEY);
      if (saved) {
        return { ...DEFAULT_FIELDS, ...JSON.parse(saved) };
      }
    } catch {
      // Ignore storage errors
    }
    return DEFAULT_FIELDS;
  });

  const [checklistState, setChecklistState] = useState<boolean[]>(() => {
    try {
      const saved = localStorage.getItem(CHECKLIST_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length === stage.studioChecklist.length) {
          return parsed.map(Boolean);
        }
      }
    } catch {
      // Ignore storage errors
    }
    return stage.studioChecklist.map(() => false);
  });

  const [copiedTarget, setCopiedTarget] = useState<'example' | 'custom' | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(FIELDS_STORAGE_KEY, JSON.stringify(fields));
    } catch {
      // Ignore storage errors
    }
  }, [fields]);

  useEffect(() => {
    try {
      localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checklistState));
    } catch {
      // Ignore storage errors
    }
  }, [checklistState]);

  const builtPrompt = (() => {
    const whoPart = fields.who.trim() || '[кто твой герой]';
    const appearancePart = fields.appearanceAndOutfit.trim()
      ? `, ${fields.appearanceAndOutfit.trim()}`
      : '';
    const characterPart = fields.character.trim()
      ? ` Характер: ${fields.character.trim()}.`
      : '';
    const posePart = fields.pose.trim() ? ` Поза: ${fields.pose.trim()}.` : '';
    const stylePart = fields.style.trim()
      ? ` Художественный стиль: ${fields.style.trim()}.`
      : '';
    const extraPart = fields.extraDetails.trim()
      ? ` Дополнительные детали: ${fields.extraDetails.trim()}.`
      : '';

    return `Создай оригинального новогоднего персонажа: ${whoPart}${appearancePart}.${characterPart}${posePart}${stylePart}${extraPart}`;
  })();

  const handleCopy = async (text: string, target: 'example' | 'custom') => {
    const success = await copyTextSafe(text);
    if (success) {
      setCopiedTarget(target);
      window.setTimeout(() => {
        setCopiedTarget((current) => (current === target ? null : current));
      }, 2200);
    }
  };

  const toggleChecklistItem = (index: number) => {
    setChecklistState((prev) =>
      prev.map((val, idx) => (idx === index ? !val : val))
    );
  };

  const updateField = (key: keyof PromptFields, value: string) => {
    setFields((prev) => ({ ...prev, [key]: value }));
  };

  const allChecklistDone = checklistState.every(Boolean);

  return (
    <article className="space-y-6 sm:space-y-8">
      {/* Stage 01 Header & Welcoming Intro */}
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
              «Всё начинается с идеи! Сегодня ты создашь собственного
              новогоднего персонажа с помощью искусственного интеллекта».
            </p>

            {/* Stage Reading Hint + Status */}
            <div className="flex flex-wrap items-center gap-3 pt-1 text-xs sm:text-sm font-medium text-[#4b5d5f]">
              {isCompleted ? (
                <span className="inline-flex items-center gap-1.5 text-[#7d1d26] font-semibold">
                  <Check className="w-4 h-4 stroke-[2.5]" />
                  Этап выполнен
                </span>
              ) : (
                <span>
                  Изучи пошаговую инструкцию и подготовь промт ниже — кнопка
                  запуска Google Flow ждёт в конце задания.
                </span>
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

      {/* Step-by-Step Instructions Grid */}
      <section className="storybook-card-snow rounded-2xl p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs sm:text-sm font-semibold text-[#7d1d26] mb-1">
              Пошаговая инструкция
            </p>
            <h2 className="font-display text-xl sm:text-2xl font-bold academy-title-dark">
              Как создать героя в Google Flow
            </h2>
          </div>
          <span className="text-xs sm:text-sm text-[#4b5d5f]">
            Модель Nano Banana · режим Image
          </span>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {STEP_BY_STEP_GUIDE.map((step) => (
            <li
              key={step.number}
              className="rounded-xl bg-[#f6efe4]/70 border border-[#c99737]/25 p-4 sm:p-5 flex items-start gap-3.5"
            >
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg academy-surface-teal text-[#dfaf48] font-mono-num text-xs font-bold shrink-0 mt-0.5">
                {step.number}
              </span>
              <div>
                <h3 className="text-sm sm:text-base font-bold text-[#0b2e30] mb-1">
                  {step.title}
                </h3>
                <p className="text-sm text-[#4b5d5f] leading-relaxed">
                  {step.text}
                </p>
              </div>
            </li>
          ))}
        </ol>

        {/* Honest Interface & Model Availability Note */}
        <div className="rounded-xl bg-[#fcfbf8] border border-[#0e383a]/15 p-4 sm:p-5 flex items-start gap-3">
          <Info className="w-5 h-5 text-[#0e383a] shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-[#4b5d5f] leading-relaxed">
            <strong className="text-[#0b2e30]">Обрати внимание:</strong> названия
            кнопок и расположение переключателей в Google Flow могут немного
            обновляться. Доступность модели{' '}
            <strong className="text-[#0b2e30]">Nano Banana</strong> зависит от
            твоего аккаунта Google — если её нет в списке, выбери доступную
            модель генерации изображений в режиме{' '}
            <strong className="text-[#0b2e30]">Image</strong>.
          </p>
        </div>
      </section>

      {/* Ready-to-Copy Example Prompt + 6-Field Interactive Prompt Constructor */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Ready-to-Copy Example Prompt & Visual Result Example */}
        <div className="lg:col-span-5 space-y-6">
          {/* Ready-to-copy New Year character example prompt */}
          <div className="rounded-2xl academy-surface-teal diorama-showcase-frame p-6 text-[#fcfbf8] space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#dfaf48]">
              <Sparkles className="w-4 h-4" />
              <span>Готовый пример промта</span>
            </div>

            <p className="text-xs sm:text-sm text-[#f6efe4]/85 leading-relaxed">
              Можешь сразу скопировать этот пример, чтобы увидеть, как работает
              генерация персонажа в новогодней атмосфере:
            </p>

            <blockquote className="rounded-xl bg-[#092628]/75 border border-[#dfaf48]/30 p-4 text-sm leading-relaxed text-[#f6efe4]">
              {READY_EXAMPLE_PROMPT}
            </blockquote>

            <button
              type="button"
              onClick={() => handleCopy(READY_EXAMPLE_PROMPT, 'example')}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs sm:text-sm font-bold tracking-wide bg-[#dfaf48] text-[#092628] hover:bg-[#eab956] transition-colors"
            >
              {copiedTarget === 'example' ? (
                <>
                  <Check className="w-4 h-4 stroke-[2.5]" />
                  <span>ПРОМТ СКОПИРОВАН</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>СКОПИРОВАТЬ ПРОМТ</span>
                </>
              )}
            </button>
          </div>

          {/* Visual Result Example: 3D Knitted Christmas Character */}
          <div className="storybook-card-snow rounded-2xl p-5 sm:p-6 space-y-4">
            <div>
              <p className="text-xs font-semibold text-[#7d1d26] uppercase tracking-wide mb-1">
                Пример результата
              </p>
              <h2 className="font-display text-lg font-bold academy-title-dark">
                Какой герой может получиться
              </h2>
            </div>

            <DioramaFrame
              src={RESULT_EXAMPLE_CHARACTER_IMAGE}
              alt="Пример 3D вязаного новогоднего персонажа: милый оленёнок-лисёнок из бирюзовой и кремовой пряжи в бордовом шарфе с золотой звёздочкой"
              fallbackTitle="Пример 3D-персонажа"
              aspectClass="aspect-square"
            />

            <p className="text-sm text-[#4b5d5f] leading-relaxed">
              Обрати внимание: герой расположен по центру, отлично видны мягкая
              вязаная фактура, добрые глаза, праздничный шарф и тёплый зимний
              свет на фоне — такого персонажа будет легко вырезать на
              следующем этапе.
            </p>
          </div>
        </div>

        {/* Right: Interactive 6-Field Prompt Constructor */}
        <div className="lg:col-span-7 storybook-card-snow rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs sm:text-sm font-semibold text-[#7d1d26] mb-1">
                Конструктор промта
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-bold academy-title-dark">
                Придумай и опиши своего героя
              </h2>
              <p className="text-sm text-[#4b5d5f] mt-1">
                Заполни 6 пунктов ниже — конструктор сам соберёт аккуратный
                промт для Google Flow.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setFields(DEFAULT_FIELDS)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0e383a] hover:text-[#7d1d26] transition-colors py-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Сбросить пример</span>
            </button>
          </div>

          {/* Quick Idea Starters */}
          <div className="space-y-2">
            <span className="block text-xs font-medium text-[#4b5d5f]">
              Быстрые идеи для старта:
            </span>
            <div className="flex flex-wrap gap-2">
              {PRESET_CHARACTERS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setFields(preset.fields)}
                  className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#f6efe4] text-[#0b2e30] border border-[#c99737]/40 hover:bg-[#efe5d5] transition-colors whitespace-nowrap"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* 6 Editable Fields */}
          <div className="space-y-4">
            <div>
              <label
                htmlFor="prompt-who"
                className="block text-sm font-bold text-[#0b2e30] mb-1.5"
              >
                1. Кто твой герой?
              </label>
              <input
                id="prompt-who"
                type="text"
                value={fields.who}
                onChange={(e) => updateField('who', e.target.value)}
                placeholder="Например: добрый вязаный лисёнок или снежный пингвин"
                className="w-full rounded-xl bg-white border border-[#0e383a]/25 px-4 py-2.5 text-sm text-[#132527] focus:outline-none focus:border-[#0e383a] focus:ring-2 focus:ring-[#0e383a]/15"
              />
            </div>

            <div>
              <label
                htmlFor="prompt-appearance-outfit"
                className="block text-sm font-bold text-[#0b2e30] mb-1.5"
              >
                2. Внешность и одежда
              </label>
              <input
                id="prompt-appearance-outfit"
                type="text"
                value={fields.appearanceAndOutfit}
                onChange={(e) =>
                  updateField('appearanceAndOutfit', e.target.value)
                }
                placeholder="Например: из мягкой пряжи, большие глаза, бордовый шарф и шапочка"
                className="w-full rounded-xl bg-white border border-[#0e383a]/25 px-4 py-2.5 text-sm text-[#132527] focus:outline-none focus:border-[#0e383a] focus:ring-2 focus:ring-[#0e383a]/15"
              />
            </div>

            <div>
              <label
                htmlFor="prompt-character"
                className="block text-sm font-bold text-[#0b2e30] mb-1.5"
              >
                3. Характер
              </label>
              <input
                id="prompt-character"
                type="text"
                value={fields.character}
                onChange={(e) => updateField('character', e.target.value)}
                placeholder="Например: дружелюбный, озорной, мечтательный или храбрый"
                className="w-full rounded-xl bg-white border border-[#0e383a]/25 px-4 py-2.5 text-sm text-[#132527] focus:outline-none focus:border-[#0e383a] focus:ring-2 focus:ring-[#0e383a]/15"
              />
            </div>

            <div>
              <label
                htmlFor="prompt-pose"
                className="block text-sm font-bold text-[#0b2e30] mb-1.5"
              >
                4. Поза
              </label>
              <input
                id="prompt-pose"
                type="text"
                value={fields.pose}
                onChange={(e) => updateField('pose', e.target.value)}
                placeholder="Например: стоит в полный рост, машет рукой, держит подарок"
                className="w-full rounded-xl bg-white border border-[#0e383a]/25 px-4 py-2.5 text-sm text-[#132527] focus:outline-none focus:border-[#0e383a] focus:ring-2 focus:ring-[#0e383a]/15"
              />
            </div>

            <div>
              <label
                htmlFor="prompt-style"
                className="block text-sm font-bold text-[#0b2e30] mb-1.5"
              >
                5. Художественный стиль
              </label>
              <input
                id="prompt-style"
                type="text"
                value={fields.style}
                onChange={(e) => updateField('style', e.target.value)}
                placeholder="Например: детализированная 3D-иллюстрация в стиле вязаной игрушки"
                className="w-full rounded-xl bg-white border border-[#0e383a]/25 px-4 py-2.5 text-sm text-[#132527] focus:outline-none focus:border-[#0e383a] focus:ring-2 focus:ring-[#0e383a]/15"
              />
            </div>

            <div>
              <label
                htmlFor="prompt-extra"
                className="block text-sm font-bold text-[#0b2e30] mb-1.5"
              >
                6. Дополнительные детали
              </label>
              <input
                id="prompt-extra"
                type="text"
                value={fields.extraDetails}
                onChange={(e) => updateField('extraDetails', e.target.value)}
                placeholder="Например: мягкий снег, гирлянды, звёзды, тёплая новогодняя атмосфера"
                className="w-full rounded-xl bg-white border border-[#0e383a]/25 px-4 py-2.5 text-sm text-[#132527] focus:outline-none focus:border-[#0e383a] focus:ring-2 focus:ring-[#0e383a]/15"
              />
            </div>
          </div>

          {/* Live Built Prompt Preview + Copy Button */}
          <div className="storybook-card-cream rounded-xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wide text-[#0e383a]">
                Твой готовый промт
              </span>
              <span className="text-xs text-[#4b5d5f]">
                Вставь этот текст в Google Flow (режим Image)
              </span>
            </div>

            <p className="text-sm sm:text-base text-[#132527] leading-relaxed bg-white rounded-lg border border-[#c99737]/30 p-4">
              {builtPrompt}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => handleCopy(builtPrompt, 'custom')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-bold tracking-wide academy-btn-primary whitespace-nowrap shrink-0"
              >
                {copiedTarget === 'custom' ? (
                  <>
                    <Check className="w-4 h-4 stroke-[2.5]" />
                    <span>СКОПИРОВАНО!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>СКОПИРОВАТЬ ПРОМТ</span>
                  </>
                )}
              </button>

              <span className="text-xs text-[#4b5d5f]">
                Скопируй готовый промт и переходи к запуску Google Flow ниже
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Prominent Launch Callout: Only AFTER instructions and prompt constructor */}
      <section
        aria-labelledby="stage1-launch-heading"
        className="rounded-2xl academy-surface-teal diorama-showcase-frame p-6 sm:p-8 text-[#fcfbf8] flex flex-col lg:flex-row lg:items-center justify-between gap-6"
      >
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#dfaf48]">
            <Sparkles className="w-4 h-4" />
            <span>Практика в Google Flow</span>
          </div>
          <h2
            id="stage1-launch-heading"
            className="font-display text-xl sm:text-2xl font-bold text-[#fcfbf8]"
          >
            Ты готов? Тогда отправляйся создавать!
          </h2>
          <p className="text-sm sm:text-base text-[#f6efe4]/90 leading-relaxed">
            Ты уже знаешь все 8 шагов и подготовил свой промт. Открой Google
            Flow в новой вкладке, вставь описание и сгенерируй новогоднего
            героя.
          </p>
        </div>

        <a
          href={GOOGLE_FLOW_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl text-sm sm:text-base font-bold tracking-wide bg-[#dfaf48] text-[#092628] hover:bg-[#eab956] transition-colors whitespace-nowrap shrink-0 self-start lg:self-center shadow-lg"
        >
          <span>ОТКРЫТЬ GOOGLE FLOW</span>
          <ExternalLink className="w-4 h-4" />
        </a>
      </section>

      {/* Reminder + Interactive Checklist + Stage Completion & Navigation */}
      <section className="storybook-card-snow rounded-2xl p-6 sm:p-8 space-y-6">
        {/* Important Save Reminder */}
        <div className="rounded-xl bg-[#7d1d26]/8 border border-[#7d1d26]/30 p-4 sm:p-5 flex items-start gap-3.5">
          <AlertCircle className="w-5 h-5 text-[#7d1d26] shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-[#7d1d26] mb-1">
              Не забудь сохранить изображение на устройство
            </p>
            <p className="text-sm sm:text-base font-semibold text-[#132527]">
              «Не закрывай Google Flow, пока не скачаешь понравившегося героя на
              свой компьютер или планшет — файл понадобится на следующем
              этапе».
            </p>
          </div>
        </div>

        {/* 3-Item Stage 01 Checklist */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-lg sm:text-xl font-bold academy-title-dark">
              Чек-лист завершения этапа
            </h2>
            <span className="font-mono-num text-xs font-semibold text-[#0e383a]">
              {checklistState.filter(Boolean).length} /{' '}
              {stage.studioChecklist.length}
            </span>
          </div>

          <ul className="grid grid-cols-1 md:grid-cols-3 gap-3">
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
                  ? 'Отлично! Этап 01 отмечен в твоём маршруте миссии.'
                  : allChecklistDone
                    ? 'Все пункты чек-листа готовы — отметь этап выполненным!'
                    : 'Поставь галочку, когда сохранишь своего новогоднего героя.'}
              </span>
            </div>
          </label>
        </div>

        {/* Navigation Controls: НАЗАД and Next Stage «УДАЛИ ФОН» (PhotoRoom) */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            type="button"
            onClick={onPrev}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold tracking-wide academy-btn-secondary whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>НАЗАД</span>
          </button>

          <button
            type="button"
            onClick={onNext}
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-bold tracking-wide academy-btn-primary whitespace-nowrap shrink-0"
          >
            <span>СЛЕДУЮЩИЙ ЭТАП: «УДАЛИ ФОН» (PhotoRoom)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </article>
  );
};
