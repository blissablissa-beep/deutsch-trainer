"use strict";


/* =========================================================
   Deutsch Trainer
   Dictionary Edition v3
========================================================= */


/* =========================================================
   Configuration
========================================================= */

const CONFIG = {
  maxCardFiles: 20,

  todayCount: 5,

  indexPageSize: 120,

  storage: {
    bookmarks:
      "deutsch_trainer_bookmarks_v3",

    learningStatus:
      "deutsch_trainer_learning_status_v3",

    todayWords:
      "deutsch_trainer_today_words_v3",

    uiLanguage:
      "deutsch_trainer_ui_language_v3",

    theme:
      "deutsch_trainer_theme_v3",

    quizHistory:
      "deutsch_trainer_quiz_history_v3"
  },

  validPos: [
    "noun",
    "verb",
    "adj",
    "adv",
    "prep",
    "conj",
    "pron",
    "particle",
    "interj",
    "phrase",
    "idiom"
  ]
};


/* =========================================================
   UI Text
========================================================= */

const UI_TEXT = {

  ja: {
    speakLabel: "「%s」を読み上げる",
    speechPreparing: "読み上げ準備中…",
    speechUnsupported: "このブラウザは読み上げに対応していません。",
    speechVoiceUnavailable: "ドイツ語の音声を利用できません。",
    speechFailed: "読み上げを開始または完了できませんでした。",

    todayTitle:
      "今日の5語",

    todaySubtitle:
      "Heute – 5 Wörter",

    searchLabel:
      "検索",

    searchPlaceholder:
      "単語・意味・例文などを検索",

    dictionaryTitle:
      "Wörterbuch",

    dictionarySubtitle:
      "辞書・絞り込み",

    reset:
      "リセット",

    level:
      "Level",

    pos:
      "Wortart",

    frequency:
      "Häufigkeit",

    status:
      "習得状態",

    bookmark:
      "Bookmark",

    tag:
      "Tag",

    sort:
      "Sortierung",

    all:
      "すべて",

    known:
      "覚えた",

    learning:
      "まだ覚えていない",

    unset:
      "未設定",

    bookmarkOnly:
      "ブックマークのみ",

    newest:
      "新しいカード順",

    oldest:
      "古いカード順",

    levelSort:
      "レベル順",

    back:
      "← Wörterbuch",

    meaning:
      "意味",

    nuance:
      "ニュアンス",

    conjugation:
      "活用",

    collocations:
      "コロケーション",

    minimal:
      "Minimal",

    equivalents:
      "他言語相当語",

    etymology:
      "語源",

    example:
      "例文",

    task:
      "Task",

    learningStatus:
      "習得状態",

    statusUnset:
      "○ 未設定",

    statusKnown:
      "✓ 覚えた",

    statusLearning:
      "● まだ覚えていない",

    loadingToday:
      "読み込み中...",

    loadingDictionary:
      "辞書を読み込み中...",

    noTodayWords:
      "今日の単語がありません。",

    noResults:
      "条件に一致する単語がありません。",

    showMore:
      "さらに表示",

    refreshToday:
      "今日の5語を更新しました",

    bookmarked:
      "ブックマークしました",

    bookmarkRemoved:
      "ブックマークを解除しました",

    setKnown:
      "「覚えた」に設定しました",

    setLearning:
      "「まだ覚えていない」に設定しました",

    setUnset:
      "習得状態を未設定に戻しました",

    loadError:
      "カードの読み込み中にエラーが発生しました。JSONの構文またはファイル名を確認してください。",

    searchPrefix:
      "検索",

    posPrefix:
      "Wortart",

    levelPrefix:
      "Level",

    freqPrefix:
      "Freq",

    statusPrefix:
      "Status",

    tagPrefix:
      "Tag",

    quizTab:
      "Quiz",

    quizTitle:
      "10問クイズ",

    quizIntro:
      "意味4択と例文穴埋めを半々で出題します。",

    quizAll:
      "全カードから",

    quizWeak:
      "まだ覚えていない語から",

    quizBookmarks:
      "ブックマークから",

    quizResult:
      "結果",

    quizMissed:
      "間違えた語",

    quizPerfect:
      "全問正解です。",

    quizLast:
      "前回",

    quizScore:
      "スコア",

    quizMeaningQuestion:
      "この語の意味は？",

    quizClozeQuestion:
      "例文の空欄に入る語は？",

    quizClozeNote:
      "選択肢は空欄の形に合わせてあります（不規則な活用では辞書形の場合があります）。",

    quizCorrect:
      "正解。",

    quizWrong:
      "残念。",

    quizNext:
      "次の問題",

    quizSeeResult:
      "結果を見る"
  },


  de: {
    speakLabel: "„%s“ vorlesen",
    speechPreparing: "Sprachausgabe wird vorbereitet…",
    speechUnsupported: "Dieser Browser unterstützt keine Sprachausgabe.",
    speechVoiceUnavailable: "Keine deutsche Stimme verfügbar.",
    speechFailed: "Die Sprachausgabe konnte nicht gestartet oder beendet werden.",

    todayTitle:
      "Heutige 5 Wörter",

    todaySubtitle:
      "Tägliche Auswahl",

    searchLabel:
      "Suche",

    searchPlaceholder:
      "Wort, Bedeutung, Beispielsatz usw. suchen",

    dictionaryTitle:
      "Wörterbuch",

    dictionarySubtitle:
      "Suche und Filter",

    reset:
      "Zurücksetzen",

    level:
      "Niveau",

    pos:
      "Wortart",

    frequency:
      "Häufigkeit",

    status:
      "Lernstatus",

    bookmark:
      "Lesezeichen",

    tag:
      "Tag",

    sort:
      "Sortierung",

    all:
      "Alle",

    known:
      "Gelernt",

    learning:
      "Noch nicht gelernt",

    unset:
      "Nicht markiert",

    bookmarkOnly:
      "Nur Lesezeichen",

    newest:
      "Neueste zuerst",

    oldest:
      "Älteste zuerst",

    levelSort:
      "Nach Niveau",

    back:
      "← Wörterbuch",

    meaning:
      "Bedeutung",

    nuance:
      "Nuance",

    conjugation:
      "Konjugation",

    collocations:
      "Kollokationen",

    minimal:
      "Abgrenzung",

    equivalents:
      "Entsprechungen",

    etymology:
      "Etymologie",

    example:
      "Beispielsatz",

    task:
      "Aufgabe",

    learningStatus:
      "Lernstatus",

    statusUnset:
      "○ Nicht markiert",

    statusKnown:
      "✓ Gelernt",

    statusLearning:
      "● Noch nicht gelernt",

    loadingToday:
      "Wörter werden geladen...",

    loadingDictionary:
      "Wörterbuch wird geladen...",

    noTodayWords:
      "Keine Wörter für heute.",

    noResults:
      "Keine passenden Wörter gefunden.",

    showMore:
      "Mehr anzeigen",

    refreshToday:
      "Die heutigen 5 Wörter wurden aktualisiert.",

    bookmarked:
      "Als Lesezeichen gespeichert.",

    bookmarkRemoved:
      "Lesezeichen entfernt.",

    setKnown:
      "Als gelernt markiert.",

    setLearning:
      "Als noch nicht gelernt markiert.",

    setUnset:
      "Lernstatus zurückgesetzt.",

    loadError:
      "Beim Laden der Karten ist ein Fehler aufgetreten. Bitte JSON-Syntax und Dateinamen prüfen.",

    searchPrefix:
      "Suche",

    posPrefix:
      "Wortart",

    levelPrefix:
      "Niveau",

    freqPrefix:
      "Häufigkeit",

    statusPrefix:
      "Lernstatus",

    tagPrefix:
      "Tag",

    quizTab:
      "Quiz",

    quizTitle:
      "10-Fragen-Quiz",

    quizIntro:
      "Die Hälfte Bedeutungsfragen, die Hälfte Lückensätze aus Beispielen.",

    quizAll:
      "Alle Karten",

    quizWeak:
      "Noch nicht gelernt",

    quizBookmarks:
      "Lesezeichen",

    quizResult:
      "Ergebnis",

    quizMissed:
      "Falsch beantwortete Wörter",

    quizPerfect:
      "Alle Antworten richtig.",

    quizLast:
      "Zuletzt",

    quizScore:
      "Punkte",

    quizMeaningQuestion:
      "Was bedeutet dieses Wort?",

    quizClozeQuestion:
      "Welches Wort passt in die Lücke?",

    quizClozeNote:
      "Die Auswahl ist an die Form der Lücke angepasst (bei unregelmäßiger Beugung ggf. Grundform).",

    quizCorrect:
      "Richtig.",

    quizWrong:
      "Leider falsch.",

    quizNext:
      "Nächste Frage",

    quizSeeResult:
      "Ergebnis ansehen"
  }
};


/* =========================================================
   State
========================================================= */

const state = {
  cards: [],
  filteredCards: [],

  indexLimit:
    CONFIG.indexPageSize,

  bookmarks:
    new Set(),

  learningStatus:
    {},

  todayWordIds:
    [],

  selectedCard:
    null,

  uiLanguage:
    "ja",

  theme:
    "dark"
};


/* =========================================================
   DOM
========================================================= */

