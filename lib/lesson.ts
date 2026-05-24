/** Lesson card DSL — see ARCHITECTURE.md §6 and UX-DESIGN.md §3.3. */
export type Card =
  | {
      type: "intro";
      title: string;
      hook: string;
      estMinutes: number;
      cardCount: number;
      /** Optional narration text fed to ElevenLabs (Uzbek). */
      voice?: string;
    }
  | {
      type: "explainer";
      heading: string;
      body: string;
      /** Optional narration text. */
      voice?: string;
    }
  | {
      /** Interactive lab — a named simulation component renders here. The
       *  simulation owns its own UI, physics, and completion signal. */
      type: "simulation";
      heading: string;
      /** Registry key — see components/learn/sims/index.tsx. */
      sim: "brachistochrone" | string;
      instruction: string;
      /** Shown after the student has interacted (e.g. raced the balls). */
      reveal?: string;
      /** Optional sim-specific config payload (the renderer decides the shape). */
      config?: Record<string, unknown>;
    }
  | {
      /** AI-generated or pre-cached diagram. `src` is preferred; `prompt` is
       *  used at generation time and may be persisted to Firestore later. */
      type: "diagram";
      heading: string;
      src?: string;
      prompt?: string;
      caption: string;
      voice?: string;
    }
  | {
      /** A short narrative beat — used for "Newton solved this in one night"
       *  moments. Renders with a serif accent + optional narration. */
      type: "story";
      heading: string;
      body: string;
      voice?: string;
    }
  | {
      type: "mcq";
      question: string;
      options: string[];
      correctIndex: number;
      explain: string;
      hint: string;
    }
  | {
      type: "discover";
      prompt: string;
      pool: number[];
      correct: number[];
      reveal: string;
    }
  | {
      type: "sequence";
      prompt: string;
      pool: number[];
      order: number[];
      reveal: string;
    }
  | {
      type: "sort";
      prompt: string;
      bucketA: string;
      bucketB: string;
      items: { value: number; bucket: "A" | "B" }[];
      reveal: string;
    }
  | {
      type: "numberline";
      prompt: string;
      max: number;
      correct: number[];
      reveal: string;
    }
  | {
      type: "ask";
      heading: string;
      topic: string;
    }
  | {
      type: "done";
      title: string;
      body: string;
    };

export interface Lesson {
  id?: string;
  subject: "math" | "history" | "physics" | "chemistry" | "biology" | "maxsus";
  subjectLabel: string;
  title: string;
  cards: Card[];
}

/**
 * Cached demo lesson — Grade 6 mathematics, built from the extracted curriculum
 * (LEARN-MODE.md §3: the demo runs on pre-built cached cards, never live generation).
 */
export const demoLesson: Lesson = {
  id: "boluvchi",
  subject: "math",
  subjectLabel: "MATEMATIKA",
  title: "Sonning bo'luvchilari va karralisi",
  cards: [
    {
      type: "intro",
      title: "Sonning bo'luvchilari va karralisi",
      hook: "Bugun bo'luvchi va karralini o'rganamiz — bu kasrlar, EKUB va EKUK uchun kalit. 8 daqiqada birga yoritamiz.",
      estMinutes: 8,
      cardCount: 7,
    },
    {
      type: "discover",
      prompt: "12 sonini qaysi sonlarga qoldiqsiz bo'lish mumkin? Hammasini toping.",
      pool: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
      correct: [1, 2, 3, 4, 6, 12],
      reveal:
        "Mana — 12 ning bo'luvchilari: 1, 2, 3, 4, 6 va 12. Bo'luvchi — boshqa sonni qoldiqsiz bo'ladigan son.",
    },
    {
      type: "sequence",
      prompt: "5 ning karralilarini kichikdan kattaga qarab tartib bilan tanlang.",
      pool: [10, 25, 7, 5, 20, 12, 15, 9],
      order: [5, 10, 15, 20, 25],
      reveal:
        "5 ning karralilari: 5, 10, 15, 20, 25 ... Karrali — sonni 1, 2, 3 ... ga ko'paytirib hosil qilinadi.",
    },
    {
      type: "sort",
      prompt: "Har bir son 12 ning bo'luvchisimi yoki karralisimi?",
      bucketA: "Bo'luvchisi",
      bucketB: "Karralisi",
      items: [
        { value: 3, bucket: "A" },
        { value: 24, bucket: "B" },
        { value: 4, bucket: "A" },
        { value: 36, bucket: "B" },
        { value: 6, bucket: "A" },
        { value: 48, bucket: "B" },
      ],
      reveal:
        "Bo'luvchi sonni qoldiqsiz bo'ladi va undan katta bo'lmaydi. Karrali esa sondan katta — uni ko'paytirishdan chiqadi.",
    },
    {
      type: "numberline",
      prompt: "Sonlar o'qida 3 ning karralilarini belgilang.",
      max: 12,
      correct: [3, 6, 9, 12],
      reveal:
        "3 ning karralilari o'q bo'ylab teng oraliqda turadi: 3, 6, 9, 12 ... Har bir qadam — 3 taga.",
    },
    {
      type: "ask",
      heading: "Yana savolingiz bormi?",
      topic: "sonning bo'luvchilari va karralisi",
    },
    {
      type: "done",
      title: "Bir yulduz yondi",
      body: "Bo'luvchi sonni bo'ladi, karrali esa sondan ko'payadi. Keyingi darsda shu bilim ustiga EKUB va EKUKni quramiz.",
    },
  ],
};

