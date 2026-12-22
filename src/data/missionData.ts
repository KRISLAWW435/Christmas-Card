import dioramaAcademyHeroImg from '../assets/images/diorama_academy_hero_1797952716039.jpg';
import dioramaFinaleCelebrationImg from '../assets/images/diorama_finale_celebration_1797952719341.jpg';
import dioramaStageDesignFigmaImg from '../assets/images/diorama_stage_design_figma_1797952719195.jpg';
import dioramaStageHeroImg from '../assets/images/diorama_stage_hero_leonardo_1797952717035.jpg';
import dioramaStagePresentationImg from '../assets/images/diorama_stage_presentation_1797952718576.jpg';
import figmaCardExampleImg from '../assets/images/figma_card_example_1797953275407.jpg';
import knittedKiberonCoinImg from '../assets/images/knitted_kiberon_coin_1797956183254.jpg';
import photoroomAfterHeroImg from '../assets/images/photoroom_after_hero_1797953122522.jpg';
import photoroomBeforeHeroImg from '../assets/images/photoroom_before_hero_1797953124423.jpg';
import photoroomDioramaSeparationImg from '../assets/images/photoroom_diorama_separation_1797953124036.jpg';
import resultExampleCharacterImg from '../assets/images/result_example_knitted_character_1797952912296.jpg';
import stage4ExportCardImg from '../assets/images/stage4_export_card_1797953442558.jpg';

export interface MissionStage {
  id: number;
  code: string;
  shortNavLabel: string;
  title: string;
  tool: string;
  headlineSummary: string;
  imageSrc: string;
  imageAlt: string;
  checkboxLabel: string;
  nextButtonLabel: string;
  prepTipTitle: string;
  prepTipText: string;
  instructions: {
    stepNumber: string;
    heading: string;
    description: string;
  }[];
  studioChecklist: string[];
}

export const HERO_BANNER_IMAGE = dioramaAcademyHeroImg;
export const FINALE_GIFT_IMAGE = dioramaFinaleCelebrationImg;
export const RESULT_EXAMPLE_CHARACTER_IMAGE = resultExampleCharacterImg;
export const PHOTOROOM_BEFORE_IMAGE = photoroomBeforeHeroImg;
export const PHOTOROOM_AFTER_IMAGE = photoroomAfterHeroImg;
export const FIGMA_CARD_EXAMPLE_IMAGE = figmaCardExampleImg;
export const STAGE4_EXPORT_CARD_IMAGE = stage4ExportCardImg;
export const KIBERON_COIN_IMAGE = knittedKiberonCoinImg;