const dom = {
  dictionaryView:
    document.getElementById(
      "dictionaryView"
    ),

  detailView:
    document.getElementById(
      "detailView"
    ),

  quizView:
    document.getElementById(
      "quizView"
    ),

  quizBox:
    document.getElementById(
      "quizBox"
    ),

  quizButton:
    document.getElementById(
      "quizButton"
    ),

  quizBackButton:
    document.getElementById(
      "quizBackButton"
    ),

  wordCount:
    document.getElementById(
      "wordCount"
    ),

  languageToggle:
    document.getElementById(
      "languageToggle"
    ),

  themeToggle:
    document.getElementById(
      "themeToggle"
    ),

  themeColorMeta:
    document.getElementById(
      "themeColorMeta"
    ),


  /* Today */

  todayTitle:
    document.getElementById(
      "todayTitle"
    ),

  todaySubtitle:
    document.getElementById(
      "todaySubtitle"
    ),

  todayWordList:
    document.getElementById(
      "todayWordList"
    ),

  refreshTodayButton:
    document.getElementById(
      "refreshTodayButton"
    ),


  /* Search */

  searchLabel:
    document.getElementById(
      "searchLabel"
    ),

  searchInput:
    document.getElementById(
      "searchInput"
    ),

  clearSearchButton:
    document.getElementById(
      "clearSearchButton"
    ),


  /* Dictionary */

  dictionaryTitle:
    document.getElementById(
      "dictionaryTitle"
    ),

  dictionarySubtitle:
    document.getElementById(
      "dictionarySubtitle"
    ),

  resetFiltersButton:
    document.getElementById(
      "resetFiltersButton"
    ),


  /* Labels */

  levelLabel:
    document.getElementById(
      "levelLabel"
    ),

  posLabel:
    document.getElementById(
      "posLabel"
    ),

  freqLabel:
    document.getElementById(
      "freqLabel"
    ),

  statusLabel:
    document.getElementById(
      "statusLabel"
    ),

  bookmarkLabel:
    document.getElementById(
      "bookmarkLabel"
    ),

  tagLabel:
    document.getElementById(
      "tagLabel"
    ),

  sortLabel:
    document.getElementById(
      "sortLabel"
    ),


  /* Filters */

  levelFilter:
    document.getElementById(
      "levelFilter"
    ),

  posFilter:
    document.getElementById(
      "posFilter"
    ),

  freqFilter:
    document.getElementById(
      "freqFilter"
    ),

  statusFilter:
    document.getElementById(
      "statusFilter"
    ),

  bookmarkFilter:
    document.getElementById(
      "bookmarkFilter"
    ),

  tagFilter:
    document.getElementById(
      "tagFilter"
    ),

  sortSelect:
    document.getElementById(
      "sortSelect"
    ),


  /* Options */

  levelAllOption:
    document.getElementById(
      "levelAllOption"
    ),

  posAllOption:
    document.getElementById(
      "posAllOption"
    ),

  freqAllOption:
    document.getElementById(
      "freqAllOption"
    ),

  statusAllOption:
    document.getElementById(
      "statusAllOption"
    ),

  statusKnownOption:
    document.getElementById(
      "statusKnownOption"
    ),

  statusLearningOption:
    document.getElementById(
      "statusLearningOption"
    ),

  statusUnsetOption:
    document.getElementById(
      "statusUnsetOption"
    ),

  bookmarkAllOption:
    document.getElementById(
      "bookmarkAllOption"
    ),

  bookmarkOnlyOption:
    document.getElementById(
      "bookmarkOnlyOption"
    ),

  tagAllOption:
    document.getElementById(
      "tagAllOption"
    ),

  sortNewOption:
    document.getElementById(
      "sortNewOption"
    ),

  sortOldOption:
    document.getElementById(
      "sortOldOption"
    ),

  sortLevelOption:
    document.getElementById(
      "sortLevelOption"
    ),


  /* Results */

  activeFilterSummary:
    document.getElementById(
      "activeFilterSummary"
    ),

  filteredWordCount:
    document.getElementById(
      "filteredWordCount"
    ),

  dictionaryWordList:
    document.getElementById(
      "dictionaryWordList"
    ),


  /* Detail */

  backToDictionaryButton:
    document.getElementById(
      "backToDictionaryButton"
    ),

  detailWord:
    document.getElementById(
      "detailWord"
    ),

  detailPronunciation:
    document.getElementById(
      "detailPronunciation"
    ),

  detailMeta:
    document.getElementById(
      "detailMeta"
    ),

  detailTags:
    document.getElementById(
      "detailTags"
    ),

  bookmarkButton:
    document.getElementById(
      "bookmarkButton"
    ),


  /* Learning */

  learningStatusLabel:
    document.getElementById(
      "learningStatusLabel"
    ),

  statusUnsetButton:
    document.getElementById(
      "statusUnsetButton"
    ),

  statusKnownButton:
    document.getElementById(
      "statusKnownButton"
    ),

  statusLearningButton:
    document.getElementById(
      "statusLearningButton"
    ),


  /* Sections */

  meaningSection:
    document.getElementById(
      "meaningSection"
    ),

  meaningTitle:
    document.getElementById(
      "meaningTitle"
    ),

  detailMeaning:
    document.getElementById(
      "detailMeaning"
    ),


  nuanceSection:
    document.getElementById(
      "nuanceSection"
    ),

  nuanceTitle:
    document.getElementById(
      "nuanceTitle"
    ),

  detailNuance:
    document.getElementById(
      "detailNuance"
    ),


  conjugationSection:
    document.getElementById(
      "conjugationSection"
    ),

  conjugationTitle:
    document.getElementById(
      "conjugationTitle"
    ),

  detailConjugation:
    document.getElementById(
      "detailConjugation"
    ),


  collocationsSection:
    document.getElementById(
      "collocationsSection"
    ),

  collocationsTitle:
    document.getElementById(
      "collocationsTitle"
    ),

  detailCollocations:
    document.getElementById(
      "detailCollocations"
    ),


  minimalSection:
    document.getElementById(
      "minimalSection"
    ),

  minimalTitle:
    document.getElementById(
      "minimalTitle"
    ),

  detailMinimal:
    document.getElementById(
      "detailMinimal"
    ),


  equivalentsSection:
    document.getElementById(
      "equivalentsSection"
    ),

  equivalentsTitle:
    document.getElementById(
      "equivalentsTitle"
    ),

  detailEquivalents:
    document.getElementById(
      "detailEquivalents"
    ),


  etymologySection:
    document.getElementById(
      "etymologySection"
    ),

  etymologyTitle:
    document.getElementById(
      "etymologyTitle"
    ),

  detailEtymology:
    document.getElementById(
      "detailEtymology"
    ),


  exampleSection:
    document.getElementById(
      "exampleSection"
    ),

  exampleTitle:
    document.getElementById(
      "exampleTitle"
    ),

  detailExample:
    document.getElementById(
      "detailExample"
    ),


  taskSection:
    document.getElementById(
      "taskSection"
    ),

  taskTitle:
    document.getElementById(
      "taskTitle"
    ),

  detailTask:
    document.getElementById(
      "detailTask"
    ),


  /* Toast */

  toast:
    document.getElementById(
      "toast"
    )
};


/* =========================================================
   Start
========================================================= */

document.addEventListener(
  "DOMContentLoaded",
  init
);


async function init() {
  try {
    loadLocalState();

    applyTheme();

    bindEvents();

    state.cards =
      await loadAllCardFiles();

    validateAndNormalizeCards();

    populateTagFilter();

    restoreTodayWords();

    updateUiLanguage();

    renderTodayWords();

    applyFilters();

    renderQuiz();

    updateGlobalWordCount();

    handleInitialUrlState();
  } catch (error) {
    console.error(error);

    showFatalError(
      text("loadError")
    );
  }
}


/* =========================================================
   Text Helper
========================================================= */

function text(key) {
  return (
    UI_TEXT[state.uiLanguage]?.[key] ||
    UI_TEXT.ja[key] ||
    key
  );
}


/* =========================================================
   Card Loading
========================================================= */

async function loadAllCardFiles() {
  const cards = [];

  const fileNames = [
    "cards.json",
    "data/cards2.json",
    "data/cards3.json",
    "data/cards4.json"
  ];

  for (
    let i = 2;
    i <= CONFIG.maxCardFiles;
    i += 1
  ) {
    fileNames.push(
      `cards${i}.json`
    );
  }

  let foundAnyFile =
    false;

  for (
    const fileName
    of fileNames
  ) {
    try {
      const response =
        await fetch(
          `./${fileName}`,
          {
            cache:
              "no-store"
          }
        );

      if (!response.ok) {
        continue;
      }

      const data =
        await response.json();

      const extracted =
        extractCardsFromJson(
          data
        );

      if (
        extracted.length > 0
      ) {
        foundAnyFile =
          true;

        cards.push(
          ...extracted
        );
      }
    } catch (error) {
      console.warn(
        `Could not load ${fileName}`,
        error
      );
    }
  }

  if (!foundAnyFile) {
    throw new Error(
      "No card JSON files could be loaded."
    );
  }

  return cards;
}


function extractCardsFromJson(data) {
  if (
    Array.isArray(data)
  ) {
    return data;
  }

  if (
    data &&
    Array.isArray(
      data.cards
    )
  ) {
    return data.cards;
  }

  return [];
}


/* =========================================================
   Validation
========================================================= */

function validateAndNormalizeCards() {
  const seenIds =
    new Set();

  const seenSids =
    new Set();

  const normalized =
    [];

  for (
    const rawCard
    of state.cards
  ) {
    if (
      !rawCard ||
      typeof rawCard !==
        "object"
    ) {
      continue;
    }

    const card = {
      ...rawCard
    };

    if (
      !card.id ||
      !card.word
    ) {
      console.warn(
        "Card skipped because id or word is missing:",
        card
      );

      continue;
    }

    if (
      seenIds.has(
        card.id
      )
    ) {
      console.warn(
        `Duplicate id: ${card.id}`
      );

      continue;
    }

    seenIds.add(
      card.id
    );

    if (card.sid) {
      if (
        seenSids.has(
          card.sid
        )
      ) {
        console.warn(
          `Duplicate sid: ${card.sid}`
        );

        continue;
      }

      seenSids.add(
        card.sid
      );
    }

    card.tags =
      Array.isArray(
        card.tags
      )
        ? card.tags
        : [];

    card.grammar =
      card.grammar &&
      typeof card.grammar ===
        "object"
        ? card.grammar
        : {};

    if (
      card.grammar.pos &&
      !CONFIG.validPos.includes(
        card.grammar.pos
      )
    ) {
      console.warn(
        `Unknown POS "${card.grammar.pos}" in ${card.word}`
      );
    }

    normalized.push(
      card
    );
  }

  state.cards =
    normalized;
}


/* =========================================================
   Local Storage
========================================================= */

function loadLocalState() {
  state.bookmarks =
    new Set(
      readJsonStorage(
        CONFIG.storage.bookmarks,
        []
      )
    );

  state.learningStatus =
    readJsonStorage(
      CONFIG.storage.learningStatus,
      {}
    );

  state.uiLanguage =
    localStorage.getItem(
      CONFIG.storage.uiLanguage
    ) || "ja";

  state.theme =
    localStorage.getItem(
      CONFIG.storage.theme
    ) || "dark";

  if (
    !["ja", "de"].includes(
      state.uiLanguage
    )
  ) {
    state.uiLanguage =
      "ja";
  }

  if (
    !["dark", "light"].includes(
      state.theme
    )
  ) {
    state.theme =
      "dark";
  }
}


function readJsonStorage(
  key,
  fallback
) {
  try {
    const raw =
      localStorage.getItem(
        key
      );

    if (!raw) {
      return fallback;
    }

    return JSON.parse(
      raw
    );
  } catch (error) {
    console.warn(
      `Storage read error: ${key}`,
      error
    );

    return fallback;
  }
}


function saveBookmarks() {
  localStorage.setItem(
    CONFIG.storage.bookmarks,
    JSON.stringify(
      [
        ...state.bookmarks
      ]
    )
  );
}


function saveLearningStatus() {
  localStorage.setItem(
    CONFIG.storage.learningStatus,
    JSON.stringify(
      state.learningStatus
    )
  );
}


function saveUiLanguage() {
  localStorage.setItem(
    CONFIG.storage.uiLanguage,
    state.uiLanguage
  );
}


function saveTheme() {
  localStorage.setItem(
    CONFIG.storage.theme,
    state.theme
  );
}


/* =========================================================
   Theme
========================================================= */

function toggleTheme() {
  state.theme =
    state.theme ===
      "dark"
      ? "light"
      : "dark";

  saveTheme();

  applyTheme();
}


function applyTheme() {
  document.documentElement
    .setAttribute(
      "data-theme",
      state.theme
    );

  if (
    state.theme ===
    "dark"
  ) {
    dom.themeToggle.textContent =
      "☀︎";

    dom.themeToggle.title =
      "Light Mode";

    dom.themeColorMeta
      ?.setAttribute(
        "content",
        "#1d130c"
      );
  } else {
    dom.themeToggle.textContent =
      "☾";

    dom.themeToggle.title =
      "Dark Mode";

    dom.themeColorMeta
      ?.setAttribute(
        "content",
        "#f7f2e4"
      );
  }
}


/* =========================================================
   UI Language
========================================================= */

function toggleUiLanguage() {
  state.uiLanguage =
    state.uiLanguage ===
      "ja"
      ? "de"
      : "ja";

  saveUiLanguage();

  updateUiLanguage();

  renderTodayWords();

  applyFilters({
    keepIndexLimit: true
  });

  if (
    state.selectedCard
  ) {
    renderDetail(
      state.selectedCard
    );
  }
}


