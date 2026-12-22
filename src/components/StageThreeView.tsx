import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Copy,
  Download,
  ExternalLink,
  Grid,
  Lightbulb,
  Maximize2,
  Palette,
  Sparkles,
  Wand2,
} from 'lucide-react';
import {
  FIGMA_CARD_EXAMPLE_IMAGE,
  MissionStage,
} from '../data/missionData';
import { DioramaFrame } from './KnittedDecorations';

interface StageThreeViewProps {
  stage: MissionStage;
  totalStages: number;
  isCompleted: boolean;
  onToggleComplete: (stageId: number) => void;
  onPrev: () => void;
  onNext: () => void;
  onGoHome: () => void;
}

const SECTION_1_STEPS: { num: string; text: string; copyHint?: string }[] = [
  { num: '1', text: 'Открой новую вкладку браузера.' },
  { num: '2', text: 'Зайди в Google или Яндекс.' },
  {
    num: '3',
    text: 'Введи запрос: Figma онлайн.',
    copyHint: 'Figma онлайн',
  },
  { num: '4', text: 'Найди официальный сайт Figma.' },
  {
    num: '5',
    text: 'Открой сайт и войди в свой аккаунт или создай его, если необходимо.',
  },
  { num: '6', text: 'Создай новый дизайн-файл (New design file).' },
];

const SECTION_2_STEPS: string[] = [
  'Создай новый Frame.',
  'Выбери инструмент Frame.',
  'Задай вертикальный размер: 1000 × 1400 px.',
  'Убедись, что получился вертикальный макет.',
  'Это будет рабочая область твоей открытки.',
];

const SECTION_3_STEPS: string[] = [
  'Добавь праздничный фон. Это может быть зимний пейзаж, новогодние огни, снежинки или красивый абстрактный узор.',
  'Найди на компьютере PNG-файл своего персонажа.',
  'Перетащи изображение в Figma или используй команду Place image.',
  'Размести персонажа на открытке.',
  'Измени его размер, если необходимо.',
  'Добавь поздравительную надпись: «С Новым годом!» или придумай собственное поздравление.',
  'Добавь декоративные элементы: звёзды, снежинки, подарки, ёлочные игрушки.',
  'Подбери цвета и шрифты, которые сочетаются между собой.',
  'Распредели элементы так, чтобы открытка выглядела гармонично и не была перегружена.',
];

const SECTION_4_STEPS: string[] = [
  'Посмотри на открытку целиком.',
  'Убедись, что персонаж хорошо виден.',
  'Проверь, что поздравление легко прочитать.',
  'Убедись, что элементы не перекрывают друг друга случайно.',
  'Проверь, что все детали находятся внутри границ макета.',
];

const DESIGNER_TIPS: string[] = [
  'Не используй слишком много разных шрифтов.',
  'Сделай персонажа главным элементом открытки.',
  'Не размещай текст на слишком пёстром фоне.',
  'Оставляй свободное пространство вокруг важных элементов.',
  'Проверяй, чтобы поздравление было хорошо видно.',
];

const GOOGLE_FLOW_STEPS: string[] = [
  'Открой Google Flow.',
  'Создай новый проект.',
  'Найди выбор модели и выбери Nano Banana, если модель доступна в аккаунте.',
  'Выбери режим Image.',
  'Вставь подготовленный промт для создания фона или декора.',
  'Нажми Generate Image.',
  'Дождись результата и скачай готовое изображение на устройство.',
];

const BACKGROUND_IDEAS: { id: string; label: string; sceneDetail: string }[] = [
  {
    id: 'academy',
    label: 'зимняя Академия цифровой магии',
    sceneDetail:
      'сказочный заснеженный двор и тёплые светящиеся окна зимней Академии цифровой магии вдали',
  },
  {
    id: 'city',
    label: 'волшебный зимний город',
    sceneDetail:
      'уютные улочки волшебного зимнего города с огнями фонарей, заснеженными крышами и мягким небом',
  },
  {
    id: 'night',
    label: 'премиальная новогодняя ночь',
    sceneDetail:
      'благородное глубокое ночное небо с мягким золотистым сиянием, искрами и деликатным зимним пейзажем по краям',
  },
  {
    id: 'workshop',
    label: 'уютная мастерская новогодних чудес',
    sceneDetail:
      'тёплый сказочный интерьер уютной мастерской новогодних чудес с мягкими гирляндами и зимним окном по бокам',
  },
];

