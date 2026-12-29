export const languages = ['he', 'en'] as const;

export type Language = (typeof languages)[number];

export const defaultLanguage: Language = 'he';

export type Copy = {
  title: string;
  range: string;
  upTo10: string;
  upTo100: string;
  upTo1000: string;
  operation: string;
  add: string;
  subtract: string;
  both: string;
  answer: string;
  choices: string;
  fourChoices: string;
  type: string;
  length: string;
  free: string;
  go: string;
  check: string;
  hint: string;
  close: string;
  show: string;
  count: string;
  next: string;
  stop: string;
  erase: string;
  wellDone: string;
  fixedIt: string;
  tryAgain: string;
  hereIsTheAnswer: string;
  tryHint: string;
  allDone: string;
  fun: string;
  correct: string;
  pictureHint: string;
  answerShown: string;
  again: string;
  home: string;
  hintsUsed: string;
  same: string;
  question: string;
  nothing: string;
  hundreds: string;
  tens: string;
  ones: string;
  trade: string;
  noTens: string;
  soundOn: string;
  soundOff: string;
  switchTo: string;
  languageWord: string;
  smaller: (top: number, bottom: number) => string;
  questionOf: (current: number, total: number) => string;
  questionOnly: (current: number) => string;
  correctOf: (correct: number, total: number) => string;
};

export const copy: Record<Language, Copy> = {
  he: {
    title: 'בואו נשחק',
    range: 'עד',
    upTo10: 'עד 10',
    upTo100: 'עד 100',
    upTo1000: 'עד 1000',
    operation: '+ −',
    add: '+ חיבור',
    subtract: '− חיסור',
    both: '+ −',
    answer: 'תשובה',
    choices: 'אמריקאי',
    fourChoices: '4',
    type: 'מקלדת',
    length: 'כמה',
    free: 'בלי סוף',
    go: 'יאללה',
    check: 'בדיקה',
    hint: 'רמז',
    close: 'סגור',
    show: 'הצג תשובה',
    count: 'ספרו',
    next: 'הבא',
    stop: 'סיום',
    erase: 'מחק',
    wellDone: 'כל הכבוד',
    fixedIt: 'תיקנתם',
    tryAgain: 'נסו שוב',
    hereIsTheAnswer: 'הנה התשובה',
    tryHint: 'אפשר עזרה',
    allDone: 'סיימתם',
    fun: 'היה כיף לתרגל',
    correct: 'נכון',
    pictureHint: 'ספרו',
    answerShown: 'עזרה',
    again: 'עוד סבב',
    home: 'חזור',
    hintsUsed: 'רמזים',
    same: 'שווה',
    question: 'תרגיל',
    nothing: 'כלום',
    hundreds: 'מאות',
    tens: 'עשרות',
    ones: 'יחידות',
    trade: 'צריך לפרוט',
    noTens: 'אין עשרות, פורטים מהמאות',
    soundOn: 'הקול דולק',
    soundOff: 'הקול כבוי',
    switchTo: 'English',
    languageWord: 'שפה',
    smaller: (top, bottom) => `${top} קטן מ-${bottom}, צריך לפרוט`,
    questionOf: (current, total) => `${current} מתוך ${total}`,
    questionOnly: (current) => `תרגיל ${current}`,
    correctOf: (correctCount, total) => `${correctCount} מתוך ${total}`,
  },
  en: {
    title: "Let's play",
    range: 'Up to',
    upTo10: 'Up to 10',
    upTo100: 'Up to 100',
    upTo1000: 'Up to 1000',
    operation: '+ −',
    add: '+ Add',
    subtract: '− Subtract',
    both: '+ −',
    answer: 'Answer',
    choices: 'Choice',
    fourChoices: '4',
    type: 'Keyboard',
    length: 'How many',
    free: 'No end',
    go: 'Come on',
    check: 'Check',
    hint: 'Hint',
    close: 'Close',
    show: 'Show answer',
    count: 'Count',
    next: 'Next',
    stop: 'Stop',
    erase: 'Erase',
    wellDone: 'Well done',
    fixedIt: 'You fixed it',
    tryAgain: 'Try again',
    hereIsTheAnswer: 'Here is the answer',
    tryHint: 'Need help?',
    allDone: 'All done',
    fun: 'That was fun',
    correct: 'Correct',
    pictureHint: 'Count',
    answerShown: 'Help',
    again: 'Again',
    home: 'Back',
    hintsUsed: 'Hints',
    same: 'Same',
    question: 'Question',
    nothing: 'Nothing',
    hundreds: 'Hundreds',
    tens: 'Tens',
    ones: 'Ones',
    trade: 'Trade',
    noTens: 'No tens, trade from the hundreds',
    soundOn: 'Sound on',
    soundOff: 'Sound off',
    switchTo: 'עברית',
    languageWord: 'Language',
    smaller: (top, bottom) => `${top} is smaller than ${bottom}, Trade`,
    questionOf: (current, total) => `${current} of ${total}`,
    questionOnly: (current) => `Question ${current}`,
    correctOf: (correctCount, total) => `${correctCount} of ${total}`,
  },
};

export function text(language: Language): Copy {
  return copy[language];
}