function updateUiLanguage() {
  document.documentElement.lang =
    state.uiLanguage ===
      "ja"
      ? "ja"
      : "de";

  dom.languageToggle.textContent =
    state.uiLanguage ===
      "ja"
      ? "DE"
      : "JP";

  dom.languageToggle.title =
    state.uiLanguage ===
      "ja"
      ? "Deutsch anzeigen"
      : "日本語表示";


  dom.todayTitle.textContent =
    text(
      "todayTitle"
    );

  dom.todaySubtitle.textContent =
    text(
      "todaySubtitle"
    );

  dom.searchLabel.textContent =
    text(
      "searchLabel"
    );

  dom.searchInput.placeholder =
    text(
      "searchPlaceholder"
    );

  dom.dictionaryTitle.textContent =
    text(
      "dictionaryTitle"
    );

  dom.dictionarySubtitle.textContent =
    text(
      "dictionarySubtitle"
    );

  dom.resetFiltersButton.textContent =
    text(
      "reset"
    );

  dom.levelLabel.textContent =
    text(
      "level"
    );

  dom.posLabel.textContent =
    text(
      "pos"
    );

  dom.freqLabel.textContent =
    text(
      "frequency"
    );

  dom.statusLabel.textContent =
    text(
      "status"
    );

  dom.bookmarkLabel.textContent =
    text(
      "bookmark"
    );

  dom.tagLabel.textContent =
    text(
      "tag"
    );

  dom.sortLabel.textContent =
    text(
      "sort"
    );


  /* All options */

  dom.levelAllOption.textContent =
    text(
      "all"
    );

  dom.posAllOption.textContent =
    text(
      "all"
    );

  dom.freqAllOption.textContent =
    text(
      "all"
    );

  dom.statusAllOption.textContent =
    text(
      "all"
    );

  dom.bookmarkAllOption.textContent =
    text(
      "all"
    );

  dom.tagAllOption.textContent =
    text(
      "all"
    );


  /* Status */

  dom.statusKnownOption.textContent =
    text(
      "known"
    );

  dom.statusLearningOption.textContent =
    text(
      "learning"
    );

  dom.statusUnsetOption.textContent =
    text(
      "unset"
    );


  /* Bookmark */

  dom.bookmarkOnlyOption.textContent =
    text(
      "bookmarkOnly"
    );


  /* Sorting */

  dom.sortNewOption.textContent =
    text(
      "newest"
    );

  dom.sortOldOption.textContent =
    text(
      "oldest"
    );

  dom.sortLevelOption.textContent =
    text(
      "levelSort"
    );


  /* Detail */

  dom.backToDictionaryButton.textContent =
    text(
      "back"
    );

  dom.meaningTitle.textContent =
    text(
      "meaning"
    );

  dom.nuanceTitle.textContent =
    text(
      "nuance"
    );

  dom.conjugationTitle.textContent =
    text(
      "conjugation"
    );

  dom.collocationsTitle.textContent =
    text(
      "collocations"
    );

  dom.minimalTitle.textContent =
    text(
      "minimal"
    );

  dom.equivalentsTitle.textContent =
    text(
      "equivalents"
    );

  dom.etymologyTitle.textContent =
    text(
      "etymology"
    );

  dom.exampleTitle.textContent =
    text(
      "example"
    );

  dom.taskTitle.textContent =
    text(
      "task"
    );


  /* Learning Buttons */

  dom.learningStatusLabel.textContent =
    text(
      "learningStatus"
    );

  dom.statusUnsetButton.textContent =
    text(
      "statusUnset"
    );

  dom.statusKnownButton.textContent =
    text(
      "statusKnown"
    );

  dom.statusLearningButton.textContent =
    text(
      "statusLearning"
    );


  if (dom.quizButton) {
    dom.quizButton.textContent =
      text(
        "quizTab"
      );
  }

  if (dom.quizBackButton) {
    dom.quizBackButton.textContent =
      text(
        "back"
      );
  }

  renderQuiz();

  updateGlobalWordCount();
}


/* =========================================================
   Today's Five Words
========================================================= */

function getTodayKey() {
  const now =
    new Date();

  const year =
    now.getFullYear();

  const month =
    String(
      now.getMonth() + 1
    ).padStart(
      2,
      "0"
    );

  const day =
    String(
      now.getDate()
    ).padStart(
      2,
      "0"
    );

  return (
    `${year}-${month}-${day}`
  );
}


function restoreTodayWords() {
  const stored =
    readJsonStorage(
      CONFIG.storage.todayWords,
      null
    );

  const today =
    getTodayKey();

  if (
    stored &&
    stored.date === today &&
    Array.isArray(
      stored.ids
    )
  ) {
    const validIds =
      stored.ids.filter(
        id =>
          state.cards.some(
            card =>
              card.id === id
          )
      );

    if (
      validIds.length ===
      CONFIG.todayCount
    ) {
      state.todayWordIds =
        validIds;

      return;
    }
  }

  generateTodayWords();
}


function generateTodayWords() {
  const selected =
    weightedRandomCards(
      state.cards,
      CONFIG.todayCount
    );

  state.todayWordIds =
    selected.map(
      card =>
        card.id
    );

  localStorage.setItem(
    CONFIG.storage.todayWords,
    JSON.stringify({
      date:
        getTodayKey(),

      ids:
        state.todayWordIds
    })
  );
}


function weightedRandomCards(
  cards,
  count
) {
  if (
    cards.length <=
    count
  ) {
    return [
      ...cards
    ];
  }

  const pool =
    cards.map(
      card => ({
        card,
        weight:
          getTodayWeight(
            card
          )
      })
    );

  const result =
    [];

  while (
    result.length <
      count &&
    pool.length > 0
  ) {
    const totalWeight =
      pool.reduce(
        (
          sum,
          item
        ) =>
          sum +
          item.weight,
        0
      );

    let random =
      Math.random() *
      totalWeight;

    let selectedIndex =
      0;

    for (
      let i = 0;
      i <
      pool.length;
      i += 1
    ) {
      random -=
        pool[i].weight;

      if (
        random <= 0
      ) {
        selectedIndex =
          i;

        break;
      }
    }

    result.push(
      pool[
        selectedIndex
      ].card
    );

    pool.splice(
      selectedIndex,
      1
    );
  }

  return result;
}


function getTodayWeight(card) {
  const freq =
    normalizeString(
      card.freq
    );

  let weight =
    1;

  if (
    freq ===
    "very rare"
  ) {
    weight =
      3.4;
  } else if (
    freq ===
    "rare"
  ) {
    weight =
      2.8;
  } else if (
    freq ===
    "sometimes"
  ) {
    weight =
      1.8;
  } else if (
    freq ===
    "often"
  ) {
    weight =
      1.1;
  } else if (
    freq ===
    "very often"
  ) {
    weight =
      0.8;
  }

  const status =
    getLearningStatus(
      card.id
    );

  if (
    status ===
    "known"
  ) {
    weight *=
      0.65;
  }

  if (
    status ===
    "learning"
  ) {
    weight *=
      1.45;
  }

  return weight;
}


function renderTodayWords() {
  dom.todayWordList.innerHTML =
    "";

  const cards =
    state.todayWordIds
      .map(
        id =>
          state.cards.find(
            card =>
              card.id ===
              id
          )
      )
      .filter(
        Boolean
      );

  if (
    cards.length ===
    0
  ) {
    dom.todayWordList.innerHTML =
      `
        <div class="empty-message">
          ${escapeHtml(
            text(
              "noTodayWords"
            )
          )}
        </div>
      `;

    return;
  }

  for (
    const card
    of cards
  ) {
    dom.todayWordList
      .appendChild(
        createHeadlineItem(
          card
        )
      );
  }
}


/* =========================================================
   Filters
========================================================= */

function applyFilters(options) {
  if (
    !options ||
    options.keepIndexLimit !==
      true
  ) {
    state.indexLimit =
      CONFIG.indexPageSize;
  }

  const search =
    normalizeString(
      dom.searchInput.value
    );

  const level =
    dom.levelFilter.value;

  const pos =
    dom.posFilter.value;

  const freq =
    dom.freqFilter.value;

  const status =
    dom.statusFilter.value;

  const bookmark =
    dom.bookmarkFilter.value;

  const tag =
    dom.tagFilter.value;

  let result =
    [
      ...state.cards
    ];


  if (search) {
    result =
      result.filter(
        card =>
          buildSearchText(
            card
          ).includes(
            search
          )
      );
  }


  if (level) {
    result =
      result.filter(
        card =>
          cardMatchesLevel(
            card,
            level
          )
      );
  }


  if (pos) {
    result =
      result.filter(
        card =>
          card.grammar
            ?.pos === pos
      );
  }


  if (freq) {
    result =
      result.filter(
        card =>
          normalizeString(
            card.freq
          ) ===
          normalizeString(
            freq
          )
      );
  }


  if (status) {
    result =
      result.filter(
        card =>
          getLearningStatus(
            card.id
          ) ===
          status
      );
  }


  if (
    bookmark ===
    "bookmarked"
  ) {
    result =
      result.filter(
        card =>
          state.bookmarks
            .has(
              card.id
            )
      );
  }


  if (tag) {
    result =
      result.filter(
        card =>
          card.tags
            .includes(
              tag
            )
      );
  }


  result =
    sortCards(
      result,
      dom.sortSelect.value
    );

  state.filteredCards =
    result;

  renderDictionaryList();

  renderFilterSummary();
}


/* =========================================================
   Search Text
========================================================= */

function buildSearchText(card) {
  const parts = [
    card.word,
    card.id,
    card.sid,
    card.level,
    card.freq,

    ...(
      card.tags ||
      []
    ),

    flattenObjectText(
      card.meaning
    ),

    flattenObjectText(
      card.nuance
    ),

    flattenObjectText(
      card.minimal
    ),

    flattenObjectText(
      card.etymology
    ),

    flattenObjectText(
      card.example
    ),

    flattenObjectText(
      card.task
    ),

    flattenObjectText(
      card.equivalents
    ),

    flattenObjectText(
      card.conjugation
    ),

    flattenObjectText(
      card.collocations
    ),

    flattenObjectText(
      card.pronunciation
    )
  ];

  return normalizeString(
    parts
      .filter(
        Boolean
      )
      .join(
        " "
      )
  );
}


function flattenObjectText(value) {
  if (
    value === null ||
    value ===
      undefined
  ) {
    return "";
  }

  if (
    typeof value ===
      "string" ||
    typeof value ===
      "number" ||
    typeof value ===
      "boolean"
  ) {
    return String(
      value
    );
  }

  if (
    Array.isArray(
      value
    )
  ) {
    return value
      .map(
        flattenObjectText
      )
      .join(
        " "
      );
  }

  if (
    typeof value ===
      "object"
  ) {
    return Object
      .values(
        value
      )
      .map(
        flattenObjectText
      )
      .join(
        " "
      );
  }

  return "";
}


/* =========================================================
   Level Matching
========================================================= */

function cardMatchesLevel(
  card,
  selectedLevel
) {
  if (
    !card.level
  ) {
    return false;
  }

  const normalized =
    String(
      card.level
    )
      .toUpperCase()
      .replace(
        /\s+/g,
        ""
      );

  return normalized
    .includes(
      selectedLevel
        .toUpperCase()
    );
}


/* =========================================================
   Sorting
========================================================= */

function sortCards(
  cards,
  mode
) {
  const result =
    [
      ...cards
    ];

  switch (mode) {

    case "reverse":

      result.sort(
        (
          a,
          b
        ) =>
          compareWords(
            b.word,
            a.word
          )
      );

      break;


    case "sid-new":

      result.sort(
        (
          a,
          b
        ) =>
          compareSid(
            b.sid,
            a.sid
          )
      );

      break;


    case "sid-old":

      result.sort(
        (
          a,
          b
        ) =>
          compareSid(
            a.sid,
            b.sid
          )
      );

      break;


    case "level":

      result.sort(
        compareByLevel
      );

      break;


    case "alphabetical":
    default:

      result.sort(
        (
          a,
          b
        ) =>
          compareWords(
            a.word,
            b.word
          )
      );

      break;
  }

  return result;
}


function compareWords(
  a,
  b
) {
  return String(
    a ||
    ""
  ).localeCompare(
    String(
      b ||
      ""
    ),
    "de",
    {
      sensitivity:
        "base"
    }
  );
}


function compareSid(
  a,
  b
) {
  return String(
    a ||
    ""
  ).localeCompare(
    String(
      b ||
      ""
    )
  );
}


function compareByLevel(
  a,
  b
) {
  const order = {
    A1: 1,
    A2: 2,
    B1: 3,
    B2: 4,
    C1: 5,
    C2: 6
  };

  const aLevel =
    getLowestLevelRank(
      a.level,
      order
    );

  const bLevel =
    getLowestLevelRank(
      b.level,
      order
    );

  if (
    aLevel !==
    bLevel
  ) {
    return (
      aLevel -
      bLevel
    );
  }

  return compareWords(
    a.word,
    b.word
  );
}


function getLowestLevelRank(
  level,
  order
) {
  if (!level) {
    return 999;
  }

  const matches =
    String(
      level
    )
      .toUpperCase()
      .match(
        /A1|A2|B1|B2|C1|C2/g
      );

  if (
    !matches ||
    matches.length ===
      0
  ) {
    return 999;
  }

  return Math.min(
    ...matches.map(
      item =>
        order[item] ||
        999
    )
  );
}


/* =========================================================
   Dictionary List
========================================================= */