const PROMPT_DECOR =
  'Создай набор отдельных новогодних декоративных элементов: снежинки, звёзды, маленькие подарки с лентами, еловые ветви, свечи и тёплые огоньки. Расположи все элементы отдельно друг от друга на чистом однотонном светлом фоне без лишних теней, чтобы потом можно было легко удалить фон в PhotoRoom. Высокое качество, детализированная 3D-иллюстрация.';

const BG_CHECKLIST_ITEMS: string[] = [
  'Выбрал идею',
  'Создал фон',
  'Выбрал лучший вариант',
  'Скачал изображение',
];

const DECOR_CHECKLIST_ITEMS: string[] = [
  'Создал декор',
  'Выбрал элементы',
  'Скачал результат',
];

const CHECKLIST_STORAGE_KEY = 'design_lab_stage3_checklist_v1';
const BG_CHECKLIST_STORAGE_KEY = 'design_lab_stage3_bg_checklist_v1';
const DECOR_CHECKLIST_STORAGE_KEY = 'design_lab_stage3_decor_checklist_v1';
const SELECTED_IDEA_STORAGE_KEY = 'design_lab_stage3_bg_idea_v1';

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

export const StageThreeView: React.FC<StageThreeViewProps> = ({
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

  const [selectedIdeaId, setSelectedIdeaId] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(SELECTED_IDEA_STORAGE_KEY);
      if (saved && BACKGROUND_IDEAS.some((idea) => idea.id === saved)) {
        return saved;
      }
    } catch {
      // Ignore storage errors
    }
    return BACKGROUND_IDEAS[0].id;
  });

  const [bgChecklist, setBgChecklist] = useState<boolean[]>(() => {
    try {
      const saved = localStorage.getItem(BG_CHECKLIST_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (
          Array.isArray(parsed) &&
          parsed.length === BG_CHECKLIST_ITEMS.length
        ) {
          return parsed.map(Boolean);
        }
      }
    } catch {
      // Ignore storage errors
    }
    return BG_CHECKLIST_ITEMS.map(() => false);
  });

  const [decorChecklist, setDecorChecklist] = useState<boolean[]>(() => {
    try {
      const saved = localStorage.getItem(DECOR_CHECKLIST_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (
          Array.isArray(parsed) &&
          parsed.length === DECOR_CHECKLIST_ITEMS.length
        ) {
          return parsed.map(Boolean);
        }
      }
    } catch {
      // Ignore storage errors
    }
    return DECOR_CHECKLIST_ITEMS.map(() => false);
  });

  const [tipsOpen, setTipsOpen] = useState(true);
  const [showLayoutGuides, setShowLayoutGuides] = useState(false);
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
      localStorage.setItem(SELECTED_IDEA_STORAGE_KEY, selectedIdeaId);
    } catch {
      // Ignore storage errors
    }
  }, [selectedIdeaId]);

  useEffect(() => {
    try {
      localStorage.setItem(
        BG_CHECKLIST_STORAGE_KEY,
        JSON.stringify(bgChecklist)
      );
    } catch {
      // Ignore storage errors
    }
  }, [bgChecklist]);

  useEffect(() => {
    try {
      localStorage.setItem(
        DECOR_CHECKLIST_STORAGE_KEY,
        JSON.stringify(decorChecklist)
      );
    } catch {
      // Ignore storage errors
    }
  }, [decorChecklist]);

  const toggleChecklistItem = (index: number) => {
    setChecklistState((prev) =>
      prev.map((val, idx) => (idx === index ? !val : val))
    );
  };

  const toggleBgChecklist = (index: number) => {
    setBgChecklist((prev) =>
      prev.map((val, idx) => (idx === index ? !val : val))
    );
  };

  const toggleDecorChecklist = (index: number) => {
    setDecorChecklist((prev) =>
      prev.map((val, idx) => (idx === index ? !val : val))
    );
  };

  const activeIdea =
    BACKGROUND_IDEAS.find((idea) => idea.id === selectedIdeaId) ??
    BACKGROUND_IDEAS[0];

  const promptBackground = `Создай новогодний фон для открытки по теме «${activeIdea.label}»: ${activeIdea.sceneDetail}, в глубоких бирюзовых, бордовых, кремовых и золотых оттенках, мягкие праздничные огни и падающий снег. Обязательно: вертикальный формат 5:7, высокое качество, гармоничная композиция и свободное пространство в центре и сверху для персонажа и поздравительной надписи, без людей и животных в кадре. Стиль: детализированная 3D-иллюстрация с мягким кинематографическим светом.`;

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
      {/* Stage 03 Header & Introduction */}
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
              «Теперь у тебя есть собственный персонаж с прозрачным фоном. Пора
              превратить его в настоящую новогоднюю открытку! Ты выступишь в
              роли дизайнера и соберёшь собственную композицию».
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1 text-xs sm:text-sm font-medium text-[#4b5d5f]">
              {isCompleted ? (
                <span className="inline-flex items-center gap-1.5 text-[#7d1d26] font-semibold">
                  <Check className="w-4 h-4 stroke-[2.5]" />
                  Этап выполнен
                </span>
              ) : (
                <span>
                  Изучи инструкции и подготовь материалы ниже — кнопки перехода в
                  Google Flow и Figma расположены сразу после каждого блока с
                  заданиями.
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

      {/* ТВОРЧЕСКАЯ СТУДИЯ GOOGLE FLOW */}
      <section
        aria-labelledby="google-flow-heading"
        className="rounded-2xl academy-surface-teal diorama-showcase-frame p-6 sm:p-8 text-[#fcfbf8] space-y-6"
      >
        <div className="space-y-2 max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#dfaf48]">
            <Wand2 className="w-4 h-4" />
            <span>Подготовка материалов к открытке</span>
          </div>
          <h2
            id="google-flow-heading"
            className="font-display text-2xl sm:text-3xl font-bold text-[#fcfbf8] leading-tight"
          >
            ТВОРЧЕСКАЯ СТУДИЯ GOOGLE FLOW
          </h2>
          <p className="text-sm sm:text-base text-[#f6efe4]/90 leading-relaxed">
            Перед сборкой открытки в Figma создай собственный новогодний фон и
            отдельные декоративные элементы с помощью Google Flow. Сначала
            прочитай шаги и скопируй нужные промты — кнопка запуска появится
            сразу под заданиями.
          </p>
        </div>

        {/* Пошаговая инструкция для детей */}
        <div className="rounded-xl bg-[#092628]/75 border border-[#dfaf48]/25 p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-base sm:text-lg font-bold text-[#dfaf48]">
              Инструкция для работы в Google Flow
            </h3>
            <span className="text-xs text-[#efe5d5]/80">7 шагов</span>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {GOOGLE_FLOW_STEPS.map((text, idx) => (
              <li
                key={text}
                className="flex items-start gap-3 text-sm text-[#f6efe4]/95 leading-relaxed rounded-lg bg-[#0e383a]/65 border border-[#dfaf48]/15 p-3.5"
              >
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-[#164e52] text-[#dfaf48] font-mono-num text-xs font-bold shrink-0 mt-0.5">
                  0{idx + 1}
                </span>
                <span>{text}</span>
              </li>
            ))}
          </ol>

          <p className="text-xs text-[#efe5d5]/80 leading-relaxed pt-1">
            Обрати внимание: названия кнопок и разделов интерфейса могут со
            временем обновляться, а доступность модели Nano Banana зависит от
            настроек конкретного аккаунта.
          </p>
        </div>

        {/* ЗАДАНИЕ 1. СОЗДАЙ НОВОГОДНИЙ ФОН & ЗАДАНИЕ 2. СОЗДАЙ ДЕКОР */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* ЗАДАНИЕ 1. СОЗДАЙ НОВОГОДНИЙ ФОН */}
          <div className="rounded-2xl bg-[#fcfbf8] text-[#132527] p-5 sm:p-6 flex flex-col justify-between gap-5 border border-[#dfaf48]/45">
            <div className="space-y-4">
              <div>
                <span className="font-mono-num text-xs font-bold text-[#7d1d26] uppercase tracking-wide">
                  Задание 1
                </span>
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#0b2e30] mt-1">
                  СОЗДАЙ НОВОГОДНИЙ ФОН
                </h3>
                <p className="text-sm text-[#4b5d5f] leading-relaxed mt-1.5">
                  Фон создаёт атмосферу всей открытки. Выбери подходящую идею,
                  сгенерируй вертикальную сцену со свободным местом для героя и
                  текста и сохрани лучший вариант.
                </p>
              </div>

              {/* 4 идеи для выбора */}
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-wide text-[#0e383a]">
                  Выбери одну из четырёх идей:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {BACKGROUND_IDEAS.map((idea) => {
                    const active = idea.id === activeIdea.id;
                    return (
                      <button
                        key={idea.id}
                        type="button"
                        onClick={() => setSelectedIdeaId(idea.id)}
                        className={`text-left px-3 py-2.5 rounded-xl text-xs font-semibold border transition-colors ${
                          active
                            ? 'bg-[#0e383a] text-[#fcfbf8] border-[#0e383a]'
                            : 'bg-[#f6efe4] text-[#132527] border-[#c99737]/35 hover:border-[#0e383a]/50'
                        }`}
                      >
                        {idea.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Готовый промт для фона */}
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#0b2e30]">
                    Готовый промт для фона:
                  </span>
                  <span className="font-mono-num text-[11px] font-semibold text-[#7d1d26]">
                    Формат 5:7
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#132527] leading-relaxed bg-[#f6efe4] rounded-xl p-3.5 border border-[#c99737]/30">
                  {promptBackground}
                </p>
                <button
                  type="button"
                  onClick={() => handleCopy(promptBackground, 'gf-bg')}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs sm:text-sm font-bold tracking-wide academy-btn-primary"
                >
                  {copiedId === 'gf-bg' ? (
                    <>
                      <Check className="w-4 h-4 stroke-[2.5]" />
                      <span>ПРОМТ СКОПИРОВАН!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>СКОПИРОВАТЬ ПРОМТ</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Чек-лист Задания 1 */}
            <div className="pt-3 border-t border-[#0e383a]/12 space-y-2.5">
              <div className="flex items-center justify-between text-xs font-bold text-[#0b2e30]">
                <span>Чек-лист задания 1</span>
                <span className="font-mono-num text-[#0e383a]">
                  {bgChecklist.filter(Boolean).length} / {BG_CHECKLIST_ITEMS.length}
                </span>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {BG_CHECKLIST_ITEMS.map((item, idx) => {
                  const checked = bgChecklist[idx];
                  return (
                    <li key={item}>
                      <label
                        className={`flex items-center gap-2.5 p-2.5 rounded-lg border cursor-pointer transition-colors select-none ${
                          checked
                            ? 'bg-[#f6efe4] border-[#c99737]'
                            : 'bg-white border-[#0e383a]/15 hover:border-[#0e383a]/40'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleBgChecklist(idx)}
                          className="sr-only"
                        />
                        <span
                          aria-hidden="true"
                          className={`w-5 h-5 rounded flex items-center justify-center border-2 transition-colors shrink-0 ${
                            checked
                              ? 'bg-[#0e383a] border-[#0e383a] text-[#fcfbf8]'
                              : 'bg-[#fcfbf8] border-[#0e383a]/35'
                          }`}
                        >
                          {checked && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                        </span>
                        <span className="text-xs font-semibold text-[#132527]">
                          {item}
                        </span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* ЗАДАНИЕ 2. СОЗДАЙ ДЕКОР */}
          <div className="rounded-2xl bg-[#fcfbf8] text-[#132527] p-5 sm:p-6 flex flex-col justify-between gap-5 border border-[#dfaf48]/45">
            <div className="space-y-4">
              <div>
                <span className="font-mono-num text-xs font-bold text-[#0e383a] uppercase tracking-wide">
                  Задание 2
                </span>
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#0b2e30] mt-1">
                  СОЗДАЙ ДЕКОР
                </h3>
                <p className="text-sm text-[#4b5d5f] leading-relaxed mt-1.5">
                  Декор генерируется <strong className="text-[#132527]">отдельно от фона</strong>, чтобы в Figma можно было свободно двигать, менять размер и украшать композицию вокруг героя.
                </p>
              </div>

              <div className="rounded-xl bg-[#f6efe4]/80 border border-[#c99737]/30 p-3.5 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-bold text-[#0b2e30]">
                  <Palette className="w-4 h-4 text-[#7d1d26]" />
                  <span>Примеры декоративных элементов:</span>
                </div>
                <p className="text-xs sm:text-sm text-[#132527] font-medium">
                  снежинки, звёзды, подарки, еловые ветви, свечи, огоньки.
                </p>
              </div>

              {/* Отдельный готовый промт для декора */}
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#0b2e30]">
                    Готовый промт для декора:
                  </span>
                  <span className="text-[11px] font-semibold text-[#0e383a]">
                    Однотонный фон для PhotoRoom
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#132527] leading-relaxed bg-[#f6efe4] rounded-xl p-3.5 border border-[#c99737]/30">
                  {PROMPT_DECOR}
                </p>
                <button
                  type="button"
                  onClick={() => handleCopy(PROMPT_DECOR, 'gf-decor')}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs sm:text-sm font-bold tracking-wide academy-btn-primary"
                >
                  {copiedId === 'gf-decor' ? (
                    <>
                      <Check className="w-4 h-4 stroke-[2.5]" />
                      <span>ПРОМТ СКОПИРОВАН!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>СКОПИРОВАТЬ ПРОМТ</span>
                    </>
                  )}
                </button>
              </div>

              <div className="rounded-lg bg-[#0e383a]/8 border border-[#0e383a]/20 p-3 flex items-start gap-2.5">
                <Download className="w-4 h-4 text-[#0e383a] shrink-0 mt-0.5" />
                <p className="text-xs text-[#132527] leading-relaxed">
                  Сохрани картинку с декором на устройство — однотонный фон легко
                  удалить в PhotoRoom, если захочешь вырезать отдельные детали.
                </p>
              </div>
            </div>

            {/* Чек-лист Задания 2 */}
            <div className="pt-3 border-t border-[#0e383a]/12 space-y-2.5">
              <div className="flex items-center justify-between text-xs font-bold text-[#0b2e30]">
                <span>Чек-лист задания 2</span>
                <span className="font-mono-num text-[#0e383a]">
                  {decorChecklist.filter(Boolean).length} /{' '}
                  {DECOR_CHECKLIST_ITEMS.length}
                </span>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {DECOR_CHECKLIST_ITEMS.map((item, idx) => {
                  const checked = decorChecklist[idx];
                  return (
                    <li key={item}>
                      <label
                        className={`flex items-center gap-2 p-2.5 rounded-lg border cursor-pointer transition-colors select-none h-full ${
                          checked
                            ? 'bg-[#f6efe4] border-[#c99737]'
                            : 'bg-white border-[#0e383a]/15 hover:border-[#0e383a]/40'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleDecorChecklist(idx)}
                          className="sr-only"
                        />
                        <span
                          aria-hidden="true"
                          className={`w-5 h-5 rounded flex items-center justify-center border-2 transition-colors shrink-0 ${
                            checked
                              ? 'bg-[#0e383a] border-[#0e383a] text-[#fcfbf8]'
                              : 'bg-[#fcfbf8] border-[#0e383a]/35'
                          }`}
                        >
                          {checked && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                        </span>
                        <span className="text-xs font-semibold text-[#132527]">
                          {item}
                        </span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>

        {/* Prominent Google Flow Launch Callout: After 7-step instructions and both prompt tasks */}
        <div className="rounded-xl bg-[#092628]/85 border border-[#dfaf48]/40 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-[#dfaf48]">
              Запуск Google Flow
            </p>
            <h3 className="font-display text-lg sm:text-xl font-bold text-[#fcfbf8]">
              Ты готов? Тогда отправляйся создавать фон и декор!
            </h3>
            <p className="text-sm text-[#f6efe4]/85 leading-relaxed">
              Скопируй нужный промт выше, открой Google Flow в новой вкладке и
              скачай готовые изображения на своё устройство.
            </p>
          </div>

          <a
            href="https://labs.google/fx/tools/flow"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl text-sm sm:text-base font-bold tracking-wide bg-[#dfaf48] text-[#092628] hover:bg-[#eab956] transition-colors whitespace-nowrap shrink-0 self-start lg:self-center shadow-lg"
          >
            <span>ОТКРЫТЬ GOOGLE FLOW</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* ПОСЛЕ GOOGLE FLOW — ПЕРЕХОД К РАБОТЕ В FIGMA */}
      <section
        aria-labelledby="figma-transition-heading"
        className="storybook-card-cream rounded-2xl p-6 sm:p-8 space-y-3"
      >
        <p className="text-xs font-bold uppercase tracking-wider text-[#7d1d26]">
          После Google Flow
        </p>
        <h2
          id="figma-transition-heading"
          className="font-display text-xl sm:text-2xl font-bold academy-title-dark"
        >
          ПЕРЕХОД В FIGMA
        </h2>
        <p className="text-sm sm:text-base text-[#132527] leading-relaxed max-w-3xl">
          Теперь изучи разделы 01–05 ниже: узнай, как создать макет открытки
          1000 × 1400 px, собрать композицию и проверить дизайн. Сразу после
          инструкции тебя ждёт кнопка перехода в Figma, куда ты импортируешь:
        </p>
        <ul className="space-y-1.5 text-sm text-[#132527] font-medium">
          <li className="flex items-center gap-2">
            <span aria-hidden="true" className="text-[#7d1d26] font-bold">·</span>
            <span>созданный фон;</span>
          </li>
          <li className="flex items-center gap-2">
            <span aria-hidden="true" className="text-[#7d1d26] font-bold">·</span>
            <span>своего персонажа, подготовленного на предыдущих этапах;</span>
          </li>
          <li className="flex items-center gap-2">
            <span aria-hidden="true" className="text-[#7d1d26] font-bold">·</span>
            <span>декоративные элементы.</span>
          </li>
        </ul>
      </section>

      {/* SECTION 1 & SECTION 2: ОТКРОЙ FIGMA + СОЗДАЙ ФОРМАТ ОТКРЫТКИ */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* SECTION 1. ОТКРОЙ FIGMA */}
        <section className="lg:col-span-7 storybook-card-snow rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <div>
              <p className="text-xs font-semibold text-[#7d1d26] uppercase tracking-wide mb-1">
                Раздел 01
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-bold academy-title-dark">
                ОТКРОЙ FIGMA
              </h2>
            </div>

            <ol className="space-y-3">
              {SECTION_1_STEPS.map((step) => (
                <li
                  key={step.num}
                  className="rounded-xl bg-[#f6efe4]/70 border border-[#c99737]/25 p-3.5 sm:p-4 flex items-start gap-3.5"
                >
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg academy-surface-teal text-[#dfaf48] font-mono-num text-xs font-bold shrink-0 mt-0.5">
                    0{step.num}
                  </span>
                  <div className="flex-1 space-y-2">
                    <p className="text-sm text-[#132527] font-medium leading-relaxed">
                      {step.text}
                    </p>
                    {step.copyHint && (
                      <button
                        type="button"
                        onClick={() => handleCopy(step.copyHint!, 'figma-query')}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-white text-[#0e383a] border border-[#0e383a]/20 hover:border-[#0e383a] transition-colors"
                      >
                        {copiedId === 'figma-query' ? (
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
        </section>

        {/* SECTION 2. СОЗДАЙ ФОРМАТ ОТКРЫТКИ */}
        <section className="lg:col-span-5 storybook-card-snow rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <div>
              <p className="text-xs font-semibold text-[#7d1d26] uppercase tracking-wide mb-1">
                Раздел 02
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-bold academy-title-dark">
                СОЗДАЙ ФОРМАТ ОТКРЫТКИ
              </h2>
            </div>

            <ol className="space-y-2.5">
              {SECTION_2_STEPS.map((text, idx) => (
                <li
                  key={text}
                  className="flex items-start gap-3 text-sm text-[#132527] leading-relaxed"
                >
                  <span className="font-mono-num text-xs font-bold text-[#7d1d26] pt-0.5 shrink-0">
                    0{idx + 1}.
                  </span>
                  <span className="font-medium">{text}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Vertical 1000 x 1400 px Frame Diagram */}
          <div className="rounded-xl academy-surface-teal p-5 text-[#fcfbf8] border border-[#dfaf48]/35 space-y-3">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#dfaf48]">
                <Maximize2 className="w-3.5 h-3.5" />
                Вертикальный Frame
              </span>
              <span className="font-mono-num font-bold text-[#fcfbf8]">
                1000 × 1400 px
              </span>
            </div>

            <div className="flex items-center justify-center py-2">
              <div className="w-24 aspect-[10/14] rounded-lg border-2 border-dashed border-[#dfaf48]/80 bg-[#092628]/70 flex flex-col items-center justify-center text-center p-2">
                <span className="font-mono-num text-xs font-bold text-[#dfaf48]">
                  W: 1000
                </span>
                <span className="text-[11px] text-[#efe5d5] my-0.5">×</span>
                <span className="font-mono-num text-xs font-bold text-[#dfaf48]">
                  H: 1400
                </span>
              </div>
            </div>

            <div className="flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => handleCopy('1000', 'width')}
                className="px-3 py-1.5 rounded-lg text-xs font-mono-num font-semibold bg-[#092628] text-[#efe5d5] border border-[#dfaf48]/35 hover:border-[#dfaf48] transition-colors"
              >
                {copiedId === 'width' ? 'Скопировано: 1000' : 'Копировать W: 1000'}
              </button>
              <button
                type="button"
                onClick={() => handleCopy('1400', 'height')}
                className="px-3 py-1.5 rounded-lg text-xs font-mono-num font-semibold bg-[#092628] text-[#efe5d5] border border-[#dfaf48]/35 hover:border-[#dfaf48] transition-colors"
              >
                {copiedId === 'height' ? 'Скопировано: 1400' : 'Копировать H: 1400'}
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* SECTION 3. СОБЕРИ КОМПОЗИЦИЮ */}
      <section className="storybook-card-snow rounded-2xl p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-[#7d1d26] uppercase tracking-wide mb-1">
              Раздел 03
            </p>
            <h2 className="font-display text-xl sm:text-2xl font-bold academy-title-dark">
              СОБЕРИ КОМПОЗИЦИЮ
            </h2>
          </div>

          <button
            type="button"
            onClick={() => handleCopy('С Новым годом!', 'greeting')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#f6efe4] text-[#0b2e30] border border-[#c99737]/40 hover:bg-[#efe5d5] transition-colors whitespace-nowrap"
          >
            {copiedId === 'greeting' ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#7d1d26]" />
                <span>Скопировано: С Новым годом!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Скопировать фразу «С Новым годом!»</span>
              </>
            )}
          </button>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {SECTION_3_STEPS.map((text, idx) => (
            <li
              key={text}
              className="rounded-xl bg-[#f6efe4]/70 border border-[#c99737]/25 p-4 flex items-start gap-3"
            >
              <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg academy-surface-teal text-[#dfaf48] font-mono-num text-xs font-bold shrink-0 mt-0.5">
                0{idx + 1}
              </span>
              <p className="text-sm text-[#132527] leading-relaxed font-medium">
                {text}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* SECTION 4. ПРОВЕРЬ СВОЙ ДИЗАЙН + Visual Greeting Card Example */}
      <section className="storybook-card-snow rounded-2xl p-6 sm:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div>
              <p className="text-xs font-semibold text-[#7d1d26] uppercase tracking-wide mb-1">
                Раздел 04
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-bold academy-title-dark">
                ПРОВЕРЬ СВОЙ ДИЗАЙН
              </h2>
              <p className="text-sm text-[#4b5d5f] mt-1">
                Перед тем как сохранить открытку, оцени макет глазами зрителя.
              </p>
            </div>

            <ol className="space-y-3">
              {SECTION_4_STEPS.map((text, idx) => (
                <li
                  key={text}
                  className="rounded-xl bg-[#f6efe4]/70 border border-[#c99737]/25 p-4 flex items-start gap-3.5"
                >
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[#7d1d26] text-[#fcfbf8] font-mono-num text-xs font-bold shrink-0 mt-0.5">
                    0{idx + 1}
                  </span>
                  <p className="text-sm sm:text-base text-[#132527] font-medium leading-relaxed">
                    {text}
                  </p>
                </li>
              ))}
            </ol>

            {/* Toggle layout guides on the example card */}
            <div className="pt-1">
              <button
                type="button"
                onClick={() => setShowLayoutGuides((prev) => !prev)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold academy-btn-secondary"
              >
                <Grid className="w-4 h-4 text-[#0e383a]" />
                <span>
                  {showLayoutGuides
                    ? 'Скрыть направляющие сетки на примере'
                    : 'Показать направляющие сетки на примере'}
                </span>
              </button>
            </div>
          </div>

          {/* Visual Example: Premium Vertical New Year Greeting Card */}
          <div className="lg:col-span-6 flex flex-col items-center">
            <div className="w-full max-w-[380px] space-y-3">
              <div className="flex items-center justify-between text-xs font-semibold text-[#4b5d5f]">
                <span>Пример готовой открытки</span>
                <span className="font-mono-num text-[#0e383a]">1000 × 1400 px</span>
              </div>

              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl diorama-showcase-frame bg-[#092628]">
                <img
                  src={FIGMA_CARD_EXAMPLE_IMAGE}
                  alt="Пример новогодней открытки 1000 на 1400 пикселей с 3D вязаным оленёнком на фоне звёздного зимнего неба, еловых веток и подарков"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />

                {/* Top gradient scrim for crisp Russian HTML greeting typography */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-2/5 bg-gradient-to-b from-[#092628]/80 via-[#092628]/35 to-transparent"
                />

                {/* Crisp HTML Greeting Typography */}
                <div className="absolute inset-x-0 top-0 p-6 sm:p-7 text-center">
                  <p className="text-[11px] font-medium tracking-[0.18em] text-[#dfaf48] uppercase mb-1.5">
                    Счастливого праздника
                  </p>
                  <p className="font-display text-2xl sm:text-[1.65rem] font-extrabold text-[#fcfbf8] leading-tight drop-shadow-[0_4px_12px_rgba(4,18,19,0.75)]">
                    С Новым годом!
                  </p>
                  <p className="text-xs sm:text-sm text-[#f6efe4]/90 mt-1.5">
                    Тепла, уюта и цифровой магии
                  </p>
                </div>

                {/* Optional Figma Safe-Margin Guide Overlay */}
                {showLayoutGuides && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-5 rounded-lg border-2 border-dashed border-[#dfaf48]/85 flex flex-col justify-between p-2"
                  >
                    <span className="self-start px-1.5 py-0.5 rounded bg-[#092628]/85 text-[10px] font-mono-num text-[#dfaf48]">
                      Безопасный отступ 48 px
                    </span>
                    <div className="w-full border-t border-dashed border-[#dfaf48]/50" />
                    <span className="self-end px-1.5 py-0.5 rounded bg-[#092628]/85 text-[10px] font-mono-num text-[#dfaf48]">
                      Герой в центре внимания
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5. ПОЛЕЗНЫЕ СОВЕТЫ ДИЗАЙНЕРА (Collapsible Tips Panel) */}
      <section className="storybook-card-cream rounded-2xl overflow-hidden">
        <button
          type="button"
          onClick={() => setTipsOpen((prev) => !prev)}
          aria-expanded={tipsOpen}
          className="w-full px-6 py-5 sm:px-8 flex items-center justify-between gap-4 text-left hover:bg-[#efe5d5]/50 transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0e383a]"
        >
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl academy-surface-teal text-[#dfaf48] flex items-center justify-center shrink-0">
              <Lightbulb className="w-4 h-4" />
            </span>
            <div>
              <p className="text-[11px] font-semibold text-[#7d1d26] uppercase tracking-wider">
                Раздел 05
              </p>
              <h2 className="font-display text-lg sm:text-xl font-bold academy-title-dark">
                ПОЛЕЗНЫЕ СОВЕТЫ ДИЗАЙНЕРА
              </h2>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0e383a] shrink-0">
            <span>{tipsOpen ? 'Свернуть' : 'Открыть'}</span>
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-200 ${
                tipsOpen ? 'rotate-180' : ''
              }`}
            />
          </span>
        </button>

        {tipsOpen && (
          <div className="px-6 pb-6 sm:px-8 sm:pb-8 pt-2 border-t border-[#c99737]/25">
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-3">
              {DESIGNER_TIPS.map((tip) => (
                <li
                  key={tip}
                  className="rounded-xl bg-white border border-[#c99737]/30 p-4 flex items-start gap-3"
                >
                  <Sparkles className="w-4 h-4 text-[#c99737] shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-[#132527] leading-relaxed">
                    {tip}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* Prominent Figma Launch Callout: Only AFTER all Figma instructions & tips */}
      <section
        aria-labelledby="stage3-figma-launch-heading"
        className="rounded-2xl academy-surface-teal diorama-showcase-frame p-6 sm:p-8 text-[#fcfbf8] flex flex-col lg:flex-row lg:items-center justify-between gap-6"
      >
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#dfaf48]">
            Практика в Figma
          </p>
          <h2
            id="stage3-figma-launch-heading"
            className="font-display text-xl sm:text-2xl font-bold text-[#fcfbf8]"
          >
            Ты готов собрать открытку? Тогда открывай Figma!
          </h2>
          <p className="text-sm sm:text-base text-[#f6efe4]/90 leading-relaxed">
            Все шаги от формата 1000 × 1400 px до композиции и проверки
            пройдены. Открой Figma в новой вкладке и собери свою новогоднюю
            открытку.
          </p>
        </div>

        <a
          href="https://www.figma.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl text-sm sm:text-base font-bold tracking-wide bg-[#dfaf48] text-[#092628] hover:bg-[#eab956] transition-colors whitespace-nowrap shrink-0 self-start lg:self-center shadow-lg"
        >
          <span>ОТКРЫТЬ FIGMA</span>
          <ExternalLink className="w-4 h-4" />
        </a>
      </section>

      {/* Checklist + Stage Completion Checkbox + Navigation */}
      <section className="storybook-card-snow rounded-2xl p-6 sm:p-8 space-y-6">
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
                  ? 'Отлично! Этап 03 отмечен в маршруте миссии.'
                  : allChecklistDone
                    ? 'Все пункты чек-листа готовы — отметь этап выполненным!'
                    : 'Поставь галочку, когда открытка в Figma будет готова.'}
              </span>
            </div>
          </label>
        </div>

        {/* Navigation Buttons: НАЗАД К УДАЛЕНИЮ ФОНА and СЛЕДУЮЩИЙ ЭТАП */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            type="button"
            onClick={onPrev}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold tracking-wide academy-btn-secondary whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>НАЗАД К УДАЛЕНИЮ ФОНА</span>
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
