// Localized strings + word data for Word Meaning test
window.GIA_DATA = (function () {
  const i18n = {
    en: {
      "brand.title": "Thomas GIA Trainer",
      "brand.sub": "Measuring ability and aptitude",
      "footer.note": "Practice tool · not affiliated with Thomas International",
      "home.title": "Train for the Thomas GIA",
      "home.subtitle":
        "Five short timed tests measuring reasoning, perception, numerical agility, verbal meaning and spatial visualisation. Pick a test below to start practising.",
      "home.allTests": "All tests",
      "home.startAll": "Start full assessment",
      "tests.reasoning.name": "Reasoning",
      "tests.reasoning.desc":
        "Compare two people based on a statement like 'X is heavier than Y'.",
      "tests.perceptual.name": "Perceptual Speed",
      "tests.perceptual.desc":
        "Count how many of four letter pairs are the same letter, regardless of case.",
      "tests.number.name": "Number Speed & Accuracy",
      "tests.number.desc":
        "From three numbers, choose the extreme (highest or lowest) that is furthest from the middle one.",
      "tests.word.name": "Word Meaning",
      "tests.word.desc":
        "Spot the odd word out from a triple of related and unrelated words.",
      "tests.spatial.name": "Spatial Visualisation",
      "tests.spatial.desc":
        "Decide how many letter pairs match after rotation (mirror images don't count).",
      "tests.meta.duration": "≈ {n} min",
      "tests.meta.practice": "Practice mode",
      "tests.meta.test": "Test mode",
      "instructions.title": "How this test works",
      "instructions.startPractice": "Start practice (no time limit)",
      "instructions.startTest": "Start timed test",
      "instructions.back": "Back",
      "instructions.duration": "Duration",
      "instructions.questions": "Questions",
      "instructions.minutes": "min",
      "instr.reasoning":
        "You will see a short statement comparing two people. Read it, then answer the question by clicking the correct name. Click the statement to reveal the question. Work as quickly and accurately as possible.",
      "instr.perceptual":
        "You will see four pairs of letters arranged in two rows. Letters are matching if they are the same letter regardless of case (e.g. A and a match, but A and b do not). Pick how many of the four pairs match (0–4).",
      "instr.number":
        "You will see three numbers. Find the highest and the lowest. Then pick the one — highest or lowest — that is numerically furthest from the remaining (middle) number.",
      "instr.word":
        "You will see three words. Two are related (synonyms, antonyms or the same category), one is the odd one out. Click the odd one.",
      "instr.spatial":
        "You will see two boxes. Each box has a symbol on top and a symbol below — they may be rotated. Count how many of the two boxes contain a matching pair (same symbol, rotated). Mirror images do NOT match.",
      "stage.clickToReveal": "Click the statement to reveal the question",
      "stage.whoIs": "Who is {q}?",
      "stage.howManyMatch": "How many pairs match?",
      "stage.howManyMatchSpatial": "How many pairs match?",
      "stage.furthest": "Which is furthest from the middle number?",
      "stage.oddOneOut": "Which word is the odd one out?",
      "results.title": "Test complete",
      "results.correct": "Correct",
      "results.wrong": "Wrong",
      "results.accuracy": "Accuracy",
      "results.answered": "Answered",
      "results.time": "Time",
      "results.again": "Try again",
      "results.home": "Back to home",
      "settings.duration": "Duration (sec)",
      "settings.practiceQuestions": "Practice questions",
      "common.next": "Next",
      "common.finish": "Finish",
      "common.feedback.correct": "Correct!",
      "common.feedback.wrong": "Wrong — correct answer highlighted",
      "common.practice": "Practice",
      "common.test": "Test",
      "common.question": "Question {n} of {total}",
      "form.than": "{a} is {adj} than {b}.",
      "form.notAs": "{a} is not as {adj} as {b}.",
    },
    ru: {
      "brand.title": "Тренажёр Thomas GIA",
      "brand.sub": "Оценка способностей и склонностей",
      "footer.note":
        "Учебный инструмент · не связан с Thomas International",
      "home.title": "Подготовка к Thomas GIA",
      "home.subtitle":
        "Пять коротких тестов на время: логика, восприятие, скорость в цифрах, значение слов и пространственное мышление. Выберите тест ниже, чтобы начать.",
      "home.allTests": "Все тесты",
      "home.startAll": "Пройти все тесты",
      "tests.reasoning.name": "Логика",
      "tests.reasoning.desc":
        "Сравните двух людей по утверждению типа «X тяжелее, чем Y».",
      "tests.perceptual.name": "Скорость восприятия",
      "tests.perceptual.desc":
        "Посчитайте, сколько из четырёх пар букв совпадают (без учёта регистра).",
      "tests.number.name": "Скорость и точность с числами",
      "tests.number.desc":
        "Из трёх чисел выберите крайнее (наибольшее или наименьшее), которое дальше всего от среднего.",
      "tests.word.name": "Значение слов",
      "tests.word.desc": "Найдите лишнее слово в тройке.",
      "tests.spatial.name": "Пространственное мышление",
      "tests.spatial.desc":
        "Определите, сколько пар совпадают после поворота (зеркальные не считаются).",
      "tests.meta.duration": "≈ {n} мин",
      "tests.meta.practice": "Тренировка",
      "tests.meta.test": "На время",
      "instructions.title": "Как работает этот тест",
      "instructions.startPractice": "Начать тренировку (без времени)",
      "instructions.startTest": "Начать тест на время",
      "instructions.back": "Назад",
      "instructions.duration": "Длительность",
      "instructions.questions": "Вопросов",
      "instructions.minutes": "мин",
      "instr.reasoning":
        "Появится короткое утверждение, сравнивающее двух людей. Прочитайте его и ответьте на вопрос, выбрав правильное имя. Кликните по утверждению, чтобы увидеть вопрос. Работайте быстро и точно.",
      "instr.perceptual":
        "Появятся четыре пары букв в два ряда. Пара считается совпадающей, если буквы одинаковые без учёта регистра (например, A и a — совпадают, A и b — нет). Выберите, сколько пар совпадают (0–4).",
      "instr.number":
        "Появятся три числа. Найдите наибольшее и наименьшее, затем выберите то из них, которое дальше всего по модулю от оставшегося (среднего) числа.",
      "instr.word":
        "Появятся три слова. Два связаны между собой (синонимы, антонимы или одна категория), одно — лишнее. Кликните по лишнему.",
      "instr.spatial":
        "Появятся два квадрата. В каждом — символ сверху и символ снизу (могут быть повернуты). Посчитайте, в скольких квадратах пара совпадает (тот же символ, повёрнут). Зеркальные пары НЕ считаются.",
      "stage.clickToReveal": "Кликните по утверждению, чтобы увидеть вопрос",
      "stage.whoIs": "Кто {q}?",
      "stage.howManyMatch": "Сколько пар совпадают?",
      "stage.howManyMatchSpatial": "Сколько пар совпадают?",
      "stage.furthest": "Какое число дальше всего от среднего?",
      "stage.oddOneOut": "Какое слово лишнее?",
      "results.title": "Тест завершён",
      "results.correct": "Верно",
      "results.wrong": "Ошибки",
      "results.accuracy": "Точность",
      "results.answered": "Отвечено",
      "results.time": "Время",
      "results.again": "Ещё раз",
      "results.home": "На главную",
      "settings.duration": "Длительность (сек)",
      "settings.practiceQuestions": "Вопросов в тренировке",
      "common.next": "Дальше",
      "common.finish": "Завершить",
      "common.feedback.correct": "Правильно!",
      "common.feedback.wrong":
        "Неверно — правильный ответ подсвечен",
      "common.practice": "Тренировка",
      "common.test": "Тест",
      "common.question": "Вопрос {n} из {total}",
      "form.than": "{a} {adj}, чем {b}.",
      "form.notAs": "{a} не такой {adj}, как {b}.",
    },
  };

  const names = {
    en: [
      "Tom", "Fred", "John", "Pete", "Bob", "Paul", "Mike", "Steve",
      "Jack", "Henry", "Sam", "Dave", "Anna", "Mary", "Sue", "Jane",
      "Kate", "Lisa", "Emma", "Sara",
    ],
    ru: [
      "Том", "Фред", "Иван", "Пётр", "Боб", "Павел", "Михаил", "Стив",
      "Джек", "Генри", "Сэм", "Дэйв", "Анна", "Мария", "Света", "Жанна",
      "Катя", "Лиза", "Эмма", "Сара",
    ],
  };

  // Adjective data for the reasoning test.
  // comp: comparative pair [more, less]; base: base-form pair [more, less] for "not as ... as" template.
  // Russian entries usually omit `base` because the "not as" template requires
  // gender agreement that doesn't work with mixed-gender names; we then only
  // use the "than" form for those.
  const compareData = {
    en: [
      { comp: ["heavier", "lighter"], base: ["heavy", "light"] },
      { comp: ["stronger", "weaker"], base: ["strong", "weak"] },
      { comp: ["brighter", "duller"], base: ["bright", "dull"] },
      { comp: ["faster", "slower"], base: ["fast", "slow"] },
      { comp: ["happier", "sadder"], base: ["happy", "sad"] },
      { comp: ["taller", "shorter"], base: ["tall", "short"] },
      { comp: ["richer", "poorer"], base: ["rich", "poor"] },
      { comp: ["older", "younger"], base: ["old", "young"] },
      { comp: ["kinder", "meaner"], base: ["kind", "mean"] },
      { comp: ["warmer", "cooler"], base: ["warm", "cool"] },
      { comp: ["smarter", "duller"], base: ["smart", "dull"] },
      { comp: ["braver", "more cowardly"], base: ["brave", "cowardly"] },
    ],
    ru: [
      { comp: ["тяжелее", "легче"] },
      { comp: ["сильнее", "слабее"] },
      { comp: ["умнее", "глупее"] },
      { comp: ["быстрее", "медленнее"] },
      { comp: ["веселее", "грустнее"] },
      { comp: ["выше", "ниже"] },
      { comp: ["богаче", "беднее"] },
      { comp: ["старше", "младше"] },
      { comp: ["добрее", "злее"] },
      { comp: ["теплее", "холоднее"] },
      { comp: ["храбрее", "трусливее"] },
      { comp: ["счастливее", "печальнее"] },
    ],
  };

  // Word meaning triples: [w1, w2, odd] — first two are related, odd is the answer
  const words = {
    en: [
      ["happy", "joyful", "angry"],
      ["big", "large", "small"],
      ["fast", "quick", "slow"],
      ["smart", "clever", "dumb"],
      ["rich", "wealthy", "poor"],
      ["begin", "start", "end"],
      ["help", "assist", "hinder"],
      ["brave", "bold", "scared"],
      ["tired", "weary", "alert"],
      ["calm", "peaceful", "angry"],
      ["close", "shut", "open"],
      ["tiny", "small", "huge"],
      ["loud", "noisy", "quiet"],
      ["cold", "chilly", "warm"],
      ["sad", "gloomy", "happy"],
      ["accurate", "precise", "wrong"],
      ["pretty", "lovely", "ugly"],
      ["empty", "vacant", "full"],
      ["wide", "broad", "narrow"],
      ["soft", "gentle", "harsh"],
      // antonyms with unrelated odd
      ["up", "down", "tree"],
      ["hot", "cold", "blue"],
      ["day", "night", "song"],
      ["black", "white", "fish"],
      ["love", "hate", "walk"],
      ["peace", "war", "lamp"],
      ["young", "old", "river"],
      ["left", "right", "soup"],
      // category groups
      ["apple", "banana", "chair"],
      ["dog", "cat", "table"],
      ["red", "blue", "car"],
      ["rose", "tulip", "hammer"],
      ["car", "bike", "book"],
      ["sun", "moon", "shoe"],
      ["piano", "guitar", "potato"],
      ["doctor", "nurse", "river"],
      ["hammer", "saw", "apple"],
      ["square", "circle", "monkey"],
      ["shirt", "trousers", "spoon"],
      ["winter", "summer", "pencil"],
      ["river", "lake", "chair"],
      ["plate", "cup", "tractor"],
    ],
    ru: [
      ["счастливый", "радостный", "грустный"],
      ["большой", "огромный", "маленький"],
      ["быстрый", "скорый", "медленный"],
      ["умный", "мудрый", "глупый"],
      ["богатый", "состоятельный", "бедный"],
      ["начало", "старт", "конец"],
      ["помогать", "содействовать", "мешать"],
      ["храбрый", "смелый", "трусливый"],
      ["уставший", "усталый", "бодрый"],
      ["спокойный", "мирный", "злой"],
      ["закрыть", "захлопнуть", "открыть"],
      ["крошечный", "маленький", "огромный"],
      ["громкий", "шумный", "тихий"],
      ["холодный", "прохладный", "тёплый"],
      ["грустный", "печальный", "весёлый"],
      ["точный", "верный", "неправильный"],
      ["красивый", "прекрасный", "уродливый"],
      ["пустой", "свободный", "полный"],
      ["широкий", "просторный", "узкий"],
      ["мягкий", "нежный", "грубый"],
      // антонимы + лишнее
      ["вверх", "вниз", "дерево"],
      ["горячий", "холодный", "синий"],
      ["день", "ночь", "песня"],
      ["чёрный", "белый", "рыба"],
      ["любовь", "ненависть", "ходьба"],
      ["мир", "война", "лампа"],
      ["молодой", "старый", "река"],
      ["лево", "право", "суп"],
      // категории
      ["яблоко", "банан", "стул"],
      ["собака", "кошка", "стол"],
      ["красный", "синий", "машина"],
      ["роза", "тюльпан", "молоток"],
      ["машина", "велосипед", "книга"],
      ["солнце", "луна", "ботинок"],
      ["пианино", "гитара", "картошка"],
      ["врач", "медсестра", "река"],
      ["молоток", "пила", "яблоко"],
      ["квадрат", "круг", "обезьяна"],
      ["рубашка", "брюки", "ложка"],
      ["зима", "лето", "карандаш"],
      ["река", "озеро", "стул"],
      ["тарелка", "чашка", "трактор"],
    ],
  };

  // Letters for perceptual speed (Latin only — the test uses Roman letters)
  const lettersPool = "ABCDEFGHJKLMNPQRSTUVWXYZ";

  return { i18n, names, compareData, words, lettersPool };
})();