function renderDictionaryList() {
  dom.dictionaryWordList
    .innerHTML =
    "";

  const count =
    state.filteredCards
      .length;

  dom.filteredWordCount
    .textContent =
    formatWordCount(
      count
    );

  if (
    count ===
    0
  ) {
    dom.dictionaryWordList
      .innerHTML =
      `
        <div class="empty-message">
          ${escapeHtml(
            text(
              "noResults"
            )
          )}
        </div>
      `;

    return;
  }

  const visibleCount =
    Math.min(
      state.indexLimit,
      count
    );

  const fragment =
    document
      .createDocumentFragment();

  for (
    const card
    of state.filteredCards
      .slice(
        0,
        visibleCount
      )
  ) {
    fragment.appendChild(
      createCompactItem(
        card
      )
    );
  }

  dom.dictionaryWordList
    .appendChild(
      fragment
    );

  if (
    visibleCount <
    count
  ) {
    const showMoreButton =
      document.createElement(
        "button"
      );

    showMoreButton.type =
      "button";

    showMoreButton.className =
      "show-more-button";

    showMoreButton.textContent =
      `${text(
        "showMore"
      )} (${visibleCount} / ${count})`;

    showMoreButton
      .addEventListener(
        "click",
        () => {
          state.indexLimit +=
            CONFIG.indexPageSize;

          renderDictionaryList();
        }
      );

    dom.dictionaryWordList
      .appendChild(
        showMoreButton
      );
  }
}


function createCompactItem(card) {
  const button =
    document.createElement(
      "button"
    );

  button.type =
    "button";

  button.className =
    "compact-item";

  button.dataset.cardId =
    card.id;


  const word =
    document.createElement(
      "span"
    );

  word.className =
    "compact-word";

  word.textContent =
    card.word;


  const meta =
    document.createElement(
      "span"
    );

  meta.className =
    "compact-meta";

  const indicators =
    [];

  if (
    card.level
  ) {
    indicators.push(
      card.level
    );
  }

  if (
    state.bookmarks
      .has(
        card.id
      )
  ) {
    indicators.push(
      "★"
    );
  }

  const status =
    getLearningStatus(
      card.id
    );

  if (
    status ===
    "known"
  ) {
    indicators.push(
      "✓"
    );
  } else if (
    status ===
    "learning"
  ) {
    indicators.push(
      "●"
    );
  }

  meta.textContent =
    indicators.join(
      " "
    );

  button.append(
    word,
    meta
  );

  button.addEventListener(
    "click",
    () =>
      openCard(
        card.id
      )
  );

  return button;
}


function createHeadlineItem(card) {
  const button =
    document.createElement(
      "button"
    );

  button.type =
    "button";

  button.className =
    "headline-item";

  button.dataset.cardId =
    card.id;


  const word =
    document.createElement(
      "span"
    );

  word.className =
    "headline-word";

  word.textContent =
    card.word;


  const meta =
    document.createElement(
      "span"
    );

  meta.className =
    "headline-meta";

  const indicators =
    [];

  if (
    state.bookmarks
      .has(
        card.id
      )
  ) {
    indicators.push(
      "★"
    );
  }

  const status =
    getLearningStatus(
      card.id
    );

  if (
    status ===
    "known"
  ) {
    indicators.push(
      "✓"
    );
  } else if (
    status ===
    "learning"
  ) {
    indicators.push(
      "●"
    );
  }

  meta.textContent =
    indicators.join(
      " "
    );

  button.append(
    word,
    meta
  );

  button.addEventListener(
    "click",
    () =>
      openCard(
        card.id
      )
  );

  return button;
}


/* =========================================================
   Tag Filter
========================================================= */

function populateTagFilter() {
  const currentValue =
    dom.tagFilter.value;

  const tags =
    new Set();

  for (
    const card
    of state.cards
  ) {
    for (
      const tag
      of card.tags ||
      []
    ) {
      if (tag) {
        tags.add(
          tag
        );
      }
    }
  }

  while (
    dom.tagFilter
      .options.length >
    1
  ) {
    dom.tagFilter.remove(
      1
    );
  }

  const sortedTags =
    [
      ...tags
    ].sort(
      (
        a,
        b
      ) =>
        a.localeCompare(
          b,
          "de",
          {
            sensitivity:
              "base"
          }
        )
    );

  for (
    const tag
    of sortedTags
  ) {
    const option =
      document.createElement(
        "option"
      );

    option.value =
      tag;

    option.textContent =
      tag;

    dom.tagFilter
      .appendChild(
        option
      );
  }

  if (
    sortedTags.includes(
      currentValue
    )
  ) {
    dom.tagFilter.value =
      currentValue;
  }
}


/* =========================================================
   Filter Summary
========================================================= */

function renderFilterSummary() {
  const active =
    [];

  if (
    dom.searchInput
      .value
      .trim()
  ) {
    active.push(
      `${text(
        "searchPrefix"
      )}: ${
        dom.searchInput
          .value
          .trim()
      }`
    );
  }

  if (
    dom.levelFilter.value
  ) {
    active.push(
      `${text(
        "levelPrefix"
      )}: ${
        dom.levelFilter
          .value
      }`
    );
  }

  if (
    dom.posFilter.value
  ) {
    active.push(
      `${text(
        "posPrefix"
      )}: ${
        formatPosLabel(
          dom.posFilter
            .value
        )
      }`
    );
  }

  if (
    dom.freqFilter.value
  ) {
    active.push(
      `${text(
        "freqPrefix"
      )}: ${
        dom.freqFilter
          .value
      }`
    );
  }

  if (
    dom.statusFilter.value
  ) {
    active.push(
      `${text(
        "statusPrefix"
      )}: ${
        formatLearningStatus(
          dom.statusFilter
            .value
        )
      }`
    );
  }

  if (
    dom.bookmarkFilter
      .value
  ) {
    active.push(
      text(
        "bookmark"
      )
    );
  }

  if (
    dom.tagFilter.value
  ) {
    active.push(
      `${text(
        "tagPrefix"
      )}: ${
        dom.tagFilter
          .value
      }`
    );
  }

  dom.activeFilterSummary
    .textContent =
    active.length
      ? active.join(
          " · "
        )
      : "";
}


/* =========================================================
   Detail Navigation
========================================================= */

function openCard(cardId) {
  const card =
    state.cards.find(
      item =>
        item.id ===
        cardId
    );

  if (!card) {
    return;
  }

  state.selectedCard =
    card;

  renderDetail(
    card
  );

  dom.dictionaryView
    .classList.add(
      "hidden"
    );

  if (dom.quizView) {
    dom.quizView
      .classList.add(
        "hidden"
      );
  }

  dom.detailView
    .classList.remove(
      "hidden"
    );

  dom.detailView
    .setAttribute(
      "aria-hidden",
      "false"
    );

  window.scrollTo({
    top: 0,
    behavior: "auto"
  });

  const url =
    new URL(
      window.location.href
    );

  url.searchParams.set(
    "word",
    card.id
  );

  history.pushState(
    {
      cardId:
        card.id
    },
    "",
    url
  );
}


function closeDetail({
  updateHistory = true
} = {}) {
  stopDetailSpeech();

  state.selectedCard =
    null;

  dom.detailView
    .classList.add(
      "hidden"
    );

  dom.detailView
    .setAttribute(
      "aria-hidden",
      "true"
    );

  if (dom.quizView) {
    dom.quizView
      .classList.add(
        "hidden"
      );
  }

  dom.dictionaryView
    .classList.remove(
      "hidden"
    );

  if (
    updateHistory
  ) {
    const url =
      new URL(
        window.location.href
      );

    url.searchParams.delete(
      "word"
    );

    history.pushState(
      {},
      "",
      url
    );
  }
}


/* =========================================================
   Detail Rendering
========================================================= */

function renderDetail(card) {
  stopDetailSpeech();

  dom.detailWord.textContent =
    card.word ||
    "";

  renderPronunciation(
    card
  );

  renderMeta(
    card
  );

  renderTags(
    card
  );

  updateBookmarkButton(
    card
  );

  updateStatusButtons(
    card
  );

  renderLocalizedSection(
    dom.meaningSection,
    dom.detailMeaning,
    card.meaning
  );

  renderLocalizedSection(
    dom.nuanceSection,
    dom.detailNuance,
    card.nuance
  );

  renderConjugation(
    card
  );

  renderCollocations(
    card
  );

  renderLocalizedSection(
    dom.minimalSection,
    dom.detailMinimal,
    card.minimal
  );

  renderEquivalents(
    card
  );

  renderLocalizedSection(
    dom.etymologySection,
    dom.detailEtymology,
    card.etymology
  );

  renderLocalizedSection(
    dom.exampleSection,
    dom.detailExample,
    card.example
  );

  renderDetailSpeech();

  renderLocalizedSection(
    dom.taskSection,
    dom.detailTask,
    card.task
  );
}


/* =========================================================
   German Audio
========================================================= */

let activeDetailSpeech = null;

function renderDetailSpeech() {
  const wordControls = document.getElementById("detailWordAudio");
  wordControls.replaceChildren();

  const word = dom.detailWord.textContent.trim();
  if (word) {
    const variants = word === "dürfte(n)" ? ["dürfte", "dürften"] : [word];
    const status = createSpeechStatus();
    for (const variant of variants) {
      wordControls.append(createSpeakButton(variant, status, variants.length > 1));
    }
    wordControls.append(status);
  }

  const germanExamples = dom.detailExample.querySelector(".detail-german");
  if (!germanExamples?.textContent.trim()) return;

  const examples = germanExamples.textContent.trim().split(/\r?\n(?=\s*\d+[.)]\s+)/);
  germanExamples.replaceChildren();

  for (const example of examples) {
    const sentence = example.trim();
    const spoken = sentence.replace(/^\d+[.)]\s+/, "");
    const row = document.createElement("div");
    row.className = "example-audio-row";

    const content = document.createElement("span");
    content.lang = "de";
    content.textContent = sentence;

    const status = createSpeechStatus();
    row.append(content, createSpeakButton(spoken, status), status);
    germanExamples.append(row);
  }
}

function createSpeechStatus() {
  const status = document.createElement("span");
  status.className = "detail-speech-status";
  status.setAttribute("role", "status");
  return status;
}

function createSpeakButton(spoken, status, showWord = false) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "detail-speak-button";
  const label = text("speakLabel").replace("%s", () => spoken);
  button.setAttribute("aria-label", label);
  button.title = label;

  const icon = document.createElement("span");
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = "🔊";
  button.append(icon);
  if (showWord) {
    const word = document.createElement("span");
    word.lang = "de";
    word.textContent = spoken;
    button.append(word);
  }

  button.addEventListener("click", () => speakGerman(spoken, status));
  return button;
}

function stopDetailSpeech() {
  if (!activeDetailSpeech) return;
  activeDetailSpeech.finish();
  window.speechSynthesis.cancel();
}

function speakGerman(spoken, status) {
  const synth = window.speechSynthesis;
  const Utterance = window.SpeechSynthesisUtterance;
  if (!synth || typeof Utterance !== "function") {
    status.textContent = text("speechUnsupported");
    return;
  }

  stopDetailSpeech();
  const utterance = new Utterance(spoken);
  const voices = synth.getVoices();
  const voice = voices.find((item) => item.lang.toLowerCase() === "de-de")
    || voices.find((item) => /^de(?:-|$)/i.test(item.lang));
  utterance.lang = voice?.lang || "de-DE";
  utterance.rate = 0.9;
  if (voice) utterance.voice = voice;

  const request = {
    utterance,
    finish(message = "") {
      if (activeDetailSpeech !== request) return;
      clearTimeout(startTimer);
      status.textContent = message;
      activeDetailSpeech = null;
    }
  };

  const startTimer = setTimeout(() => {
    request.finish(text("speechFailed"));
    synth.cancel();
  }, 5000);
  activeDetailSpeech = request;
  status.textContent = text("speechPreparing");

  utterance.onstart = () => {
    if (activeDetailSpeech !== request) return;
    clearTimeout(startTimer);
    status.textContent = "";
  };
  utterance.onend = () => request.finish();
  utterance.onerror = ({ error }) => {
    request.finish(text(
      error === "language-unavailable" || error === "voice-unavailable"
        ? "speechVoiceUnavailable"
        : "speechFailed"
    ));
  };

  try {
    synth.speak(utterance);
  } catch {
    request.finish(text("speechFailed"));
  }
}


/* =========================================================
   Pronunciation
========================================================= */