/**
 * Maxsus bonus lesson — the Brachistochrone. The "fastest path is not a
 * straight line" — a topic that's almost never in school curricula globally
 * (including Uzbekistan), but is one of the most beautiful results in physics.
 * Includes the simulation as the centerpiece + the Newton overnight story.
 */
export const brachistochroneLesson: Lesson = {
  id: "brachistochrone",
  subject: "physics",
  subjectLabel: "MAXSUS · FIZIKA",
  title: "Eng tez yo'l qaysi?",
  cards: [
    {
      type: "intro",
      title: "Eng tez yo'l qaysi?",
      hook: "A nuqtadan B nuqtaga to'p qanday yo'l bilan eng tez yetib boradi? To'g'ri chiziqmi? Yoki boshqacha? Bir taxmin qiling — keyin sinab ko'ramiz.",
      estMinutes: 6,
      cardCount: 8,
      voice:
        "Sizdan bir savol. To'pni A nuqtadan B nuqtaga eng tez qaysi yo'l bilan tushiramiz? To'g'ri chiziq deysizmi? Bu eng oson taxmin. Lekin Nyuton ham bunda xato qilgan edi.",
    },
    {
      type: "mcq",
      question: "Sizning fikringizcha, eng tez yo'l qaysi?",
      options: [
        "To'g'ri chiziq (eng qisqa yo'l)",
        "Yumshoq yoy (egilgan)",
        "Pastga keskin tushish, keyin tekis",
        "Maxsus egri chiziq — sikloid",
      ],
      correctIndex: 3,
      explain:
        "Eng tez yo'l — to'g'ri chiziq emas. U sikloid deb ataladi: maxsus egri chiziq. Pastda u boshlanishida tez tushiriladi, keyin tezroq yuguradi. Endi sinab ko'ring.",
      hint: "Eng qisqa yo'l har doim ham eng tez yo'l emas — siz qanchalik tez pastga tushsangiz, shunchalik tez yugurasiz.",
    },
    {
      type: "simulation",
      heading: "Uchta yo'l. Uchta to'p. Qaysi g'olib?",
      sim: "brachistochrone",
      instruction:
        "\"Yugurtirish\" tugmasini bosing. Har bir to'pning vaqti pastda ko'rsatiladi.",
      reveal:
        "Sikloid g'olib! Egri chiziq to'pni boshlanishida tezroq tushiriladi — shu tezlik bilan u qolgan yo'lda yugurib boradi. To'g'ri chiziq — qisqa, lekin sekin.",
    },
    {
      type: "diagram",
      heading: "Sikloid qanday hosil bo'ladi",
      prompt:
        "Clean minimal educational physics diagram, side view, warm cream background. A wheel rolls along a horizontal line from left to right. A single highlighted point on the rim of the wheel traces a beautiful arched curve above the line as the wheel rolls. Show the wheel in three positions along the line with the traced cycloid curve drawn in a single elegant warm gold stroke. Soft pencil-line shading, no text labels, no watermarks, vector illustration style, textbook physics aesthetic, generous whitespace.",
      caption:
        "Sikloid — bu doirani chiziq bo'ylab dumalatsangiz, uning ustidagi nuqta chizadigan iz. Doim aynan shu shaklda.",
    },
    {
      type: "story",
      heading: "Nyuton bir kechada hal qilgan",
      body:
        "1696-yilda Yogann Bernulli butun dunyo matematiklariga shu savolni tashladi: \"Aql egalari, qaysi yo'l eng tez?\"\n\nOlti oy ichida besh nafar yechim keldi — Leybnitsdan, Bernulli akasidan, L'Opitaldan, fon Chirnxauzdan. Beshinchi yechim Angliyadan anonim ravishda yuborilgan edi.\n\nBernulli xatni ochib, qo'l yozuvini ko'rib turib aytdi: \"Sherni panjasidan taniyman.\" Bu Isaak Nyuton edi. U muammoni soat 4da olib, ertasi tongga qadar — bir kecha ichida — yechgan.",
      voice:
        "Bin olti yuz to'qson oltinchi yilda Yogann Bernulli butun dunyo matematiklariga savol tashladi. Besh oydan keyin beshinchi yechim Angliyadan anonim keldi. Bernulli xatni ochib aytdi: sherni panjasidan taniyman. Bu Isaak Nyuton edi. U masalani bir kechada yechgan.",
    },
    {
      type: "explainer",
      heading: "Sikloid bizning hayotimizda",
      body:
        "Sikloid — doirani chiziq bo'ylab dumalatganda uning ustidagi nuqta chizadigan iz. Bu egri chiziq go'zal va kuchli:\n\n• Eng tez tushadigan amerikalik gorka aynan shu shaklda quriladi.\n• Gyuygens (1659) sikloid yo'lda osilgan mayatnik bilan mukammal vaqt o'lchaydigan soat yasagan — uning tebranish vaqti amplitudaga bog'liq emas.\n• Optimallashtirish algoritmlari, jumladan, mashinaviy o'rganishdagi gradient tushuvi shu printsipga asoslanadi: \"eng tez yo'l\" ni topish.\n\nBir egri chiziq — yuzlab kashfiyotlar boshlanishi.",
    },
    {
      type: "mcq",
      question: "Sikloid haqida qaysi javob to'g'ri?",
      options: [
        "Doirani chiziq bo'ylab dumalatganda uning ustidagi nuqta chizadi",
        "U har doim eng qisqa yo'l",
        "U faqat matematik o'yin, amalda ishlatilmaydi",
        "Uni faqat 17-asrda Nyuton kashf qilgan",
      ],
      correctIndex: 0,
      explain:
        "Sikloid — doira chiziq bo'ylab dumalatilganda uning ustidagi nuqta chizadigan iz. Bugun ham fizika, dizayn va injenerlikda ishlatiladi.",
      hint: "Doirani stol ustida dumalating va uning ustidagi nuqta qanday yo'l chizishini tasavvur qiling.",
    },
    {
      type: "ask",
      heading: "Yana savolingiz bormi?",
      topic: "brakhistoxron va sikloid — Nyutonning bir kechalik yechimi",
    },
    {
      type: "done",
      title: "Bir yulduz yondi",
      body:
        "Siz hozir Nyuton bir kechada yechgan masala bilan tanishdingiz — bu masala dunyodagi maktablarning hech birida o'qitilmaydi. To'g'ri chiziq har doim ham eng tez yo'l emas. Keyingi safar tanlov qilganingizda, eslang.",
    },
  ],
};

