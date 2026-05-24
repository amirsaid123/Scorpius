"use client";

import { useState, type InputHTMLAttributes, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { Check, ChevronLeft, GraduationCap, Link2, Loader2, Phone, Star } from "lucide-react";
import { saveProfile } from "@/lib/profile";

interface Profile {
  username: string;
  grade: number;
  age: number;
  parentPhone: string;
  interests: string[];
  favouriteSubject: string;
  hardestSubject: string;
  goal: string;
}

const INTERESTS = [
  "Futbol",
  "Super-qahramonlar",
  "Video o'yinlar",
  "Kosmos",
  "Musiqa",
  "Tabiat",
  "Texnologiya",
  "San'at",
];

const STARS = [
  { top: 8, left: 16, s: 2 },
  { top: 14, left: 78, s: 1.5 },
  { top: 26, left: 40, s: 1 },
  { top: 33, left: 88, s: 2 },
  { top: 47, left: 9, s: 1.5 },
  { top: 58, left: 70, s: 1 },
  { top: 66, left: 28, s: 2 },
  { top: 74, left: 90, s: 1.5 },
  { top: 82, left: 52, s: 1 },
  { top: 90, left: 20, s: 1.5 },
];

const SUBJECTS = [
  "Matematika",
  "Fizika",
  "Ona tili",
  "Adabiyot",
  "Tarix",
  "Tabiiy fan",
  "Ingliz tili",
  "Informatika",
  "Geografiya",
];

const GOALS = [
  "Baholarimni yaxshilash",
  "Imtihonga tayyorlanish",
  "Yangi narsa o'rganish",
  "Sevimli fanni chuqurroq bilish",
];

const STEP_COUNT = 8;

function Frame({ step, onBack, children }: { step: number; onBack?: () => void; children: ReactNode }) {
  return (
    <main className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-6">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {STARS.map((st, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-star-bright"
            style={{ top: `${st.top}%`, left: `${st.left}%`, width: st.s, height: st.s, opacity: 0.4 }}
          />
        ))}
      </div>

      <div className="absolute left-0 right-0 top-5 flex items-center justify-center gap-2">
        {Array.from({ length: STEP_COUNT }).map((_, i) => (
          <span
            key={i}
            className="h-1.5 rounded-full transition-all duration-300"
            style={{
              width: i === step ? 22 : 7,
              backgroundColor: i <= step ? "var(--color-antares-500)" : "var(--color-void-600)",
            }}
          />
        ))}
      </div>
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          aria-label="Orqaga"
          className="absolute left-5 top-11 flex h-9 w-9 items-center justify-center rounded-full border border-void-600 text-void-300 transition hover:text-void-100 active:scale-[0.97]"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
      )}

      <div key={step} className="rise-in relative w-full max-w-[440px]">
        {children}
      </div>
    </main>
  );
}

function Field(props: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className="h-14 w-full rounded-[14px] border border-void-500 bg-void-700 px-4 text-lg text-void-100 outline-none transition-colors placeholder:text-void-400 focus:border-antares-500"
    />
  );
}

function PrimaryButton({
  children,
  disabled,
  onClick,
}: {
  children: ReactNode;
  disabled?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="mt-7 inline-flex h-[52px] w-full items-center justify-center rounded-full bg-antares-500 text-[1.05rem] font-semibold text-void-100 transition hover:bg-antares-300 active:scale-[0.97] disabled:opacity-40"
    >
      {children}
    </button>
  );
}

function Chip({
  label,
  active,
  onClick,
}: {
  label: number;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={
        "h-11 w-11 rounded-full text-sm font-semibold transition active:scale-[0.94] " +
        (active
          ? "bg-antares-500 text-void-100"
          : "border border-void-600 text-void-200 hover:border-void-400")
      }
    >
      {label}
    </button>
  );
}