function renderPronunciation(card) {
  const pronunciation =
    getPronunciationText(
      card
    );

  if (!pronunciation) {
    dom.detailPronunciation
      .textContent =
      "";

    dom.detailPronunciation
      .classList.add(
        "hidden"
      );

    return;
  }

  dom.detailPronunciation
    .textContent =
    pronunciation;

  dom.detailPronunciation
    .classList.remove(
      "hidden"
    );
}


function getPronunciationText(card) {
  const value =
    card.pronunciation;

  if (!value) {
    return "";
  }

  if (
    typeof value ===
    "string"
  ) {
    return value;
  }

  if (
    typeof value ===
    "object"
  ) {
    if (
      value.ipa
    ) {
      return value.ipa;
    }

    if (
      value.IPA
    ) {
      return value.IPA;
    }
  }

  return "";
}


/* =========================================================
   Meta
========================================================= */

function renderMeta(card) {
  const parts =
    [];

  if (
    card.grammar?.pos
  ) {
    parts.push(
      formatPosLabel(
        card.grammar.pos
      )
    );
  }

  if (
    card.grammar?.gender
  ) {
    parts.push(
      formatGender(
        card.grammar.gender
      )
    );
  }

  if (
    card.level
  ) {
    parts.push(
      card.level
    );
  }

  if (
    card.freq
  ) {
    parts.push(
      card.freq
    );
  }

  if (
    card.sid
  ) {
    parts.push(
      card.sid
    );
  }

  dom.detailMeta
    .textContent =
    parts.join(
      " · "
    );
}


function formatPosLabel(pos) {
  const labels = {
    noun: "N",
    verb: "V",
    adj: "Adj",
    adv: "Adv",
    prep: "Prep",
    conj: "Conj",
    pron: "Pron",
    particle:
      "Partikel",
    interj:
      "Interj",
    phrase:
      "Phrase",
    idiom:
      "Redewendung"
  };

  return (
    labels[pos] ||
    pos
  );
}


function formatGender(gender) {
  const labels = {
    m: "Mask.",
    f: "Fem.",
    n: "Neutr.",
    "m/f": "m/f"
  };

  return (
    labels[gender] ||
    gender
  );
}


/* =========================================================
   Tags
========================================================= */

function renderTags(card) {
  dom.detailTags
    .innerHTML =
    "";

  if (
    !Array.isArray(
      card.tags
    ) ||
    card.tags.length ===
      0
  ) {
    return;
  }

  for (
    const tag
    of card.tags
  ) {
    const span =
      document.createElement(
        "span"
      );

    span.className =
      "tag-chip";

    span.textContent =
      tag;

    dom.detailTags
      .appendChild(
        span
      );
  }
}


/* =========================================================
   Localized Sections
========================================================= */
function renderLocalizedSection(
  sectionElement,
  targetElement,
  value
) {
  if (
    !value ||
    typeof value !== "object"
  ) {
    sectionElement.classList.add(
      "hidden"
    );

    targetElement.innerHTML =
      "";

    return;
  }


  /* =======================================================
     DE mode
     German only
  ======================================================== */

  if (
    state.uiLanguage === "de"
  ) {
    if (
      !value.de
    ) {
      sectionElement.classList.add(
        "hidden"
      );

      targetElement.innerHTML =
        "";

      return;
    }

    sectionElement.classList.remove(
      "hidden"
    );

    targetElement.innerHTML =
      "";

    const de =
      document.createElement(
        "div"
      );

    de.className =
      "detail-german";

    de.textContent =
      value.de;

    targetElement.appendChild(
      de
    );

    return;
  }


  /* =======================================================
     JP mode
     Japanese first + German below
  ======================================================== */

  if (
    !value.ja &&
    !value.de
  ) {
    sectionElement.classList.add(
      "hidden"
    );

    targetElement.innerHTML =
      "";

    return;
  }

  sectionElement.classList.remove(
    "hidden"
  );

  targetElement.innerHTML =
    "";


  if (
    value.ja
  ) {
    const ja =
      document.createElement(
        "div"
      );

    ja.className =
      "detail-japanese";

    ja.textContent =
      value.ja;

    targetElement.appendChild(
      ja
    );
  }


  if (
    value.de
  ) {
    const de =
      document.createElement(
        "div"
      );

    de.className =
      "detail-german";

    de.textContent =
      value.de;

    targetElement.appendChild(
      de
    );
  }
}

/* =========================================================
   Equivalents
========================================================= */

function renderEquivalents(card) {
  const equivalents =
    card.equivalents;

  if (
    !equivalents ||
    typeof equivalents !==
      "object" ||
    Object.keys(
      equivalents
    ).length ===
      0
  ) {
    dom.equivalentsSection
      .classList.add(
        "hidden"
      );

    dom.detailEquivalents
      .innerHTML =
      "";

    return;
  }

  dom.equivalentsSection
    .classList.remove(
      "hidden"
    );

  dom.detailEquivalents
    .innerHTML =
    "";

  const wrapper =
    document.createElement(
      "div"
    );

  wrapper.className =
    "equivalent-list";

  const languageOrder = [
    "en",
    "it",
    "fr",
    "es"
  ];

  const keys =
    Object.keys(
      equivalents
    )
      .sort(
        (
          a,
          b
        ) => {
          const aIndex =
            languageOrder
              .indexOf(
                a
              );

          const bIndex =
            languageOrder
              .indexOf(
                b
              );

          const aRank =
            aIndex === -1
              ? 999
              : aIndex;

          const bRank =
            bIndex === -1
              ? 999
              : bIndex;

          return (
            aRank -
            bRank
          );
        }
      );

  for (
    const lang
    of keys
  ) {
    const values =
      equivalents[
        lang
      ];

    const valueText =
      Array.isArray(
        values
      )
        ? values.join(
            ", "
          )
        : String(
            values ||
            ""
          );

    if (
      !valueText
    ) {
      continue;
    }

    const row =
      document.createElement(
        "div"
      );

    row.className =
      "equivalent-row";


    const label =
      document.createElement(
        "div"
      );

    label.className =
      "equivalent-lang";

    label.textContent =
      lang;


    const value =
      document.createElement(
        "div"
      );

    value.className =
      "equivalent-values";

    value.textContent =
      valueText;


    row.append(
      label,
      value
    );

    wrapper.appendChild(
      row
    );
  }

  dom.detailEquivalents
    .appendChild(
      wrapper
    );
}


/* =========================================================
   Conjugation
========================================================= */

function renderConjugation(card) {
  const conjugation =
    card.conjugation;

  if (
    !conjugation ||
    typeof conjugation !==
      "object"
  ) {
    dom.conjugationSection
      .classList.add(
        "hidden"
      );

    dom.detailConjugation
      .innerHTML =
      "";

    return;
  }

  dom.conjugationSection
    .classList.remove(
      "hidden"
    );

  dom.detailConjugation
    .innerHTML =
    "";

  const wrapper =
    document.createElement(
      "div"
    );

  wrapper.className =
    "conjugation-block";


  if (
    Array.isArray(
      conjugation.variants
    )
  ) {
    for (
      const variant
      of conjugation.variants
    ) {
      wrapper.appendChild(
        createConjugationVariant(
          variant
        )
      );
    }
  } else {
    wrapper.appendChild(
      createConjugationVariant(
        conjugation
      )
    );
  }

  dom.detailConjugation
    .appendChild(
      wrapper
    );
}


function createConjugationVariant(
  data
) {
  const container =
    document.createElement(
      "div"
    );

  container.className =
    "conjugation-variant";


  const titleParts =
    [];

  if (
    data.meaning
  ) {
    titleParts.push(
      data.meaning
    );
  }

  if (
    data.stress
  ) {
    titleParts.push(
      data.stress
    );
  }

  if (
    titleParts.length >
    0
  ) {
    const title =
      document.createElement(
        "div"
      );

    title.className =
      "conjugation-variant-title";

    title.textContent =
      titleParts.join(
        " · "
      );

    container.appendChild(
      title
    );
  }


  const grid =
    document.createElement(
      "div"
    );

  grid.className =
    "conjugation-grid";


  const rows = [
    [
      "Präsens",
      data.present
    ],

    [
      "Präteritum",
      data.preterite
    ],

    [
      "Perfekt",
      data.perfect
    ],

    [
      "Partizip II",
      data.participle2
    ],

    [
      "Trennbar",
      formatBoolean(
        data.separable
      )
    ]
  ];


  for (
    const [
      label,
      value
    ]
    of rows
  ) {
    if (
      value === "" ||
      value === null ||
      value ===
        undefined
    ) {
      continue;
    }

    const labelElement =
      document.createElement(
        "div"
      );

    labelElement.className =
      "conjugation-label";

    labelElement.textContent =
      label;


    const valueElement =
      document.createElement(
        "div"
      );

    valueElement.className =
      "conjugation-value";

    valueElement.textContent =
      value;


    grid.append(
      labelElement,
      valueElement
    );
  }

  container.appendChild(
    grid
  );

  return container;
}


function formatBoolean(value) {
  if (
    value ===
    true
  ) {
    return "ja";
  }

  if (
    value ===
    false
  ) {
    return "nein";
  }

  return value;
}


/* =========================================================
   Collocations
========================================================= */

function renderCollocations(card) {
  const collocations =
    card.collocations;

  if (
    !collocations
  ) {
    hideCollocations();

    return;
  }


  /* Array format */

  if (
    Array.isArray(
      collocations
    )
  ) {
    if (
      collocations.length ===
      0
    ) {
      hideCollocations();

      return;
    }

    renderCollocationArray(
      collocations
    );

    return;
  }


  /* Localized object format */

  if (
    typeof collocations ===
      "object" &&
    (
      collocations.ja ||
      collocations.de
    )
  ) {
    renderLocalizedSection(
      dom.collocationsSection,
      dom.detailCollocations,
      collocations
    );

    return;
  }


  /* String */

  if (
    typeof collocations ===
      "string"
  ) {
    dom.collocationsSection
      .classList.remove(
        "hidden"
      );

    dom.detailCollocations
      .textContent =
      collocations;

    return;
  }


  hideCollocations();
}


function hideCollocations() {
  dom.collocationsSection
    .classList.add(
      "hidden"
    );

  dom.detailCollocations
    .innerHTML =
    "";
}

function renderCollocationArray(
  collocations
) {
  dom.collocationsSection
    .classList.remove(
      "hidden"
    );

  dom.detailCollocations
    .innerHTML =
    "";

  const wrapper =
    document.createElement(
      "div"
    );

  wrapper.className =
    "collocation-list";


  for (
    const item
    of collocations
  ) {
    if (!item) {
      continue;
    }


    /* =====================================================
       Simple string
    ====================================================== */

    if (
      typeof item ===
      "string"
    ) {
      const simple =
        document.createElement(
          "div"
        );

      simple.className =
        "collocation-item";

      simple.textContent =
        item;

      wrapper.appendChild(
        simple
      );

      continue;
    }


    if (
      typeof item !==
      "object"
    ) {
      continue;
    }


    const container =
      document.createElement(
        "div"
      );

    container.className =
      "collocation-item";


    /* =====================================================
       German collocation
       Always shown
    ====================================================== */

    if (
      item.de
    ) {
      const de =
        document.createElement(
          "div"
        );

      de.className =
        "collocation-de";

      de.textContent =
        item.de;

      container.appendChild(
        de
      );
    }


    /* =====================================================
       Japanese translation
       JP mode only
    ====================================================== */

    if (
      state.uiLanguage ===
        "ja" &&
      item.ja
    ) {
      const ja =
        document.createElement(
          "div"
        );

      ja.className =
        "collocation-ja";

      ja.textContent =
        item.ja;

      container.appendChild(
        ja
      );
    }


    /* =====================================================
       Optional note

       DE mode:
       show only German note if note is multilingual

       JP mode:
       show Japanese note if available,
       otherwise German note
    ====================================================== */

    if (
      item.note
    ) {
      let noteText =
        "";

      if (
        typeof item.note ===
          "string"
      ) {
        /*
          Existing simple notes remain supported.
          Because language cannot be determined,
          show them in JP mode only.
        */
        if (
          state.uiLanguage ===
          "ja"
        ) {
          noteText =
            item.note;
        }
      } else if (
        typeof item.note ===
          "object"
      ) {
        if (
          state.uiLanguage ===
            "de"
        ) {
          noteText =
            item.note.de ||
            "";
        } else {
          noteText =
            item.note.ja ||
            item.note.de ||
            "";
        }
      }

      if (
        noteText
      ) {
        const note =
          document.createElement(
            "div"
          );

        note.className =
          "collocation-note";

        note.textContent =
          noteText;

        container.appendChild(
          note
        );
      }
    }


    if (
      container.childNodes
        .length >
      0
    ) {
      wrapper.appendChild(
        container
      );
    }
  }


  if (
    wrapper.childNodes
      .length ===
    0
  ) {
    hideCollocations();

    return;
  }


  dom.detailCollocations
    .appendChild(
      wrapper
    );
}

