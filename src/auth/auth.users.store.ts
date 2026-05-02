import type { AuthUser } from "./auth.types";

export type StoredUser = AuthUser & { password: string };

const LS_KEY = "mock_users_v1";

export function loadUsers(fallback: StoredUser[]): StoredUser[] {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as StoredUser[];
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

export function saveUsers(users: StoredUser[]) {
  localStorage.setItem(LS_KEY, JSON.stringify(users));
}

export function upsertUser(users: StoredUser[], user: StoredUser) {
  const idx = users.findIndex((u) => u.email.toLowerCase() === user.email.toLowerCase());
  if (idx === -1) return [...users, user];
  const next = [...users];
  next[idx] = user;
  return next;
}

export function emailExists(users: StoredUser[], email: string) {
  return users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase());
}