function AccountStep({ onNext }: { onNext: (username: string) => void }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const ok = username.trim().length >= 3 && password.length >= 4;
  return (
    <div>
      <h1 className="text-[1.7rem] font-semibold text-void-100">Sizni nima deb chaqiraylik?</h1>
      <p className="mt-2 text-void-300">
        Haqiqiy ism shart emas — o&apos;zingizga yoqqan nomni tanlang.
      </p>
      <div className="mt-6 flex flex-col gap-3">
        <Field
          placeholder="Ismingiz yoki taxallus"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <Field
          type="password"
          placeholder="Maxfiy so'z"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      <PrimaryButton disabled={!ok} onClick={() => onNext(username.trim())}>
        Davom etish
      </PrimaryButton>
    </div>
  );
}

function ProfileStep({ onNext }: { onNext: (grade: number, age: number) => void }) {
  const [grade, setGrade] = useState(6);
  const [age, setAge] = useState(12);
  return (
    <div>
      <div className="flex items-center gap-2 text-void-300">
        <GraduationCap className="h-5 w-5" />
        <span className="text-sm font-medium">Sinf va yosh</span>
      </div>
      <h1 className="mt-3 text-[1.7rem] font-semibold text-void-100">
        Nechanchi sinfda o&apos;qiysiz?
      </h1>
      <div className="mt-5 flex flex-wrap gap-2">
        {Array.from({ length: 12 }).map((_, i) => (
          <Chip key={i} label={i + 1} active={grade === i + 1} onClick={() => setGrade(i + 1)} />
        ))}
      </div>
      <p className="mt-6 text-sm font-medium text-void-300">Yoshingiz</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {Array.from({ length: 9 }).map((_, i) => (
          <Chip key={i} label={i + 7} active={age === i + 7} onClick={() => setAge(i + 7)} />
        ))}
      </div>
      <PrimaryButton onClick={() => onNext(grade, age)}>Davom etish</PrimaryButton>
    </div>
  );
}

function EmaktabStep({ onNext }: { onNext: () => void }) {
  const [state, setState] = useState<"idle" | "connecting" | "done">("idle");
  return (
    <div className="text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-void-600">
        {state === "done" ? (
          <Check className="h-7 w-7 text-signal-correct" />
        ) : state === "connecting" ? (
          <Loader2 className="h-7 w-7 animate-spin text-signal-info" />
        ) : (
          <Link2 className="h-7 w-7 text-void-200" />
        )}
      </div>
      <h1 className="mt-5 text-[1.7rem] font-semibold text-void-100">
        emaktab hisobingizni ulang
      </h1>
      <p className="mt-2 text-void-300">
        {state === "done"
          ? "Tayyor — baholaringiz va dars jadvalingiz yuklandi."
          : state === "connecting"
            ? "Ulanmoqda — baholaringiz o'qilmoqda…"
            : "Scorpius baholaringizni o'qib, darslarni aynan sizga moslaydi."}
      </p>
      {state === "done" ? (
        <PrimaryButton onClick={onNext}>Davom etish</PrimaryButton>
      ) : (
        <PrimaryButton
          disabled={state === "connecting"}
          onClick={() => {
            setState("connecting");
            setTimeout(() => setState("done"), 1600);
          }}
        >
          {state === "connecting" ? "Ulanmoqda…" : "emaktabni ulash"}
        </PrimaryButton>
      )}
    </div>
  );
}

function ParentStep({ onNext }: { onNext: (phone: string) => void }) {
  const [phone, setPhone] = useState("");
  return (
    <div>
      <div className="flex items-center gap-2 text-void-300">
        <Phone className="h-5 w-5" />
        <span className="text-sm font-medium">Ota-ona aloqasi</span>
      </div>
      <h1 className="mt-3 text-[1.7rem] font-semibold text-void-100">
        Ota-onangizning raqami
      </h1>
      <p className="mt-2 text-void-300">
        Ota-onangiz yutuqlaringiz haqida qisqa hisobot oladi.
      </p>
      <div className="mt-6">
        <Field
          type="tel"
          inputMode="tel"
          placeholder="+998 90 123 45 67"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
      </div>
      <PrimaryButton onClick={() => onNext(phone.trim())}>Davom etish</PrimaryButton>
      <button
        type="button"
        onClick={() => onNext("")}
        className="mt-3 w-full text-sm text-void-300 transition-colors hover:text-void-100"
      >
        Hozircha o&apos;tkazib yuborish
      </button>
    </div>
  );
}