/* =========================================================
   Bookmark
========================================================= */

function toggleBookmark() {
  const card =
    state.selectedCard;

  if (!card) {
    return;
  }

  if (
    state.bookmarks
      .has(
        card.id
      )
  ) {
    state.bookmarks
      .delete(
        card.id
      );

    showToast(
      text(
        "bookmarkRemoved"
      )
    );
  } else {
    state.bookmarks
      .add(
        card.id
      );

    showToast(
      text(
        "bookmarked"
      )
    );
  }

  saveBookmarks();

  updateBookmarkButton(
    card
  );

  renderTodayWords();

  applyFilters({
    keepIndexLimit: true
  });
}


function updateBookmarkButton(card) {
  const bookmarked =
    state.bookmarks
      .has(
        card.id
      );

  dom.bookmarkButton
    .textContent =
    bookmarked
      ? "★"
      : "☆";

  dom.bookmarkButton
    .classList.toggle(
      "active",
      bookmarked
    );

  dom.bookmarkButton
    .setAttribute(
      "aria-pressed",
      bookmarked
        ? "true"
        : "false"
    );
}


/* =========================================================
   Learning Status
========================================================= */

function getLearningStatus(cardId) {
  const value =
    state.learningStatus[
      cardId
    ];

  if (
    value ===
      "known" ||
    value ===
      "learning"
  ) {
    return value;
  }

  return "unset";
}


function setLearningStatus(
  status
) {
  const card =
    state.selectedCard;

  if (!card) {
    return;
  }

  if (
    status ===
    "unset"
  ) {
    delete state
      .learningStatus[
        card.id
      ];
  } else {
    state.learningStatus[
      card.id
    ] =
      status;
  }

  saveLearningStatus();

  updateStatusButtons(
    card
  );

  renderTodayWords();

  applyFilters({
    keepIndexLimit: true
  });


  if (
    status ===
    "known"
  ) {
    showToast(
      text(
        "setKnown"
      )
    );
  } else if (
    status ===
    "learning"
  ) {
    showToast(
      text(
        "setLearning"
      )
    );
  } else {
    showToast(
      text(
        "setUnset"
      )
    );
  }
}


function updateStatusButtons(card) {
  const status =
    getLearningStatus(
      card.id
    );

  const buttons = [
    dom.statusUnsetButton,
    dom.statusKnownButton,
    dom.statusLearningButton
  ];

  for (
    const button
    of buttons
  ) {
    button.classList
      .toggle(
        "active",
        button.dataset
          .status ===
          status
      );
  }
}


function formatLearningStatus(
  status
) {
  if (
    status ===
    "known"
  ) {
    return text(
      "known"
    );
  }

  if (
    status ===
    "learning"
  ) {
    return text(
      "learning"
    );
  }

  return text(
    "unset"
  );
}


/* =========================================================
   Reset Filters
========================================================= */

function resetFilters() {
  dom.searchInput.value =
    "";

  dom.levelFilter.value =
    "";

  dom.posFilter.value =
    "";

  dom.freqFilter.value =
    "";

  dom.statusFilter.value =
    "";

  dom.bookmarkFilter.value =
    "";

  dom.tagFilter.value =
    "";

  dom.sortSelect.value =
    "alphabetical";

  applyFilters();
}


/* =========================================================
   Counts
========================================================= */

function updateGlobalWordCount() {
  if (
    !dom.wordCount
  ) {
    return;
  }

  dom.wordCount.textContent =
    formatWordCount(
      state.cards.length
    );
}


function formatWordCount(
  count
) {
  if (
    state.uiLanguage ===
    "de"
  ) {
    return `${count} ${
      count === 1
        ? "Wort"
        : "Wörter"
    }`;
  }

  return `${count}語`;
}


/* =========================================================
   URL / History
========================================================= */

function handleInitialUrlState() {
  const url =
    new URL(
      window.location.href
    );

  const cardId =
    url.searchParams
      .get(
        "word"
      );

  if (!cardId) {
    return;
  }

  const exists =
    state.cards.some(
      card =>
        card.id ===
        cardId
    );

  if (
    exists
  ) {
    openCardWithoutHistory(
      cardId
    );
  }
}


function openCardWithoutHistory(
  cardId
) {
  const card =
    state.cards.find(
      item =>
        item.id ===
        cardId
    );

  if (!card) {
    return;
  }

  state.selectedCard =
    card;

  renderDetail(
    card
  );

  dom.dictionaryView
    .classList.add(
      "hidden"
    );

  dom.detailView
    .classList.remove(
      "hidden"
    );

  dom.detailView
    .setAttribute(
      "aria-hidden",
      "false"
    );
}


window.addEventListener(
  "popstate",
  () => {
    const url =
      new URL(
        window.location.href
      );

    const cardId =
      url.searchParams
        .get(
          "word"
        );

    if (
      cardId
    ) {
      openCardWithoutHistory(
        cardId
      );
    } else {
      closeDetail({
        updateHistory:
          false
      });
    }
  }
);


/* =========================================================
   Events
========================================================= */

function bindEvents() {

  dom.searchInput
    .addEventListener(
      "input",
      applyFilters
    );


  dom.clearSearchButton
    .addEventListener(
      "click",
      () => {
        dom.searchInput.value =
          "";

        applyFilters();

        dom.searchInput
          .focus();
      }
    );


  const filters = [
    dom.levelFilter,
    dom.posFilter,
    dom.freqFilter,
    dom.statusFilter,
    dom.bookmarkFilter,
    dom.tagFilter,
    dom.sortSelect
  ];

  for (
    const element
    of filters
  ) {
    element.addEventListener(
      "change",
      applyFilters
    );
  }


  dom.resetFiltersButton
    .addEventListener(
      "click",
      resetFilters
    );


  dom.refreshTodayButton
    .addEventListener(
      "click",
      () => {
        generateTodayWords();

        renderTodayWords();

        showToast(
          text(
            "refreshToday"
          )
        );
      }
    );


  dom.languageToggle
    .addEventListener(
      "click",
      toggleUiLanguage
    );


  dom.themeToggle
    .addEventListener(
      "click",
      toggleTheme
    );


  dom.backToDictionaryButton
    .addEventListener(
      "click",
      () => {
        if (
          history.state &&
          history.state
            .cardId
        ) {
          history.back();
        } else {
          closeDetail();
        }
      }
    );


  if (dom.quizButton) {
    dom.quizButton
      .addEventListener(
        "click",
        showQuiz
      );
  }

  if (dom.quizBackButton) {
    dom.quizBackButton
      .addEventListener(
        "click",
        () => {
          closeDetail({
            updateHistory: false
          });
        }
      );
  }

  dom.bookmarkButton
    .addEventListener(
      "click",
      toggleBookmark
    );


  dom.statusUnsetButton
    .addEventListener(
      "click",
      () =>
        setLearningStatus(
          "unset"
        )
    );


  dom.statusKnownButton
    .addEventListener(
      "click",
      () =>
        setLearningStatus(
          "known"
        )
    );


  dom.statusLearningButton
    .addEventListener(
      "click",
      () =>
        setLearningStatus(
          "learning"
        )
    );
}


/* =========================================================
   Toast
========================================================= */

let toastTimer =
  null;


function showToast(message) {
  if (
    toastTimer
  ) {
    clearTimeout(
      toastTimer
    );
  }

  dom.toast.textContent =
    message;

  dom.toast.classList.remove(
    "hidden"
  );

  toastTimer =
    setTimeout(
      () => {
        dom.toast
          .classList.add(
            "hidden"
          );
      },
      1800
    );
}


/* =========================================================
   Fatal Error
========================================================= */

function showFatalError(
  message
) {
  dom.todayWordList
    .innerHTML =
    `
      <div class="empty-message">
        ${escapeHtml(
          message
        )}
      </div>
    `;

  dom.dictionaryWordList
    .innerHTML =
    `
      <div class="empty-message">
        ${escapeHtml(
          message
        )}
      </div>
    `;

  dom.wordCount
    .textContent =
    "Error";
}


/* =========================================================
   Utility
========================================================= */

function normalizeString(
  value
) {
  return String(
    value ??
    ""
  )
    .normalize(
      "NFKC"
    )
    .toLocaleLowerCase(
      "de-DE"
    )
    .trim();
}


function escapeHtml(
  value
) {
  return String(
    value
  )
    .replace(
      /&/g,
      "&amp;"
    )
    .replace(
      /</g,
      "&lt;"
    )
    .replace(
      />/g,
      "&gt;"
    )
    .replace(
      /"/g,
      "&quot;"
    )
    .replace(
      /'/g,
      "&#039;"
    );
}


/* =========================================================
   Quiz
   10 questions: half meaning 4-choice, half example cloze.
   Cloze only when the headword or an inflected form appears
   verbatim in the German example; otherwise meaning fallback.
========================================================= */

const QUIZ = {
  scope: "all",
  questions: [],
  index: 0,
  score: 0,
  answered: false,
  chosenIndex: -1,
  finished: false,
  wrong: []
};

function quizShuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function quizTextList(value) {
  if (Array.isArray(value)) {
    return value
      .map(item => String(item ?? "").trim())
      .filter(Boolean);
  }
  if (typeof value === "string" && value.trim()) {
    return [value.trim()];
  }
  return [];
}

function quizGlossFor(card, lang) {
  card._quizGloss = card._quizGloss || {};
  if (card._quizGloss[lang] !== undefined) {
    return card._quizGloss[lang];
  }
  const senses =
    quizTextList(card.meaning?.[lang]).length
      ? quizTextList(card.meaning?.[lang])
      : quizTextList(card.meaning?.ja);
  const first = senses[0] || "";
  const head = first.split(lang === "de" ? "." : "。")[0].trim();
  card._quizGloss[lang] = head || first;
  return card._quizGloss[lang];
}

function quizGloss(card) {
  return quizGlossFor(
    card,
    state.uiLanguage === "de" ? "de" : "ja"
  );
}

function quizGlossAll(card) {
  const lang = state.uiLanguage === "de" ? "de" : "ja";
  const senses = (
    quizTextList(card.meaning?.[lang]).length
      ? quizTextList(card.meaning?.[lang])
      : quizTextList(card.meaning?.ja)
  )
    .map(sense => sense.replace(/[。.]$/, "").trim())
    .filter(Boolean);
  return senses.length ? senses.join(" ／ ") : quizGloss(card);
}