/**
 * Grade-6 Physics lessons — authored from the official Uzbekistan textbook
 * curriculum (infoedu.uz/darsliklar/6/6-sinf-fizika). Each lesson mirrors the
 * Card DSL shape of the math demo: intro + interactive beats + story/diagram +
 * ask + done. Subject label is "FIZIKA" and they ignite the physics
 * constellation built in `lib/sky.ts`.
 */

// ---- Bob I · Modda tuzilishi · Broun harakati va diffuziya ----------------
export const brounLesson: Lesson = {
  id: "broun",
  subject: "physics",
  subjectLabel: "FIZIKA",
  title: "Broun harakati va diffuziya",
  cards: [
    {
      type: "intro",
      title: "Hech kim itarmaydi — lekin harakatlanadi",
      hook:
        "Bir piyola issiq suvga bir tomchi sut tomizing. Aralashtirmasangiz ham, sut o'zi yoyila boshlaydi. Nima uni harakatga keltiradi? Bugun shu sirni ochamiz — 7 daqiqada.",
      estMinutes: 7,
      cardCount: 8,
    },
    {
      type: "mcq",
      question:
        "Issiq suvga bir tomchi sut tomizdingiz va aralashtirmadingiz. Bir necha daqiqadan keyin nima bo'ladi?",
      options: [
        "Hech narsa — sut bir joyda turaveradi",
        "Sut pastga cho'kadi, suv tepada qoladi",
        "Sut sekin butun suv bo'ylab yoyiladi",
        "Sut bug'lanib ketadi",
      ],
      correctIndex: 2,
      explain:
        "To'g'ri — sut molekulalari suv molekulalari bilan to'qnashib, butun idish bo'ylab yoyiladi. Bu — diffuziya.",
      hint:
        "Molekulalar bir-biri bilan to'xtovsiz to'qnashadi. Bu to'qnashuvlar sut zarralarini hamma tomonga itaradi.",
    },
    {
      type: "explainer",
      heading: "Molekulalar tinmaydi",
      body:
        "Har qanday modda — suv, havo, hatto qattiq tosh — kichik zarralardan, molekulalardan tashkil topgan. Bu molekulalar har doim harakatlanadi, sekundiga millionlab marta bir-biri bilan to'qnashadi.\n\nIssiqlik qanchalik baland bo'lsa, harakat shunchalik kuchli. Shuning uchun issiq choyga qand tezroq eriydi, sovuq suvga sekinroq.\n\nDiffuziya — bir moddaning ikkinchi modda ichiga shu molekulyar harakat hisobiga o'z-o'zidan yoyilishi.",
    },
    {
      type: "diagram",
      heading: "Mikroskop ostida nima ko'rinadi",
      prompt:
        "Clean minimal educational physics diagram, warm cream background. Top half: a circular microscope view showing a single bright yellow pollen grain in water surrounded by many tiny invisible water molecules drawn as small dots. The pollen grain has a jagged zigzag arrow trail showing its erratic Brownian path. Bottom half: a side-view glass of water with a single drop of warm gold milk spreading outward in soft concentric circles. Soft pencil-line shading, no text labels, no watermarks, single elegant warm gold ink stroke for trails, vector illustration style, textbook physics aesthetic, generous whitespace.",
      caption:
        "Yuqorida — bitta gulchang zarrasi suv molekulalari urilganidan zig-zag yuradi (Broun harakati). Pastda — bir tomchi sut suv bo'ylab yoyiladi (diffuziya).",
    },
    {
      type: "story",
      heading: "Robert Broun va bir gulchang",
      body:
        "1827-yilda shotlandiyalik botanik Robert Broun mikroskop ostida suvdagi gulchang zarralarini kuzatdi. Zarralar to'xtamasdan, hech kim itarmasdan, zig-zag yo'l bilan harakatlanardi.\n\nBroun sababini topa olmadi. Faqat 78 yildan keyin, 1905-yilda yosh xizmatchi Albert Eynshteyn bu harakatni tushuntirdi: ko'rinmas suv molekulalari gulchangni har tomondan urib turibdi.\n\nShu bir nazariya bilan Eynshteyn molekulalarning haqiqatda mavjudligini isbotladi.",
    },
    {
      type: "mcq",
      question: "Diffuziya qaysi muhitda eng tez yuz beradi?",
      options: [
        "Qattiq jismda (masalan, temirda)",
        "Suyuqlikda (suvda)",
        "Gazda (havoda)",
        "Hamma joyda bir xil tezlikda",
      ],
      correctIndex: 2,
      explain:
        "To'g'ri — gazda molekulalar bir-biridan uzoq turadi va eng tez harakat qiladi, shuning uchun atir hidi xonaga eng tez tarqaladi.",
      hint:
        "Molekulalar qaerda erkin va tez harakat qiladi? Qaerda zich joylashgan va sekin?",
    },
    {
      type: "ask",
      heading: "Yana savolingiz bormi?",
      topic: "broun harakati va diffuziya",
    },
    {
      type: "done",
      title: "Bir yulduz yondi",
      body:
        "Endi sutning suvda yoyilishidan ortida nima borligini bilasiz: million molekula, bir soniyada million to'qnashuv. Keyingi safar atir hidi xonani to'ldirsa — eslang.",
    },
  ],
};

