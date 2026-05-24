import { NextResponse } from "next/server";
import { getModel } from "@/lib/ai";

export const dynamic = "force-dynamic";

/**
 * The live tutor endpoint — a student's free-text question about the current
 * topic, answered by the LLM as Scorpius (Socratic, Uzbek, age-appropriate).
 */
export async function POST(request: Request) {
  try {
    const { question, topic } = (await request.json()) as {
      question?: string;
      topic?: string;
    };
    if (!question || question.trim().length < 2) {
      return NextResponse.json({ error: "empty" }, { status: 400 });
    }

    const prompt = [
      "Siz Scorpius — 6-sinf o'quvchisi uchun do'stona, sabrli o'qituvchisiz.",
      `O'quvchi hozir shu mavzuni o'rganmoqda: ${topic ?? "matematika"}.`,
      "O'quvchining savoliga o'zbek tilida, sodda va qisqa (2-4 jumla) javob bering.",
      "Tayyor uy-vazifa javobini bermang — tushunchani tushuntiring.",
      "",
      `Savol: ${question.trim()}`,
    ].join("\n");

    const answer = await getModel().ask(prompt);
    return NextResponse.json({ answer: answer.trim() });
  } catch {
    return NextResponse.json({ error: "failed" }, { status: 500 });
  }
}