export const MISSION_STAGES: MissionStage[] = [
  {
    id: 1,
    code: '01',
    shortNavLabel: '01 Герой',
    title: 'СОЗДАЙ СВОЕГО ГЕРОЯ',
    tool: 'Google Flow · Nano Banana',
    headlineSummary:
      'Всё начинается с идеи! Сегодня ты создашь собственного новогоднего персонажа с помощью искусственного интеллекта.',
    imageSrc: dioramaStageHeroImg,
    imageAlt:
      'Миниатюрная 3D-диорама: вязаный лисёнок рядом со светящимся мини-ноутбуком и золотыми звёздами под вязаной ёлкой',
    checkboxLabel: 'Этап 01 выполнен: герой создан и сохранён',
    nextButtonLabel: 'ПЕРЕЙТИ К ЭТАПУ «УДАЛИ ФОН» (PhotoRoom)',
    prepTipTitle: 'Важное правило этапа',
    prepTipText:
      'Не закрывай Google Flow, пока не скачаешь понравившееся изображение на своё устройство.',
    instructions: [
      {
        stepNumber: '01',
        heading: 'Открой Google Flow',
        description:
          'Нажми кнопку «ОТКРЫТЬ GOOGLE FLOW» и войди в свой аккаунт при необходимости.',
      },
      {
        stepNumber: '02',
        heading: 'Создай новый проект и выбери Nano Banana',
        description:
          'Создай проект, выбери модель Nano Banana (если она доступна в аккаунте) и режим Image.',
      },
      {
        stepNumber: '03',
        heading: 'Сгенерируй и скачай героя',
        description:
          'Вставь промт, нажми Generate Image, выбери лучший результат и скачай изображение на устройство.',
      },
    ],
    studioChecklist: [
      'Я создал своего персонажа.',
      'Я выбрал лучший вариант.',
      'Я сохранил изображение на устройство.',
    ],
  },
  {
    id: 2,
    code: '02',
    shortNavLabel: '02 Фон',
    title: 'УДАЛИ ФОН У СВОЕГО ГЕРОЯ',
    tool: 'PhotoRoom',
    headlineSummary:
      'Твой герой уже создан! Теперь нужно подготовить его к размещению на новогодней открытке. Для этого мы уберём лишний фон и сохраним персонажа отдельно.',
    imageSrc: photoroomDioramaSeparationImg,
    imageAlt:
      'Миниатюрная 3D-диорама: вязаный лисёнок выходит из зимней рамки на светящийся подиум рядом с вязаным планшетом и волшебной палочкой',
    checkboxLabel: 'Этап 02 выполнен: фон удалён и PNG сохранён',
    nextButtonLabel: 'СЛЕДУЮЩИЙ ЭТАП',
    prepTipTitle: 'Напоминание',
    prepTipText:
      'Запомни, где сохранил PNG-файл. Он понадобится на следующем этапе!',
    instructions: [
      {
        stepNumber: '01',
        heading: 'Открой инструмент Background Remover',
        description:
          'Найди официальный сайт PhotoRoom и выбери инструмент удаления фона.',
      },
      {
        stepNumber: '02',
        heading: 'Загрузи изображение и проверь контуры',
        description:
          'Дождись автоматической обработки и проверь, чтобы все детали героя остались на месте.',
      },
      {
        stepNumber: '03',
        heading: 'Сохрани файл в формате PNG',
        description:
          'Скачай вырезанного персонажа на прозрачном фоне и запомни папку сохранения.',
      },
    ],
    studioChecklist: [
      'Я нашёл PhotoRoom.',
      'Я загрузил изображение своего героя.',
      'Фон удалён.',
      'Я проверил результат.',
      'Я сохранил PNG на компьютер.',
    ],
  },
  {
    id: 3,
    code: '03',
    shortNavLabel: '03 Дизайн',
    title: 'СОЗДАЙ ДИЗАЙН ОТКРЫТКИ',
    tool: 'Figma',
    headlineSummary:
      'Теперь у тебя есть собственный персонаж с прозрачным фоном. Пора превратить его в настоящую новогоднюю открытку! Ты выступишь в роли дизайнера и соберёшь собственную композицию.',
    imageSrc: dioramaStageDesignFigmaImg,
    imageAlt:
      'Миниатюрная 3D-диорама: два вязаных героя собирают композицию открытки с ёлочкой, оленём и мини-ноутбуком',
    checkboxLabel: 'Этап 03 выполнен: дизайн открытки создан в Figma',
    nextButtonLabel: 'СЛЕДУЮЩИЙ ЭТАП',
    prepTipTitle: 'Формат открытки',
    prepTipText:
      'Вертикальный Frame размером 1000 × 1400 px в Figma идеально подходит для поздравительной открытки.',
    instructions: [
      {
        stepNumber: '01',
        heading: 'Открой Figma и создай дизайн-файл',
        description:
          'Зайди на сайт figma.com и нажми New design file.',
      },
      {
        stepNumber: '02',
        heading: 'Задай вертикальный Frame 1000 × 1400 px',
        description:
          'Выбери инструмент Frame и настрой ширину 1000 и высоту 1400.',
      },
      {
        stepNumber: '03',
        heading: 'Собери и проверь композицию',
        description:
          'Добавь фон, импортируй PNG-героя, добавь поздравление и декор.',
      },
    ],
    studioChecklist: [
      'Я создал вертикальный макет 1000 × 1400 px.',
      'Я добавил праздничный фон.',
      'Я импортировал своего персонажа.',
      'Я добавил поздравление.',
      'Я украсил открытку.',
      'Я проверил композицию.',
    ],
  },
  {
    id: 4,
    code: '04',
    shortNavLabel: '04 Показ',
    title: 'СОХРАНИ И ПРЕДСТАВЬ СВОЮ ОТКРЫТКУ',
    tool: 'Final presentation',
    headlineSummary:
      'Ты почти у цели! Твоя открытка готова. Осталось проверить детали, правильно сохранить результат и представить свою работу.',
    imageSrc: dioramaStagePresentationImg,
    imageAlt:
      'Миниатюрная 3D-диорама: вязаный полярный мишка представляет готовую новогоднюю открытку на мольберте среди подарков',
    checkboxLabel: 'Этап 04 выполнен: открытка сохранена и готова к показу',
    nextButtonLabel: 'Я ЗАВЕРШИЛ МИССИЮ!',
    prepTipTitle: 'Показ результата',
    prepTipText:
      'Подготовь сохранённую открытку, чтобы показать её тьютору и другим участникам лаборатории.',
    instructions: [
      {
        stepNumber: '01',
        heading: 'Проведи финальную проверку',
        description:
          'Убедись, что персонаж заметен, поздравление легко читается и все детали в рамках макета.',
      },
      {
        stepNumber: '02',
        heading: 'Экспортируй открытку в PNG',
        description:
          'Выдели макет в Figma, открой раздел Export и сохрани файл my_new_year_card.png.',
      },
      {
        stepNumber: '03',
        heading: 'Подготовь короткий рассказ',
        description:
          'Ответь на 6 вопросов о своей идее, персонаже и использованных инструментах.',
      },
    ],
    studioChecklist: [
      'Я проверил открытку.',
      'Я сохранил её в PNG.',
      'Я подготовил рассказ о своей работе.',
      'Я готов представить результат.',
    ],
  },
];
