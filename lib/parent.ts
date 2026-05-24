/** Parent surface data — see PROJECT-PLAN.md §2 (surface 6). */
export interface Grade {
  subject: string;
  score: number;
  date: string;
}

export interface ParentSnapshot {
  childName: string;
  childClass: string;
  weekLessons: number;
  weekStars: number;
  weekMastery: number;
  grades: Grade[];
  todayLesson: {
    title: string;
    summary: string;
    askThem: string[];
  };
  suggestion: string;
}

/**
 * Cached parent snapshot — the demo student (Grade-6 emaktab account).
 * The Parent surface stats, the lesson brief, and the questions a parent can
 * ask their child so they can engage with what was learned.
 */
export const parentSnapshot: ParentSnapshot = {
  childName: "Vasliddin",
  childClass: "6-A sinf · 64-maktab",
  weekLessons: 4,
  weekStars: 11,
  weekMastery: 76,
  grades: [
    { subject: "Matematika", score: 5, date: "20-may" },
    { subject: "Tarix", score: 4, date: "19-may" },
    { subject: "Ona tili", score: 5, date: "18-may" },
    { subject: "Ingliz tili", score: 3, date: "16-may" },
  ],
  todayLesson: {
    title: "Sonning bo'luvchilari va karralisi",
    summary:
      "Vasliddin bugun sonning bo'luvchilari va karralilarini o'rgandi. Bo'luvchi — berilgan sonni qoldiqsiz bo'ladigan son; karrali esa sonni butun songa ko'paytirishdan hosil bo'ladi. Bu mavzu kasrlar, EKUB va EKUK uchun poydevor.",
    askThem: [
      "12 sonining barcha bo'luvchilarini ayta olasizmi?",
      "5 ning dastlabki uchta karralisi qaysi sonlar?",
      "Bo'luvchi bilan karrali orasidagi farqni tushuntirib bering.",
    ],
  },
  suggestion:
    "Vasliddin kasrlarga o'tishdan oldin bo'luvchilarni mustahkamlasa foydali — kechqurun u bilan 5 daqiqa birga mashq qiling.",
};
