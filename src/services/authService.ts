import type { DemoSession, User } from "../types";
import { readJSON, removeKey, STORAGE_KEYS, writeJSON } from "./storage";

export const DEMO_ACCOUNTS = [
  {
    role: "student" as const,
    label: "Student Demo",
    id: "user-student-demo",
    name: "Alex Rivera",
    email: "student@campuscart.demo",
    pass: "campus123",
  },
  {
    role: "admin" as const,
    label: "Admin Demo",
    id: "user-admin-demo",
    name: "Campus Store Admin",
    email: "admin@campuscart.demo",
    pass: "admin123",
  },
] as const;

export function getSession(): DemoSession | null {
  const session = readJSON<DemoSession | null>(STORAGE_KEYS.SESSION, null);
  if (!session || !session.user || !session.user.id || !session.user.email) {
    return null;
  }
  return session;
}

export function login(
  email: string,
  password: string
): { ok: true; session: DemoSession } | { ok: false; error: string } {
  const normalizedEmail = email.trim().toLowerCase();
  const match = DEMO_ACCOUNTS.find(
    (acc) => acc.email === normalizedEmail && acc.pass === password
  );

  if (!match) {
    return {
      ok: false,
      error:
        "We couldn't sign you in. Check the demo credentials and try again.",
    };
  }

  const user: User = {
    id: match.id,
    name: match.name,
    email: match.email,
    role: match.role,
  };

  const session: DemoSession = {
    user,
    signedInAt: new Date().toISOString(),
  };

  writeJSON(STORAGE_KEYS.SESSION, session);
  return { ok: true, session };
}

export function register(
  name: string,
  email: string,
  password: string
): { ok: true; session: DemoSession } | { ok: false; error: string } {
  const cleanName = name.trim();
  const cleanEmail = email.trim().toLowerCase();

  if (cleanName.length < 2) {
    return { ok: false, error: "Please enter your full name." };
  }
  if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return { ok: false, error: "Please enter a valid email address." };
  }
  if (password.length < 6) {
    return {
      ok: false,
      error: "Please choose a password with at least 6 characters.",
    };
  }

  // Simulated student profile; password is never stored.
  const user: User = {
    id: `user-student-${Date.now()}`,
    name: cleanName,
    email: cleanEmail,
    role: "student",
  };

  const session: DemoSession = {
    user,
    signedInAt: new Date().toISOString(),
  };

  writeJSON(STORAGE_KEYS.SESSION, session);
  return { ok: true, session };
}

export function logout(): void {
  removeKey(STORAGE_KEYS.SESSION);
}
