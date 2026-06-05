export type Language = 'ru' | 'kk'

export const translations = {
  ru: {
    title: 'Викторина',
    subtitle: 'Загрузите вопросы и проверьте свои знания!',
    uploadTab: 'Загрузить файл',
    pasteTab: 'Вставить текст',
    uploadTitle: 'Загрузите файл с вопросами',
    uploadDescription: 'Поддерживаемые форматы: .txt, .json, .csv',
    dropzone: 'Перетащите файл сюда или нажмите для выбора',
    pasteTitle: 'Вставьте текст с вопросами',
    pastePlaceholder: `Вопрос: Столица Казахстана?
Ответы:
* Алматы
* Астана
* Шымкент
* Караганда
Правильный: Астана

Вопрос: Какой цвет неба?
Ответы:
* Красный
* Зеленый
* Синий
* Желтый
Правильный: Синий`,
    startQuiz: 'Начать тест',
    question: 'Вопрос',
    of: 'из',
    score: 'Баллы',
    correct: 'Правильно!',
    incorrect: 'Неправильно!',
    results: 'Результаты',
    yourScore: 'Ваш результат',
    correctAnswers: 'Правильных ответов',
    percentage: 'Процент правильности',
    tryAgain: 'Пройти еще раз',
    newQuiz: 'Новый тест',
    lightTheme: 'Светлая тема',
    darkTheme: 'Темная тема',
    noQuestions: 'Не удалось распознать вопросы. Проверьте формат.',
    excellent: 'Отлично!',
    good: 'Хорошо!',
    needsWork: 'Можно лучше!',
  },
  kk: {
    title: 'Викторина',
    subtitle: 'Сұрақтарды жүктеп, біліміңізді тексеріңіз!',
    uploadTab: 'Файл жүктеу',
    pasteTab: 'Мәтін қою',
    uploadTitle: 'Сұрақтары бар файлды жүктеңіз',
    uploadDescription: 'Қолдау көрсетілетін форматтар: .txt, .json, .csv',
    dropzone: 'Файлды осында сүйреңіз немесе таңдау үшін басыңыз',
    pasteTitle: 'Сұрақтары бар мәтінді қойыңыз',
    pastePlaceholder: `Сұрақ: Қазақстанның астанасы?
Жауаптар:
* Алматы
* Астана
* Шымкент
* Қарағанды
Дұрыс: Астана

Сұрақ: Аспанның түсі қандай?
Жауаптар:
* Қызыл
* Жасыл
* Көк
* Сары
Дұрыс: Көк`,
    startQuiz: 'Тестті бастау',
    question: 'Сұрақ',
    of: '/',
    score: 'Ұпай',
    correct: 'Дұрыс!',
    incorrect: 'Қате!',
    results: 'Нәтижелер',
    yourScore: 'Сіздің нәтижеңіз',
    correctAnswers: 'Дұрыс жауаптар',
    percentage: 'Дұрыстық пайызы',
    tryAgain: 'Қайта өту',
    newQuiz: 'Жаңа тест',
    lightTheme: 'Жарық тақырып',
    darkTheme: 'Қараңғы тақырып',
    noQuestions: 'Сұрақтарды тану мүмкін болмады. Форматты тексеріңіз.',
    excellent: 'Керемет!',
    good: 'Жақсы!',
    needsWork: 'Жақсарту керек!',
  },
} as const

export type TranslationKey = keyof typeof translations.ru
