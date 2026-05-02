/* import type { AuthUser } from "../auth/auth.types";
import { validateMockLogin } from "../auth/auth.mock";


export type LoginPayload = {
  email: string;
  password: string;
};

export async function loginService(payload: LoginPayload): Promise<AuthUser> {
  const { email, password } = payload;

  // Simule une latence réseau (pour le spinner)
  await new Promise((res) => setTimeout(res, 600));

  // Mock validation
  return validateMockLogin(email, password);
} */
import type { AuthUser } from "../auth/auth.types";
import { loadUsers } from "../auth/auth.users.store";
import { mockUsers } from "../auth/auth.mock";

export type LoginPayload = { email: string; password: string };

export async function loginService(payload: LoginPayload): Promise<AuthUser> {
  await new Promise((r) => setTimeout(r, 400));

  const users = loadUsers(mockUsers);
  const email = payload.email.trim().toLowerCase();
  const record = users.find((u) => u.email.toLowerCase() === email);

  if (!record) throw new Error("Email introuvable");
  if (record.password !== payload.password) throw new Error("Mot de passe incorrect");

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { password: _pwd, ...user } = record;
  return user;
}