function quizCleanWord(word) {
  return String(word || "")
    .replace(/[·•]/g, "")
    .replace(/\([^)]*\)/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function quizStripArticle(text) {
  return String(text || "")
    .trim()
    .replace(/^(der|die|das|den|dem|des|ein|eine|einen|einem|einer)\s+/i, "")
    .trim();
}

function quizNormalizeWord(word) {
  return normalizeString(quizStripArticle(quizCleanWord(word)));
}

/* Near-synonyms etc. that must never appear as distractors:
   minimal-contrast headwords, antonyms, related words, word family. */
function quizRelatedWords(card) {
  if (card._quizRelated) return card._quizRelated;
  const related = new Set();
  const add = value => {
    const cleaned = quizCleanWord(value);
    if (!cleaned || cleaned.length > 60) return;
    related.add(quizNormalizeWord(cleaned));
    const last = cleaned.split(/\s+/).pop();
    if (last) related.add(quizNormalizeWord(last));
  };
  const minimalTexts = [
    ...quizTextList(card.minimal?.ja),
    ...quizTextList(card.minimal?.de)
  ];
  for (const textValue of minimalTexts) {
    for (const segment of textValue.split(/[／/;；\n]/)) {
      const head = segment.split(/[＝=：:]/)[0];
      if (head && /[A-Za-zÄÖÜäöüß]/.test(head)) add(head);
    }
  }
  const grammar = card.grammar || {};
  for (const key of ["antonyms", "antonym", "related_words", "word_family"]) {
    const value = grammar[key];
    if (Array.isArray(value)) value.forEach(add);
    else if (typeof value === "string") add(value);
  }
  card._quizRelated = related;
  return related;
}

function quizMeaningTokens(card) {
  if (card._quizTokens) return card._quizTokens;
  const texts = [
    ...quizTextList(card.meaning?.ja),
    ...quizTextList(card.meaning?.de)
  ];
  const stop = new Set([
    "する", "している", "される", "こと", "もの", "ように", "ため",
    "から", "まで", "ある", "いる", "なる", "れる", "られる",
    "させる", "として", "について", "において", "という",
    "der", "die", "das", "den", "dem", "des", "ein", "eine",
    "einen", "einem", "einer", "und", "oder", "ist", "sind",
    "wird", "werden", "mit", "von", "zu", "im", "in", "am",
    "an", "auf", "für", "als", "auch", "sich", "es", "er",
    "sie", "man", "nicht", "nur", "so", "wie", "bei", "nach",
    "vor", "über", "unter", "durch", "um", "beim", "vom",
    "zur", "zum", "dass", "wenn", "aber", "noch", "schon",
    "sehr", "mehr", "bezeichnet", "beschreibt", "bedeutet"
  ]);
  const tokens = new Set();
  for (const textValue of texts) {
    const parts = textValue
      .toLowerCase()
      .split(/[^a-zäöüß\u3040-\u30ff\u4e00-\u9fff]+/);
    for (const token of parts) {
      if (token.length < 2 || stop.has(token)) continue;
      if (/[\u3040-\u30ff\u4e00-\u9fff]/.test(token)) {
        tokens.add(token);
        for (let i = 0; i + 2 <= token.length; i++) {
          const bigram = token.slice(i, i + 2);
          if (!stop.has(bigram)) tokens.add(bigram);
        }
      } else if (token.length >= 3) {
        tokens.add(token);
        const stem = token.replace(/(en|er|es|e|s|n)$/, "");
        if (stem.length >= 4) tokens.add(stem);
      }
    }
  }
  card._quizTokens = tokens;
  return tokens;
}

function quizMeaningOverlap(a, b) {
  let shared = 0;
  for (const token of a) if (b.has(token)) shared++;
  return shared;
}

function quizLevelsOf(card) {
  return new Set(
    String(card.level || "")
      .toUpperCase()
      .match(/A1|A2|B1|B2|C1|C2/g) || []
  );
}

function quizPosOf(card) {
  const pos = String(card.grammar?.pos || "").toLowerCase();
  return pos === "adverb" ? "adv" : pos;
}

function quizUsableDistractors(card) {
  if (card._quizUsable) return card._quizUsable;
  const related = quizRelatedWords(card);
  const ownTokens = quizMeaningTokens(card);
  const ownWord = quizNormalizeWord(card.word);
  const usable = state.cards.filter(other =>
    other !== card &&
    quizNormalizeWord(other.word) !== ownWord &&
    !related.has(quizNormalizeWord(other.word)) &&
    !quizRelatedWords(other).has(ownWord) &&
    quizMeaningOverlap(ownTokens, quizMeaningTokens(other)) < 2 &&
    quizGlossFor(other, "ja") &&
    quizGlossFor(other, "ja") !== quizGlossFor(card, "ja") &&
    quizGlossFor(other, "de") !== quizGlossFor(card, "de")
  );
  card._quizUsable = usable;
  return usable;
}

function quizDistractors(card, keyOf) {
  const usable = quizUsableDistractors(card);
  const levels = quizLevelsOf(card);
  const pos = quizPosOf(card);
  const sameLevel = other =>
    [...quizLevelsOf(other)].some(level => levels.has(level));
  const samePos = other => pos && quizPosOf(other) === pos;
  const tiers = [
    usable.filter(other => sameLevel(other) && samePos(other)),
    usable.filter(other => samePos(other)),
    usable.filter(other => sameLevel(other)),
    usable
  ];
  const picked = [];
  const seen = new Set([keyOf(card)]);
  for (const tier of tiers) {
    for (const other of quizShuffle(tier)) {
      const key = keyOf(other);
      if (!key || seen.has(key)) continue;
      seen.add(key);
      picked.push(other);
      if (picked.length === 3) return picked;
    }
  }
  return picked;
}

/* Inflected forms that may appear verbatim in the example. */
function quizForms(card) {
  const forms = [];
  const seen = new Set();
  const add = (form, kind) => {
    const cleaned = String(form || "")
      .replace(/[!?…]+$/g, "")
      .trim();
    if (cleaned.length < 2) return;
    const key = cleaned.toLowerCase() + "|" + kind;
    if (seen.has(key)) return;
    seen.add(key);
    forms.push({ form: cleaned, kind });
  };

  const base = quizCleanWord(card.word);
  const alternatives = base.split(/\s*\/\s*/).filter(Boolean);
  for (const alt of alternatives) add(alt, "base");
  const single = alternatives.length === 1 && !/\s/.test(alternatives[0])
    ? alternatives[0]
    : null;
  const grammar = card.grammar || {};
  const pos = quizPosOf(card);

  if (grammar.plural) {
    add(quizStripArticle(quizTextList(grammar.plural)[0] || grammar.plural), "plural");
  }
  if (grammar.genitive) {
    add(quizStripArticle(grammar.genitive), "noun-case");
  }
  const walkDeclension = value => {
    if (typeof value === "string") {
      add(quizStripArticle(value), "noun-case");
    } else if (value && typeof value === "object") {
      Object.values(value).forEach(walkDeclension);
    }
  };
  walkDeclension(grammar.declension);

  if (grammar.comparative) {
    add(String(grammar.comparative).split(/\s+/).pop(), "comparative");
  }
  if (grammar.superlative) {
    add(String(grammar.superlative).split(/\s+/).pop(), "superlative");
  }
  if (grammar.praeteritum) add(grammar.praeteritum, "verb-form");
  if (grammar.perfekt) {
    add(String(grammar.perfekt).split(/\s+/).pop(), "participle");
  }

  const stopTokens = new Set([
    "ich", "du", "er", "sie", "es", "wir", "ihr", "Sie",
    "habe", "hast", "hat", "haben", "habt", "bin", "bist",
    "ist", "sind", "seid", "war", "wird", "werden", "würde",
    "würdest", "würden", "würdet", "zu", "am", "um", "aus",
    "ein", "an", "auf", "vor", "nach", "mit", "sich", "worden"
  ]);
  const walkConjugation = (value, key) => {
    if (key === "note" || key === "examples" || key === "passive") return;
    if (typeof value === "string") {
      for (const token of value.split(/[\s.]+/)) {
        const cleaned = token.replace(/[!?…]+$/g, "");
        if (cleaned.length >= 3 && !stopTokens.has(cleaned)) {
          add(cleaned, key === "participle2" ? "participle" : "verb-form");
        }
      }
    } else if (value && typeof value === "object") {
      for (const [childKey, child] of Object.entries(value)) {
        walkConjugation(child, childKey);
      }
    }
  };
  walkConjugation(card.conjugation, "");
  walkConjugation(grammar.conjugation, "");

  if (single && pos === "verb" && /(en|n)$/.test(single)) {
    const stem = quizVerbStem(single);
    for (const ending of ["e", "st", "t", "te", "test", "tet", "ten", "end",
                          "est", "et", "ete", "etest", "etet", "eten"]) {
      add(stem + ending, "verb-form");
    }
    if (!/ieren$/.test(single) &&
        !/^(be|ver|er|ent|emp|zer|miss|ge)/.test(single)) {
      add("ge" + stem + "t", "participle");
      add("ge" + stem + "et", "participle");
    }
  }
  if (single && pos === "adj") {
    for (const ending of ["e", "en", "em", "er", "es", "n", "m", "r", "s"]) {
      add(single + ending, "adj-ending");
    }
    add(single + (single.endsWith("e") ? "r" : "er"), "comparative");
    add(single + "sten", "superlative");
    add(single + "esten", "superlative");
  }
  if (single && pos === "noun") {
    add(single + "s", "noun-case");
    add(single + "es", "noun-case");
    add(single + "n", "noun-case");
  }
  return forms.sort((a, b) => b.form.length - a.form.length);
}

function quizVerbStem(infinitive) {
  const word = quizCleanWord(infinitive).split(/\s+/).pop() || "";
  if (/eln$/.test(word)) return word.slice(0, -1);
  if (/en$/.test(word)) return word.slice(0, -2);
  if (/n$/.test(word)) return word.slice(0, -1);
  return word;
}

function quizEscapeRegExp(textValue) {
  return textValue.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function quizCloze(card) {
  const examples = quizTextList(card.example?.de).length
    ? quizTextList(card.example?.de)
    : quizTextList(card.example?.ja);
  if (!examples.length) return null;
  const segments = [];
  for (const example of examples) {
    for (const part of example.split(/[①②③④⑤\n]/)) {
      const segment = part.replace(/^\s*\d+\.\s*/, "").trim();
      if (segment.length >= 8) segments.push(segment);
    }
  }
  const base = quizCleanWord(card.word).toLowerCase();
  for (const segment of segments) {
    for (const { form, kind } of quizForms(card)) {
      const pattern = new RegExp(
        "(?<![A-Za-zÄÖÜäöüß])" +
          quizEscapeRegExp(form) +
          "(?![A-Za-zÄÖÜäöüß])",
        "i"
      );
      const match = segment.match(pattern);
      if (!match) continue;
      const sentence = segment.replace(pattern, "_____");
      /* Another occurrence would give the answer away. */
      if (base && sentence.toLowerCase().includes(base)) continue;
      return {
        sentence,
        full: segment,
        matched: match[0],
        kind,
        capitalized:
          /^[A-ZÄÖÜ]/.test(match[0]) &&
          (segment.startsWith(match[0]) ||
            /[.!?]\s+$/.test(segment.slice(0, match.index)))
      };
    }
  }
  return null;
}

/* Adjust a distractor label to the form the blank takes,
   as far as regular German morphology allows mechanically. */
function quizInflectChoice(other, question) {
  const card = question.card;
  const matched = question.matched;
  const base = quizCleanWord(card.word).split(/\s*\/\s*/)[0];
  const otherBase = quizCleanWord(other.word).split(/\s*\/\s*/)[0];
  const otherSingle = !/\s/.test(otherBase) ? otherBase : null;
  let label = otherBase;

  const lowerMatched = matched.toLowerCase();
  const lowerBase = base.toLowerCase();

  if (lowerMatched !== lowerBase && otherSingle) {
    if (question.kind === "plural") {
      const plural = other.grammar?.plural
        ? quizStripArticle(
            quizTextList(other.grammar.plural)[0] || other.grammar.plural
          )
        : "";
      if (plural && !/\s/.test(plural)) {
        label = plural;
      } else if (lowerMatched.startsWith(lowerBase)) {
        const suffix = matched.slice(base.length);
        if (suffix === "en" && otherSingle.endsWith("e")) {
          label = otherSingle + "n";
        } else if (
          suffix === "en" &&
          /(schaft|heit|keit|ung|tion|tät)$/.test(otherSingle)
        ) {
          label = otherSingle + "en";
        } else if (suffix === "n" || suffix === "s" || suffix === "e") {
          label = otherSingle + suffix;
        }
        /* Otherwise keep the dictionary form; the cloze note says so. */
      }
    } else if (question.kind === "comparative") {
      label = other.grammar?.comparative
        ? String(other.grammar.comparative).split(/\s+/).pop()
        : otherSingle + (otherSingle.endsWith("e") ? "r" : "er");
    } else if (question.kind === "superlative") {
      label = other.grammar?.superlative
        ? String(other.grammar.superlative).split(/\s+/).pop()
        : otherSingle + (/[dt]$/.test(otherSingle) ? "esten" : "sten");
    } else if (question.kind === "adj-ending" &&
               lowerMatched.startsWith(lowerBase)) {
      const ending = matched.slice(base.length);
      label = otherSingle.endsWith("e") && ending.startsWith("e")
        ? otherSingle.slice(0, -1) + ending
        : otherSingle + ending;
    } else if (question.kind === "noun-case" &&
               lowerMatched.startsWith(lowerBase)) {
      label = otherSingle + matched.slice(base.length);
    } else if (question.kind === "participle") {
      const otherParticiple = quizForms(other)
        .find(item => item.kind === "participle");
      if (otherParticiple) {
        label = otherParticiple.form;
      } else if (/^ge/.test(lowerMatched) && quizPosOf(other) === "verb") {
        const stem = quizVerbStem(otherSingle);
        label = /ieren$/.test(otherSingle) ||
                /^(be|ver|er|ent|emp|zer|miss|ge)/.test(otherSingle)
          ? stem + "t"
          : "ge" + stem + (/[dt]$/.test(stem) ? "et" : "t");
      }
    } else if (question.kind === "verb-form" &&
               quizPosOf(card) === "verb" &&
               quizPosOf(other) === "verb") {
      const stem = quizVerbStem(base);
      if (lowerMatched.startsWith(stem.toLowerCase())) {
        let ending = matched.slice(stem.length);
        const otherStem = quizVerbStem(otherSingle);
        if (/[dt]$/.test(otherStem) &&
            /^(st|t|te|test|tet|ten)$/.test(ending)) {
          ending = "e" + ending;
        }
        if (/^(e|st|t|te|test|tet|ten|end|est|et|ete|etest|etet|eten)$/
              .test(ending)) {
          label = otherStem + ending;
        }
      }
    }
  }

  if (question.capitalized && label) {
    label = label.charAt(0).toUpperCase() + label.slice(1);
  }
  return label;
}

function buildQuizQuestion(card, preferCloze) {
  if (preferCloze) {
    const cloze = quizCloze(card);
    if (cloze) {
      const distractors = quizDistractors(
        card,
        other => quizCleanWord(other.word)
      );
      if (distractors.length === 3) {
        const question = {
          type: "cloze",
          card,
          prompt: cloze.sentence,
          full: cloze.full,
          matched: cloze.matched,
          kind: cloze.kind,
          capitalized: cloze.capitalized,
          choices: []
        };
        question.choices = quizShuffle([
          { card, correct: true, clozeLabel: cloze.matched },
          ...distractors.map(other => ({
            card: other,
            correct: false,
            clozeLabel: quizInflectChoice(other, question)
          }))
        ]);
        const labels = question.choices.map(choice => choice.clozeLabel);
        if (new Set(labels).size === 4) return question;
      }
    }
  }
  const distractors = quizDistractors(card, other => quizGloss(other));
  if (distractors.length < 3 || !quizGloss(card)) return null;
  return {
    type: "meaning",
    card,
    prompt: card.word,
    full: "",
    choices: quizShuffle([
      { card, correct: true, clozeLabel: "" },
      ...distractors.map(other => ({
        card: other,
        correct: false,
        clozeLabel: ""
      }))
    ])
  };
}

function quizPool(scope) {
  if (scope === "weak") {
    return state.cards.filter(
      card => getLearningStatus(card.id) === "learning"
    );
  }
  if (scope === "bookmarks") {
    return state.cards.filter(card => state.bookmarks.has(card.id));
  }
  if (scope.startsWith("level:")) {
    const level = scope.slice(6);
    return state.cards.filter(card => cardMatchesLevel(card, level));
  }
  return state.cards;
}

function startQuiz(scope) {
  QUIZ.scope = scope;
  const pool = quizShuffle(quizPool(scope));
  const total = Math.min(10, pool.length);
  const used = new Set();
  QUIZ.questions = [];
  for (let slot = 0; slot < total; slot++) {
    const preferCloze = slot % 2 === 1;
    let fallback = null;
    let chosen = null;
    for (const card of pool) {
      if (used.has(card.id)) continue;
      const question = buildQuizQuestion(card, preferCloze);
      if (!question) continue;
      if (!preferCloze || question.type === "cloze") {
        chosen = question;
        break;
      }
      if (!fallback) fallback = question;
    }
    const question = chosen || fallback;
    if (!question) break;
    used.add(question.card.id);
    QUIZ.questions.push(question);
  }
  QUIZ.index = 0;
  QUIZ.score = 0;
  QUIZ.answered = false;
  QUIZ.chosenIndex = -1;
  QUIZ.finished = false;
  QUIZ.wrong = [];
  renderQuiz();
}

function saveQuizHistory() {
  try {
    const history = JSON.parse(
      localStorage.getItem(CONFIG.storage.quizHistory) || "[]"
    );
    const list = Array.isArray(history) ? history : [];
    list.push({
      date: new Date().toISOString(),
      score: QUIZ.score,
      total: QUIZ.questions.length,
      scope: QUIZ.scope
    });
    localStorage.setItem(
      CONFIG.storage.quizHistory,
      JSON.stringify(list.slice(-50))
    );
  } catch (error) {
    /* History is optional; ignore storage failures. */
  }
}

function lastQuizHistory() {
  try {
    const history = JSON.parse(
      localStorage.getItem(CONFIG.storage.quizHistory) || "[]"
    );
    return Array.isArray(history) && history.length
      ? history[history.length - 1]
      : null;
  } catch (error) {
    return null;
  }
}

function quizSetStatus(card, status) {
  if (status === "unset") {
    delete state.learningStatus[card.id];
  } else {
    state.learningStatus[card.id] = status;
  }
  saveLearningStatus();
  renderTodayWords();
  applyFilters({ keepIndexLimit: true });
  if (state.selectedCard && state.selectedCard.id === card.id) {
    updateStatusButtons(card);
  }
}

function showQuiz() {
  stopDetailSpeech();
  dom.dictionaryView.classList.add("hidden");
  dom.detailView.classList.add("hidden");
  dom.detailView.setAttribute("aria-hidden", "true");
  if (dom.quizView) {
    dom.quizView.classList.remove("hidden");
    dom.quizView.setAttribute("aria-hidden", "false");
  }
  renderQuiz();
  window.scrollTo({ top: 0, behavior: "auto" });
}

function renderQuiz() {
  const box = dom.quizBox;
  if (!box) return;
  const ja = state.uiLanguage !== "de";

  if (!QUIZ.questions.length || QUIZ.finished) {
    const last = lastQuizHistory();
    const weakCount = quizPool("weak").length;
    const bookmarkCount = quizPool("bookmarks").length;
    const levelButtons = ["A1", "A2", "B1", "B2", "C1", "C2"]
      .map(level => {
        const count = quizPool("level:" + level).length;
        const label = ja
          ? `${level}から（${count}）`
          : `${level} (${count})`;
        return `<button class="small-button quiz-scope" type="button"
          data-quiz-scope="level:${level}"
          ${count < 4 ? "disabled" : ""}>${label}</button>`;
      })
      .join("");
    box.innerHTML = `
      ${QUIZ.finished ? `
        <h2 class="quiz-title">${escapeHtml(text("quizResult"))}:
          ${QUIZ.score} / ${QUIZ.questions.length}</h2>
        ${QUIZ.wrong.length ? `
          <div class="quiz-label">${escapeHtml(text("quizMissed"))}</div>
          <ul class="quiz-missed">${QUIZ.wrong.map(card =>
            `<li><strong>${escapeHtml(card.word)}</strong> —
              ${escapeHtml(quizGlossAll(card))}</li>`
          ).join("")}</ul>`
        : `<p class="quiz-text">${escapeHtml(text("quizPerfect"))}</p>`}
      ` : `
        <h2 class="quiz-title">${escapeHtml(text("quizTitle"))}</h2>
        <p class="quiz-text">${escapeHtml(text("quizIntro"))}</p>
        ${last ? `<p class="quiz-muted">${escapeHtml(text("quizLast"))}:
          ${last.score} / ${last.total}</p>` : ""}
      `}
      <div class="quiz-scopes">
        <button class="small-button quiz-scope quiz-scope-primary"
          type="button" data-quiz-scope="all">
          ${escapeHtml(text("quizAll"))}（${state.cards.length}）
        </button>
        <button class="small-button quiz-scope" type="button"
          data-quiz-scope="weak" ${weakCount < 4 ? "disabled" : ""}>
          ${escapeHtml(text("quizWeak"))}（${weakCount}）
        </button>
        <button class="small-button quiz-scope" type="button"
          data-quiz-scope="bookmarks"
          ${bookmarkCount < 4 ? "disabled" : ""}>
          ${escapeHtml(text("quizBookmarks"))}（${bookmarkCount}）
        </button>
        ${levelButtons}
      </div>
    `;
    box.querySelectorAll("[data-quiz-scope]").forEach(button =>
      button.addEventListener("click", () =>
        startQuiz(button.dataset.quizScope)));
    return;
  }

  const question = QUIZ.questions[QUIZ.index];
  const card = question.card;
  const isLast = QUIZ.index === QUIZ.questions.length - 1;
  box.innerHTML = `
    <div class="quiz-muted">${QUIZ.index + 1} / ${QUIZ.questions.length}
      ・ ${escapeHtml(text("quizScore"))} ${QUIZ.score}</div>
    <div class="quiz-label">${escapeHtml(text(
      question.type === "cloze"
        ? "quizClozeQuestion"
        : "quizMeaningQuestion"
    ))}</div>
    ${question.type === "cloze"
      ? `<div class="quiz-muted">${escapeHtml(text("quizClozeNote"))}</div>`
      : ""}
    <h2 class="quiz-prompt">${escapeHtml(question.prompt)}</h2>
    <div class="quiz-choices"></div>
    <div class="quiz-feedback"></div>
  `;

  const choicesBox = box.querySelector(".quiz-choices");
  question.choices.forEach((choice, choiceIndex) => {
    const button = document.createElement("button");
    button.className = "small-button quiz-choice";
    button.type = "button";
    button.textContent = question.type === "cloze"
      ? choice.clozeLabel
      : quizGloss(choice.card);
    if (QUIZ.answered) {
      button.disabled = true;
      if (choice.correct) button.classList.add("quiz-correct");
      else if (choiceIndex === QUIZ.chosenIndex) {
        button.classList.add("quiz-wrong");
      }
    }
    button.addEventListener("click", () => {
      if (QUIZ.answered) return;
      QUIZ.answered = true;
      QUIZ.chosenIndex = choiceIndex;
      if (choice.correct) QUIZ.score += 1;
      else QUIZ.wrong.push(card);
      renderQuiz();
    });
    choicesBox.appendChild(button);
  });

  if (!QUIZ.answered) return;
  const chosen = question.choices[QUIZ.chosenIndex];
  const feedback = box.querySelector(".quiz-feedback");
  const statusButtons = [
    ["unset", "statusUnset"],
    ["known", "statusKnown"],
    ["learning", "statusLearning"]
  ].map(([status, key]) =>
    `<button class="status-button${
      getLearningStatus(card.id) === status ? " active" : ""
    }" type="button" data-quiz-status="${status}"
      data-status="${status}">${escapeHtml(text(key))}</button>`
  ).join("");
  feedback.innerHTML = `
    <p class="quiz-text">${escapeHtml(text(
      chosen && chosen.correct ? "quizCorrect" : "quizWrong"
    ))} <strong>${escapeHtml(card.word)}</strong> —
      ${escapeHtml(quizGlossAll(card))}</p>
    ${question.full
      ? `<p class="quiz-muted">${escapeHtml(question.full)}</p>`
      : ""}
    <div class="learning-status-label">
      ${escapeHtml(text("learningStatus"))}
    </div>
    <div class="learning-status-buttons quiz-status-buttons">
      ${statusButtons}
    </div>
    <button class="small-button quiz-next" type="button" data-quiz-next>
      ${escapeHtml(text(isLast ? "quizSeeResult" : "quizNext"))}
    </button>
  `;
  feedback.querySelectorAll("[data-quiz-status]").forEach(button =>
    button.addEventListener("click", () => {
      quizSetStatus(card, button.dataset.quizStatus);
      feedback.querySelectorAll("[data-quiz-status]").forEach(other =>
        other.classList.toggle("active", other === button));
    }));
  feedback.querySelector("[data-quiz-next]")
    .addEventListener("click", () => {
      if (isLast) {
        QUIZ.finished = true;
        saveQuizHistory();
      } else {
        QUIZ.index += 1;
        QUIZ.answered = false;
        QUIZ.chosenIndex = -1;
      }
      renderQuiz();
    });
}
