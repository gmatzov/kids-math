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
  show: string;
  next: string;
  stop: string;
  erase: string;
  wellDone: string;
  fixedIt: string;
  tryAgain: string;
  hereIsTheAnswer: string;
  tryHint: string;
  wantToSee: string;
  allDone: string;
  fun: string;
  correct: string;
  pictureHint: string;
  answerShown: string;
  again: string;
  home: string;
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
  smaller: (top: number, bottom: number) => string;
  questionOf: (current: number, total: number) => string;
  questionOnly: (current: number) => string;
  correctOf: (correct: number, total: number) => string;
};

export const copy: Record<Language, Copy> = {
  he: {
    title: 'בואו נשחק',
    range: 'טווח',
    upTo10: 'עד 10',
    upTo100: 'עד 100',
    upTo1000: 'עד 1000',
    operation: 'פעולה',
    add: 'חיבור',
    subtract: 'חיסור',
    both: 'גם וגם',
    answer: 'מענה',
    choices: 'אמריקאי',
    fourChoices: '4 אפשרויות',
    type: 'הקלדה',
    length: 'אורך',
    free: 'חופשי',
    go: 'יאללה',
    check: 'תשובה',
    hint: 'עזרה',
    show: 'תראו לי',
    next: 'הבא',
    stop: 'סיום',
    erase: 'מחק',
    wellDone: 'כל הכבוד',
    fixedIt: 'תיקנתם',
    tryAgain: 'נסו שוב',
    hereIsTheAnswer: 'הנה התשובה',
    tryHint: 'אפשר עזרה',
    wantToSee: 'רוצים לראות?',
    allDone: 'סיימתם',
    fun: 'היה כיף לתרגל',
    correct: 'נכון',
    pictureHint: 'רמז תמונה',
    answerShown: 'נחשפה תשובה',
    again: 'עוד סבב',
    home: 'להתחלה',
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
    smaller: (top, bottom) => `${top} קטן מ-${bottom}, צריך לפרוט`,
    questionOf: (current) => (current === 1 ? 'יאללה' : 'עוד פעם'),
    questionOnly: () => 'עוד פעם',
    correctOf: (correctCount, total) => `${correctCount} מתוך ${total}`,
  },
  en: {
    title: "Let's play",
    range: 'Range',
    upTo10: 'Up to 10',
    upTo100: 'Up to 100',
    upTo1000: 'Up to 1000',
    operation: 'Operation',
    add: 'Add',
    subtract: 'Subtract',
    both: 'Both',
    answer: 'Answer',
    choices: 'Multiple choice',
    fourChoices: '4 choices',
    type: 'Type',
    length: 'Length',
    free: 'Free',
    go: 'Come on',
    check: 'Check',
    hint: 'Help',
    show: 'Show me',
    next: 'Next',
    stop: 'Stop',
    erase: 'Erase',
    wellDone: 'Well done',
    fixedIt: 'You fixed it',
    tryAgain: 'Try again',
    hereIsTheAnswer: 'Here is the answer',
    tryHint: 'Need help?',
    wantToSee: 'Want to see it?',
    allDone: 'All done',
    fun: 'That was fun',
    correct: 'Correct',
    pictureHint: 'Picture hint',
    answerShown: 'Answer shown',
    again: 'Again',
    home: 'Home',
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
    smaller: (top, bottom) => `${top} is smaller than ${bottom}, Trade`,
    questionOf: (current) => (current === 1 ? "Let's go" : 'Another'),
    questionOnly: () => 'Another',
    correctOf: (correctCount, total) => `${correctCount} of ${total}`,
  },
};

export function text(language: Language): Copy {
  return copy[language];
}
