"use client";

import { useState } from "react";
import { Camera, Upload } from "lucide-react";
import { LessonDeck } from "@/components/learn/LessonDeck";
import { BottomNav } from "@/components/nav/BottomNav";
import { homeworkWalkthrough } from "@/lib/homework";

/**
 * Homework surface — upload a problem photo, then a Socratic walkthrough that
 * guides the student to the answer (never hands it over). The walkthrough is a
 * cached Lesson rendered in the same card deck as Learn mode.
 */
export function HomeworkFlow() {
  const [started, setStarted] = useState(false);

  if (started) {
    return <LessonDeck lesson={homeworkWalkthrough} />;
  }

  return (
    <main className="relative flex min-h-dvh flex-col items-center justify-center px-6">
      <div className="w-full max-w-[440px] text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-void-700">
          <Camera className="h-7 w-7 text-void-200" />
        </div>
        <h1 className="mt-5 text-[1.7rem] font-semibold text-void-100">
          Uy vazifangizni yuklang
        </h1>
        <p className="mt-2 text-void-300">
          Masala rasmini yuklang — Scorpius tayyor javobni bermaydi, balki uni
          birga yechishda yordam beradi.
        </p>

        <label className="mt-7 flex h-40 cursor-pointer flex-col items-center justify-center gap-2 rounded-[22px] border-2 border-dashed border-void-500 transition-colors hover:border-antares-500">
          <Upload className="h-6 w-6 text-void-300" />
          <span className="text-sm font-medium text-void-200">Rasm tanlang</span>
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={() => setStarted(true)}
          />
        </label>

        <button
          type="button"
          onClick={() => setStarted(true)}
          className="mt-4 inline-flex h-[46px] items-center justify-center rounded-full border border-void-600 px-6 text-sm font-semibold text-void-200 transition hover:border-void-400 active:scale-[0.97]"
        >
          Namuna masala bilan ko&apos;rish
        </button>
      </div>
      <BottomNav />
    </main>
  );
}