// ---- Bob II · Arximed qonuni ----------------------------------------------
export const arximedLesson: Lesson = {
  id: "arximed",
  subject: "physics",
  subjectLabel: "FIZIKA",
  title: "Arximed qonuni — nega kema cho'kmaydi?",
  cards: [
    {
      type: "intro",
      title: "Nega kema cho'kmaydi?",
      hook:
        "Yog'och suvda suzadi, tosh cho'kadi. Lekin po'latdan yasalgan kema — tosh emas, og'irroq — suvda suzadi. Bu qanday mumkin? Bir yechim bor: u 2200 yil avval kashf etilgan.",
      estMinutes: 8,
      cardCount: 9,
    },
    {
      type: "mcq",
      question:
        "Bir piyola to'la suvga toshni tushirdingiz. Suv qaynab to'kildi. Nima uchun?",
      options: [
        "Tosh issiq edi",
        "Tosh suvni o'zining hajmiga teng siqib chiqardi",
        "Suv tosh og'irligidan to'kildi",
        "Tosh suvni qaynatdi",
      ],
      correctIndex: 1,
      explain:
        "To'g'ri — har qanday jism suvga tushirilganda, o'zining hajmiga teng suvni siqib chiqaradi. Aynan shu kashfiyot Arximed qonunining asosi.",
      hint:
        "Toshning hajmiga e'tibor bering. U joy egallaganda, suvga nima bo'lishi kerak?",
    },
    {
      type: "story",
      heading: "Yevreka! — Arximed vannada",
      body:
        "Mil. avv. 250-yil. Sirakuza shohi Hieron oltindan toj yasattirdi, lekin zargar uni kumush bilan aldagan deb shubhalandi. Toj sof oltinmi yoki yo'qmi?\n\nShoh muammoni Arximedga berdi. Olim kunlar davomida o'yladi, javob topa olmadi. Bir kuni vannaga kirib, suv to'kilganini ko'rdi va birdaniga tushundi: jismning hajmini siqib chiqargan suv bilan o'lchash mumkin.\n\nU vannadan yalang'och chiqib, ko'cha bo'ylab \"Yevreka! Yevreka!\" — \"Topdim! Topdim!\" deb yugurdi. Tojni o'lchadi: u sof oltindan kichik hajm chiqargandi. Zargar haqiqatan aldagan edi.",
    },
    {
      type: "explainer",
      heading: "Arximed qonuni",
      body:
        "Suvga (yoki har qanday suyuqlikka) botirilgan jismga, yuqoriga ko'tariluvchi kuch ta'sir qiladi. Bu kuch — jism siqib chiqargan suyuqlik og'irligiga teng.\n\nQisqacha: F = ρ · g · V\n\nQayerda ρ — suyuqlik zichligi, g — erkin tushish tezlanishi (≈10 m/s²), V — jism suvga botgan qism hajmi.\n\nAgar bu ko'taruvchi kuch jism og'irligidan katta bo'lsa — jism suzadi. Kichikroq bo'lsa — cho'kadi. Aynan teng bo'lsa — suv ostida muvozanat saqlaydi.",
    },
    {
      type: "diagram",
      heading: "Suvda jism: ikki kuch",
      prompt:
        "Clean minimal educational physics diagram, warm cream background. Side view of a transparent glass container half-filled with water (light blue tint). Inside the water: a wooden cube floating partially submerged. Two arrows on the cube: a thick downward arrow labeled with a small weight symbol (just an arrow, no text), and a thick upward arrow from the bottom of the cube of the same length showing the buoyancy force. Dashed water line shows the original level. Soft pencil-line shading, single elegant warm gold ink stroke for the arrows, no text labels, no watermarks, vector illustration style, textbook physics aesthetic, generous whitespace.",
      caption:
        "Suvga tushgan jismga ikki kuch ta'sir qiladi: pastga — og'irlik, yuqoriga — siqib chiqargan suv og'irligiga teng ko'tarish kuchi.",
    },
    {
      type: "mcq",
      question:
        "Po'lat zichligi suvdan 8 marta katta. Unday bo'lsa, nega po'lat kema suzadi?",
      options: [
        "Kemada havo bor, va kema + havoning umumiy zichligi suvdan kichik",
        "Po'lat suvda zichligini yo'qotadi",
        "Kema motori uni yuqorida ushlab turadi",
        "Suv kemani magnit kabi tortadi",
      ],
      correctIndex: 0,
      explain:
        "To'g'ri — kemaning bo'sh ichi havo bilan to'la. Kema + havo birgalikda juda katta hajmni egallaydi, lekin og'irligi nisbatan kichik. Shuning uchun o'rtacha zichlik suvdan past — suzadi.",
      hint:
        "Kemaning ichi bo'shmi yoki to'lami? Bo'sh joy nima bilan to'lgan?",
    },
    {
      type: "sort",
      prompt:
        "Quyidagi zichliklar (g/sm³ × 10). Suvning zichligi 10. Qaysisi suvda suzadi, qaysisi cho'kadi?",
      bucketA: "Suzadi (zichlik < 10)",
      bucketB: "Cho'kadi (zichlik > 10)",
      items: [
        { value: 2, bucket: "A" }, // probka
        { value: 9, bucket: "A" }, // muz
        { value: 8, bucket: "A" }, // yog'och
        { value: 27, bucket: "B" }, // alyuminiy
        { value: 78, bucket: "B" }, // temir
        { value: 193, bucket: "B" }, // oltin
      ],
      reveal:
        "Probka (2), muz (9), yog'och (8) — suvdan yengilroq, suzadi. Alyuminiy (27), temir (78), oltin (193) — suvdan zichroq, cho'kadi. Sof Arximed qoidasi.",
    },
    {
      type: "explainer",
      heading: "Beruniy va Hozin — bizning olimlarimiz",
      body:
        "Arximed qonunini biz O'zbekiston tarixida ham uchratamiz. XI asrda buyuk olim Abu Rayhon Beruniy va uning shogirdi Hozin moddalar zichligini juda aniq o'lchaydigan asboblar yaratdilar.\n\nBeruniy 18 ta turli moddaning — oltin, kumush, qo'rg'oshin, mis, qalay — zichligini o'lchadi. Uning natijalari bugungi qiymatlarga ajoyib darajada yaqin chiqdi, 800 yildan oldin yozilganiga qaramay.\n\nFizika faqat Yevropada emas, bizning yurtimizda ham qadimdan o'rganilgan.",
    },
    {
      type: "ask",
      heading: "Yana savolingiz bormi?",
      topic: "Arximed qonuni va suzish kuchi",
    },
    {
      type: "done",
      title: "Bir yulduz yondi",
      body:
        "Endi po'lat kemaning sirini, Yevreka qichqirig'ining manosini, Beruniyning aniqligini bilasiz. Suvga jism tashlaganingizda — yodda tuting: u o'z hajmiga teng suvni surib chiqaradi, va shu kuch uni ushlab turadi.",
    },
  ],
};

