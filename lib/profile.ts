/** The student profile captured at onboarding — see UX-DESIGN.md §9.3. */
export interface StudentProfile {
  name: string;
  grade: number;
  interests: string[];
  favouriteSubject: string;
  goal: string;
}

const STORAGE_KEY = "scorpius:profile";

/** Persist the profile so the app can greet and personalize after onboarding. */
export function saveProfile(profile: StudentProfile): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // localStorage unavailable — the profile simply won't persist
  }
}

export function loadProfile(): StudentProfile | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as StudentProfile) : null;
  } catch {
    return null;
  }
}