function InterestStep({ onNext }: { onNext: (interests: string[]) => void }) {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string[]>([]);

  if (index >= INTERESTS.length) {
    return (
      <div className="text-center">
        <h1 className="text-[1.7rem] font-semibold text-void-100">
          Ajoyib — {picked.length} ta yulduz tanladingiz
        </h1>
        <p className="mt-2 text-void-300">Darslaringiz shu qiziqishlaringizga moslanadi.</p>
        <PrimaryButton onClick={() => onNext(picked)}>Davom etish</PrimaryButton>
      </div>
    );
  }

  const current = INTERESTS[index];
  function decide(keep: boolean) {
    if (keep) setPicked((p) => [...p, current]);
    setIndex((i) => i + 1);
  }

  return (
    <div>
      <div className="flex items-center justify-between text-sm text-void-300">
        <span>Qiziqishlaringizni tanlang</span>
        <span>
          {index + 1} / {INTERESTS.length}
        </span>
      </div>
      <div className="mt-3 flex h-5 items-center gap-1.5">
        {picked.map((_, i) => (
          <Star key={i} className="h-4 w-4 text-star-bright" fill="currentColor" />
        ))}
      </div>
      <div
        key={index}
        className="rise-in mt-4 flex h-44 items-center justify-center rounded-[22px] border border-void-500 bg-void-800"
      >
        <span className="text-[2rem] font-semibold text-void-100">{current}</span>
      </div>
      <div className="mt-5 flex gap-3">
        <button
          type="button"
          onClick={() => decide(false)}
          className="h-[52px] flex-1 rounded-full border border-void-600 font-semibold text-void-300 transition hover:text-void-100 active:scale-[0.97]"
        >
          O&apos;tkazib yuborish
        </button>
        <button
          type="button"
          onClick={() => decide(true)}
          className="h-[52px] flex-1 rounded-full bg-antares-500 font-semibold text-void-100 transition hover:bg-antares-300 active:scale-[0.97]"
        >
          Bu men
        </button>
      </div>
    </div>
  );
}