// ---- Bob VI · Yorug'lik · Quyosh va Oy tutilishi --------------------------
export const tutilishLesson: Lesson = {
  id: "tutilish",
  subject: "physics",
  subjectLabel: "FIZIKA",
  title: "Quyosh va Oy tutilishi",
  cards: [
    {
      type: "intro",
      title: "Quyosh kunduzi qora bo'lib qoladi",
      hook:
        "Yiliga bir necha marta, Quyosh kunduzi qora bo'ladi. Yulduzlar paydo bo'ladi. Qushlar uxlashga uchadi. Bu sehr emas — bu geometriya. Bugun ko'k osmonda nima bo'layotganini birga ko'ramiz.",
      estMinutes: 7,
      cardCount: 8,
    },
    {
      type: "mcq",
      question: "Quyosh tutilishi qachon yuz beradi?",
      options: [
        "Oy Yer va Quyosh o'rtasiga to'g'ri kelganda",
        "Yer Oy va Quyosh o'rtasiga kelganda",
        "Quyosh Yer va Oyning o'rtasiga kelganda",
        "Oy kichrayganda",
      ],
      correctIndex: 0,
      explain:
        "To'g'ri — Quyosh tutilishi yangi oy davrida, Oy Yer va Quyosh o'rtasiga turg'un chiziq bo'ylab kelganda yuz beradi. Oy soyasi Yerga tushadi.",
      hint:
        "Tutilish — bir jism boshqasini to'sib qo'yishi. Quyoshni nima to'sa?",
    },
    {
      type: "diagram",
      heading: "Uchta jism, bitta soya",
      prompt:
        "Clean minimal educational astronomy diagram, warm cream background. Horizontal layout, side view. On the left: a large bright sun drawn as a circle with simple rays. In the middle: a small moon as a dark circle. On the right: a medium Earth as a circle with a soft swirl on its surface. From the moon, two thin warm gold lines extend rightward and converge into a narrow cone-shaped shadow that touches Earth on a small area. Dashed line connecting the centers of all three bodies. Soft pencil-line shading, no text labels, no watermarks, vector illustration style, textbook astronomy aesthetic, generous whitespace.",
      caption:
        "Quyosh tutilishi: Oy soyasi Yerga tushadi. Soya kichik bo'lgani uchun tutilish faqat Yerning kichik qismida ko'rinadi.",
    },
    {
      type: "explainer",
      heading: "Soya va yarim soya",
      body:
        "Yorug'lik to'g'ri chiziq bo'ylab tarqaladi — soya shu yo'l-yo'lakay paydo bo'ladi. Lekin Oy soyasi oddiy emas: u ikki qismdan iborat.\n\nUmbra — to'liq qorong'i ichki soya. Bu yerda Quyosh butunlay to'silgan, to'liq Quyosh tutilishi ko'rinadi.\n\nPenumbra — qisman qorong'i tashqi soya. Bu yerdan Quyoshning bir qismi ko'rinadi — qisman tutilish.\n\nShuning uchun bir tutilishni Toshkentda to'liq ko'rishingiz mumkin, Samarqandda esa faqat qisman ko'rinadi.",
    },
    {
      type: "story",
      heading: "Beruniy va 1019-yilgi tutilish",
      body:
        "1019-yilda, Buyuk olim Abu Rayhon Beruniy Hindistonda yashagan paytda Quyosh tutilishini bevosita kuzatdi. U faqat tomosha qilmadi — vaqtni, davomiyligini, soyaning shaklini aniq yozib qoldirdi.\n\nO'sha kuzatuvlar asosida Beruniy Yerning radiusini hisoblab chiqdi. Uning natijasi — 6339,9 km. Bugungi aniq qiymat — 6371 km. Xato bor-yo'g'i 0,5%.\n\nMing yil oldin, teleskop ham, sun'iy yo'ldosh ham yo'q paytda — geometriya va aql bilan.",
    },
    {
      type: "mcq",
      question:
        "Oy tutilishi nima? Bunda Oy Yer soyasiga kiradi va qizg'ish rangga bo'yaladi.",
      options: [
        "Yer Quyosh va Oy o'rtasiga kelganda",
        "Oy Quyosh va Yer o'rtasiga kelganda",
        "Quyosh Oy ortida turganda",
        "Oy o'zi qorong'i bo'lganda",
      ],
      correctIndex: 0,
      explain:
        "To'g'ri — Oy tutilishi to'liq oy davrida, Yer Quyosh va Oy o'rtasiga to'g'ri kelganda yuz beradi. Yer soyasi Oyga tushadi. Atmosferadan o'tgan qizil yorug'lik Oyni qizg'ish-misli ko'rinishga keltiradi — \"qonli oy\".",
      hint:
        "Oy tutilishida soya kim tomonidan tushiriladi? Quyosh tutilishida-chi?",
    },
    {
      type: "sequence",
      prompt:
        "To'liq Quyosh tutilishining bosqichlarini tartib bilan tanlang (1 dan 4 gacha).",
      pool: [3, 1, 4, 2],
      order: [1, 2, 3, 4],
      reveal:
        "1 — Oy Quyoshning chekkasini to'sa boshlaydi (qisman tutilish). 2 — Oy Quyosh diskini deyarli to'liq qoplaydi. 3 — To'liq tutilish: faqat tojli halqa ko'rinadi (2-3 daqiqa). 4 — Oy chiqib ketadi, kunduz qaytadi.",
    },
    {
      type: "ask",
      heading: "Yana savolingiz bormi?",
      topic: "Quyosh va Oy tutilishi, soya va yarim soya",
    },
    {
      type: "done",
      title: "Bir yulduz yondi",
      body:
        "Endi tutilishlar tasodif emas — Quyosh, Oy va Yerning aniq geometrik qatorga tushishi ekanini bilasiz. Va Beruniy ming yil avval shu hodisani bizning yurtimizda hisob-kitobga aylantirgan.",
    },
  ],
};