function SubjectsStep({
  onNext,
}: {
  onNext: (favourite: string, hardest: string) => void;
}) {
  const [favourite, setFavourite] = useState("");
  const [hardest, setHardest] = useState("");

  function chipRow(selected: string, set: (s: string) => void) {
    return (
      <div className="mt-2 flex flex-wrap gap-2">
        {SUBJECTS.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => set(s)}
            className={
              "rounded-full px-3.5 py-2 text-sm font-medium transition active:scale-[0.96] " +
              (selected === s
                ? "bg-antares-500 text-void-100"
                : "border border-void-600 text-void-200 hover:border-void-400")
            }
          >
            {s}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-[1.7rem] font-semibold text-void-100">Fanlaringiz haqida</h1>
      <p className="mt-4 text-sm font-medium text-void-300">Sevimli faningiz</p>
      {chipRow(favourite, setFavourite)}
      <p className="mt-5 text-sm font-medium text-void-300">Eng qiyin faningiz</p>
      {chipRow(hardest, setHardest)}
      <PrimaryButton disabled={!favourite || !hardest} onClick={() => onNext(favourite, hardest)}>
        Davom etish
      </PrimaryButton>
    </div>
  );
}

function GoalStep({ onNext }: { onNext: (goal: string) => void }) {
  const [goal, setGoal] = useState("");
  return (
    <div>
      <h1 className="text-[1.7rem] font-semibold text-void-100">Maqsadingiz nima?</h1>
      <p className="mt-2 text-void-300">
        Scorpius darslaringizni shu maqsadga yo&apos;naltiradi.
      </p>
      <div className="mt-5 flex flex-col gap-3">
        {GOALS.map((g) => (
          <button
            key={g}
            type="button"
            onClick={() => setGoal(g)}
            className={
              "rounded-[14px] border px-4 py-3.5 text-left text-base font-medium transition active:scale-[0.99] " +
              (goal === g
                ? "border-antares-500 bg-antares-50 text-void-100"
                : "border-void-500 bg-void-700 text-void-100 hover:border-void-400")
            }
          >
            {g}
          </button>
        ))}
      </div>
      <PrimaryButton disabled={!goal} onClick={() => onNext(goal)}>
        Davom etish
      </PrimaryButton>
    </div>
  );
}

function RevealStep({ profile, onFinish }: { profile: Profile; onFinish: () => void }) {
  const n = Math.max(profile.interests.length, 3);
  return (
    <div className="text-center">
      <div className="relative mx-auto h-28 w-28">
        {Array.from({ length: n }).map((_, i) => {
          const angle = (i / n) * Math.PI * 2 - Math.PI / 2;
          return (
            <span
              key={i}
              className="absolute h-2 w-2 rounded-full bg-star-bright"
              style={{
                left: `calc(50% + ${Math.cos(angle) * 46}px - 4px)`,
                top: `calc(50% + ${Math.sin(angle) * 46}px - 4px)`,
              }}
            />
          );
        })}
        <span
          className="absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-antares-500"
          style={{ boxShadow: "0 0 28px 6px rgba(232,162,26,0.55)" }}
        />
      </div>
      <h1 className="mt-6 text-[1.8rem] font-semibold text-void-100">
        Mana — sizning osmoningiz
      </h1>
      <p className="mt-2 text-void-200">
        Hozircha kichik — lekin har bir o&apos;rgangan mavzuingiz unga yangi yulduz qo&apos;shadi.
      </p>
      <PrimaryButton onClick={onFinish}>Birinchi darsni boshlash</PrimaryButton>
    </div>
  );
}

export function OnboardingFlow() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [profile, setProfile] = useState<Profile>({
    username: "",
    grade: 6,
    age: 12,
    parentPhone: "",
    interests: [],
    favouriteSubject: "",
    hardestSubject: "",
    goal: "",
  });

  return (
    <Frame step={step} onBack={step > 0 ? () => setStep((s) => s - 1) : undefined}>
      {step === 0 && (
        <AccountStep
          onNext={(username) => {
            setProfile((p) => ({ ...p, username }));
            setStep(1);
          }}
        />
      )}
      {step === 1 && (
        <ProfileStep
          onNext={(grade, age) => {
            setProfile((p) => ({ ...p, grade, age }));
            setStep(2);
          }}
        />
      )}
      {step === 2 && <EmaktabStep onNext={() => setStep(3)} />}
      {step === 3 && (
        <ParentStep
          onNext={(parentPhone) => {
            setProfile((p) => ({ ...p, parentPhone }));
            setStep(4);
          }}
        />
      )}
      {step === 4 && (
        <InterestStep
          onNext={(interests) => {
            setProfile((p) => ({ ...p, interests }));
            setStep(5);
          }}
        />
      )}
      {step === 5 && (
        <SubjectsStep
          onNext={(favouriteSubject, hardestSubject) => {
            setProfile((p) => ({ ...p, favouriteSubject, hardestSubject }));
            setStep(6);
          }}
        />
      )}
      {step === 6 && (
        <GoalStep
          onNext={(goal) => {
            setProfile((p) => ({ ...p, goal }));
            setStep(7);
          }}
        />
      )}
      {step === 7 && (
        <RevealStep
          profile={profile}
          onFinish={() => {
            saveProfile({
              name: profile.username,
              grade: profile.grade,
              interests: profile.interests,
              favouriteSubject: profile.favouriteSubject,
              goal: profile.goal,
            });
            router.push("/personalizing");
          }}
        />
      )}
    </Frame>
  );
}