// ---- Bob VI · Yorug'lik · Kamalak va spektr -------------------------------
export const kamalakLesson: Lesson = {
  id: "kamalak",
  subject: "physics",
  subjectLabel: "FIZIKA",
  title: "Kamalak — oq nurning siri",
  cards: [
    {
      type: "intro",
      title: "Oq yorug'likning ichida 7 ta rang yashiringan",
      hook:
        "Bahor yomg'iridan keyin osmonda kamalak chiqadi. Lekin oq Quyosh nuri qayerdan rang oladi? Javob: hech qayerdan — ranglar har doim ichida bor edi. Bugun Nyutonning kashfiyotini takrorlaymiz.",
      estMinutes: 7,
      cardCount: 8,
    },
    {
      type: "mcq",
      question: "Kamalak qachon hosil bo'ladi?",
      options: [
        "Quyosh nuri havodagi suv tomchilaridan o'tib qaytganda",
        "Bulutlar rang berib qaytganda",
        "Quyoshning o'zi rang chiqarganda",
        "Yer sayyorasi soya bersagina",
      ],
      correctIndex: 0,
      explain:
        "To'g'ri — havoda osilgan suv tomchilari kichik prizma vazifasini bajaradi. Oq nur ichkariga kirib, har bir rang turli burchakda sinadi va qaytadi. Shuning uchun ranglar ajraladi.",
      hint:
        "Kamalakni qachon ko'rasiz — quruq kunmi yoki yomg'irdan keyin?",
    },
    {
      type: "diagram",
      heading: "Prizma orqali oq nur",
      prompt:
        "Clean minimal educational physics diagram, warm cream background. Side view of a triangular glass prism in the center. A single thin white light ray enters from the left side. Inside the prism the ray bends. On the exit side (right), the single ray fans out into seven separate thin colored rays in a spread: red on top, then orange, yellow, green, blue, indigo, violet on the bottom. Dashed line shows the original ray path for comparison. Soft pencil-line shading, vector illustration style, textbook physics aesthetic, no text labels, no watermarks, generous whitespace.",
      caption:
        "Oq yorug'lik prizmaga kirganda, har bir rang o'z burchagi bilan sinadi. Natijada — yetti rang spektri.",
    },
    {
      type: "story",
      heading: "Nyutonning xonasi, 1666-yil",
      body:
        "23 yoshli Isaak Nyuton vabo tufayli universitetdan uyiga qaytdi. Uyda zerikkanida darchani qora qog'oz bilan to'sib, faqat kichik teshik qoldirdi.\n\nQuyosh nuri teshikdan o'tib, devorda oq dog' qoldirdi. Nyuton dog' yo'liga shisha prizmani qo'ydi — va devorda kamalak paydo bo'ldi.\n\nO'sha paytda ko'pchilik prizma o'zi rang yaratadi deb o'ylardi. Nyuton ikkinchi prizmani teskari qo'yib, ranglarni yana oq nurga birlashtirdi. Demak ranglar prizmadan emas, Quyoshning o'zidan keladi.\n\nShu bir tajriba bilan optika ilmi tug'ildi.",
    },
    {
      type: "explainer",
      heading: "Nima uchun ranglar ajraladi?",
      body:
        "Har bir rang yorug'likning bir to'lqin uzunligiga mos keladi. Qizil — eng uzun to'lqin (≈700 nm), binafsha — eng qisqa (≈400 nm).\n\nYorug'lik shishaga (yoki suv tomchisiga) kirganda burchakni o'zgartiradi — bu sinish deb ataladi. Qisqa to'lqin (binafsha) ko'proq, uzun to'lqin (qizil) kamroq siniadi.\n\nShuning uchun oq nurning ranglari prizmadan chiqib turli yo'nalishlarga ketadi. Yomg'irdan keyin osmondagi millionlab tomchilar — milliardlab kichik prizmalar.",
    },
    {
      type: "sort",
      prompt:
        "Quyidagi yorug'lik to'lqin uzunliklari (nanometrda). Qaysisi qizil-to'q sariq tomonda, qaysisi ko'k-binafsha tomonda?",
      bucketA: "Qizil tomon (uzun to'lqin)",
      bucketB: "Ko'k tomon (qisqa to'lqin)",
      items: [
        { value: 700, bucket: "A" },
        { value: 650, bucket: "A" },
        { value: 620, bucket: "A" },
        { value: 470, bucket: "B" },
        { value: 450, bucket: "B" },
        { value: 400, bucket: "B" },
      ],
      reveal:
        "Qizil 700 nm dan boshlanadi va sekin sariq, yashilga o'tadi. 500 nm dan past — ko'k va binafsha. Eng qisqa to'lqin — eng kuchli sinadi.",
    },
    {
      type: "mcq",
      question:
        "Prizmadan chiqayotganda eng kuchli siniadigan rang qaysi?",
      options: [
        "Qizil",
        "Yashil",
        "Sariq",
        "Binafsha",
      ],
      correctIndex: 3,
      explain:
        "To'g'ri — binafsha eng qisqa to'lqin uzunligiga ega va shisha ichida eng katta burchak bilan sinadi. Shuning uchun spektrda u eng pastda turadi.",
      hint:
        "Qisqa to'lqin qattiqroq siniadi. Spektrda eng qisqa to'lqin qaysi rang?",
    },
    {
      type: "ask",
      heading: "Yana savolingiz bormi?",
      topic: "kamalak, prizma va yorug'lik spektri",
    },
    {
      type: "done",
      title: "Bir yulduz yondi",
      body:
        "Keyingi safar kamalakni ko'rsangiz, eslang: u havodagi suv tomchilarining ichidagi geometriya. Nyutondan 360 yil keyin, siz ham xuddi o'sha kashfiyotni takrorladingiz.",
    },
  ],
};

/** Lookup helper — every Lesson Scorpius knows about, keyed by id. */
export const LESSONS_BY_ID: Record<string, Lesson> = {
  boluvchi: demoLesson,
  brachistochrone: brachistochroneLesson,
  broun: brounLesson,
  arximed: arximedLesson,
  tutilish: tutilishLesson,
  kamalak: kamalakLesson,
};
