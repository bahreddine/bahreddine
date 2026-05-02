import { useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";
import { Navigate, useNavigate } from "react-router-dom";

import type { UserRole } from "../../auth/auth.types";
import { useAuth } from "../../auth/useAuth";
import { useToast } from "../../hooks/useToast";
import { Toast } from "../../components/Toast";

import { enterprises } from "../../data/mock";
import { createUserService } from "../../services/auth.admin.service";
import { slugify } from "../../data/enterprises.store";

type FormState = {
  name: string;
  email: string;
  password: string;
  role: UserRole;

  enterpriseId?: string;

  // Pour rôle societe (nouvelle société)
  companyName?: string;
  companyId?: string;
};

type FormErrors = Partial<{
  global: string;
  name: string;
  email: string;
  password: string;
  enterpriseId: string;
  companyName: string;
  companyId: string;
}>;

function isEmailValid(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function CreateAccountPage() {
  // ✅ Hooks toujours appelés en premier (IMPORTANT)
  const { user } = useAuth();
  const nav = useNavigate();
  const { toast, setToast, showToast } = useToast();

  const [errors, setErrors] = useState<FormErrors>({});

  const [editingCompanyId, setEditingCompanyId] = useState(false);
  const [companyIdDraft, setCompanyIdDraft] = useState("");

  // allowedRoles calculable même si user est null
  const allowedRoles: UserRole[] = useMemo(() => {
    if (!user) return ["societe"];
    return user.role === "admin" ? ["admin", "client", "societe"] : ["societe"];
  }, [user]);

  const enterpriseOptions = useMemo(() => enterprises, []);

  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    password: "",
    role: "societe",
    enterpriseId: undefined,
    companyName: "",
    companyId: "",
  });

  // ✅ Quand user arrive (après login / init), on initialise role et enterpriseId
  useEffect(() => {
    if (!user) return;

    setForm((prev) => ({
      ...prev,
      role: allowedRoles[0],
      enterpriseId: user.role === "client" ? user.enterpriseId : prev.enterpriseId,
    }));
  }, [user, allowedRoles]);

  // ✅ Guards APRÈS les hooks (IMPORTANT)
  if (!user) return null;

  // societe n'a pas accès
  if (user.role === "societe") {
    return <Navigate to="/dashboard" replace />;
  }

  // -----------------------
  // Helpers UI
  // -----------------------
  const clearFieldError = (key: keyof FormErrors) => {
    setErrors((prev) => {
      if (!prev[key] && !prev.global) return prev;
      const next = { ...prev };
      delete next[key];
      delete next.global;
      return next;
    });
  };

  const validate = (): FormErrors => {
    const e: FormErrors = {};

    if (!form.name.trim()) e.name = "Le nom est obligatoire.";

    if (!form.email.trim()) e.email = "L’email est obligatoire.";
    else if (!isEmailValid(form.email)) e.email = "Format d’email invalide.";

    if (!form.password.trim()) e.password = "Le mot de passe est obligatoire.";
    else if (form.password.length < 4) e.password = "Mot de passe trop court (min 4 caractères).";

    // enterprise obligatoire pour client/societe
    if (form.role !== "admin" && !form.enterpriseId) {
      e.enterpriseId = "Veuillez sélectionner une entreprise.";
    }

    // societe : création nouvelle société (nom + id)
    if (form.role === "societe") {
      if (!form.companyName?.trim()) e.companyName = "Nom de la société obligatoire.";
      if (!form.companyId?.trim()) e.companyId = "ID société obligatoire.";
      else if (form.companyId.length < 2) e.companyId = "ID société trop court.";
    }

    if (Object.keys(e).length > 0) {
      e.global = "Veuillez corriger les champs en rouge.";
    }

    return e;
  };

  // -----------------------
  // Events
  // -----------------------
  const onRoleChange = (role: UserRole) => {
    setEditingCompanyId(false);
    setCompanyIdDraft("");
    setErrors({});

    setForm((prev) => {
      // enterpriseId rules
      const nextEnterpriseId =
        role === "admin"
          ? undefined
          : user.role === "client"
            ? user.enterpriseId
            : prev.enterpriseId;

      return {
        ...prev,
        role,
        enterpriseId: nextEnterpriseId,

        // si on quitte "societe", on efface les champs société
        companyName: role === "societe" ? prev.companyName : "",
        companyId: role === "societe" ? prev.companyId : "",
      };
    });
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setErrors({});

    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    try {
      const created = await createUserService(user, {
        name: form.name,
        email: form.email,
        password: form.password,
        role: form.role,
        enterpriseId: form.role === "admin" ? undefined : form.enterpriseId,
        companyId: form.role === "societe" ? form.companyId : undefined,
      });

      showToast("success", `✅ Compte créé : ${created.email}`);

      setForm((prev) => ({
        ...prev,
        name: "",
        email: "",
        password: "",
        companyName: prev.role === "societe" ? "" : prev.companyName,
        companyId: prev.role === "societe" ? "" : prev.companyId,
      }));

      setEditingCompanyId(false);
      setCompanyIdDraft("");
      setErrors({});
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Erreur création compte";

      // Message global + si le message parle d’email, on met aussi l’erreur sur le champ email
      const e: FormErrors = { global: msg };
      if (msg.toLowerCase().includes("email")) e.email = msg;

      setErrors(e);
      showToast("danger", msg);
    }
  };

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <h1 className="text-2xl font-semibold text-slate-900">Créer un compte</h1>
        <p className="mt-1 text-sm text-slate-600">
          {user.role === "admin"
            ? "Admin peut créer des comptes admin, client et société."
            : "Client peut créer uniquement des comptes société liés à son client."}
        </p>
      </div>

      <form onSubmit={submit} className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
        {/* ✅ Global error */}
        {errors.global && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            <div className="font-semibold">Erreur</div>
            <div className="mt-1">{errors.global}</div>
          </div>
        )}

        {/* Base fields */}
        <div className="grid gap-3 sm:grid-cols-2">
          {/* Name */}
          <div>
            <label className="text-xs font-semibold text-slate-600">Nom</label>
            {errors.name && <div className="mt-1 text-xs font-semibold text-red-600">{errors.name}</div>}
            <input
              value={form.name}
              onChange={(e) => {
                setForm((p) => ({ ...p, name: e.target.value }));
                clearFieldError("name");
              }}
              className={[
                "mt-1 w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-4",
                errors.name ? "border-red-300 focus:ring-red-200" : "border-slate-200 focus:ring-[#289295]/20",
              ].join(" ")}
              placeholder="Nom affiché"
              required
            />
          </div>

          {/* Role */}
          <div>
            <label className="text-xs font-semibold text-slate-600">Rôle</label>
            <select
              value={form.role}
              onChange={(e) => onRoleChange(e.target.value as UserRole)}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            >
              {allowedRoles.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>

          {/* Email */}
          <div>
            <label className="text-xs font-semibold text-slate-600">Email</label>
            {errors.email && <div className="mt-1 text-xs font-semibold text-red-600">{errors.email}</div>}
            <input
              value={form.email}
              onChange={(e) => {
                setForm((p) => ({ ...p, email: e.target.value }));
                clearFieldError("email");
              }}
              className={[
                "mt-1 w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-4",
                errors.email ? "border-red-300 focus:ring-red-200" : "border-slate-200 focus:ring-[#289295]/20",
              ].join(" ")}
              placeholder="email@demo.com"
              type="email"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="text-xs font-semibold text-slate-600">Mot de passe</label>
            {errors.password && <div className="mt-1 text-xs font-semibold text-red-600">{errors.password}</div>}
            <input
              value={form.password}
              onChange={(e) => {
                setForm((p) => ({ ...p, password: e.target.value }));
                clearFieldError("password");
              }}
              className={[
                "mt-1 w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-4",
                errors.password ? "border-red-300 focus:ring-red-200" : "border-slate-200 focus:ring-[#289295]/20",
              ].join(" ")}
              placeholder="******"
              type="password"
              required
            />
          </div>
        </div>

        {/* Enterprise selection for client/societe */}
        {form.role !== "admin" && (
          <div>
            <label className="text-xs font-semibold text-slate-600">Client (Entreprise)</label>
            {errors.enterpriseId && (
              <div className="mt-1 text-xs font-semibold text-red-600">{errors.enterpriseId}</div>
            )}
            <select
              value={form.enterpriseId ?? ""}
              onChange={(e) => {
                setForm((p) => ({
                  ...p,
                  enterpriseId: e.target.value,
                }));
                clearFieldError("enterpriseId");
              }}
              className={[
                "mt-1 w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-4",
                errors.enterpriseId ? "border-red-300 focus:ring-red-200" : "border-slate-200 focus:ring-[#289295]/20",
              ].join(" ")}
              disabled={user.role === "client"}
              required
            >
              <option value="" disabled>
                Sélectionner…
              </option>
              {enterpriseOptions.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.name}
                </option>
              ))}
            </select>

            {user.role === "client" && (
              <div className="mt-1 text-xs text-slate-500">Lié automatiquement à votre client.</div>
            )}
          </div>
        )}

        {/* Société: new company */}
        {form.role === "societe" && (
          <div className="grid gap-3 sm:grid-cols-2">
            {/* Company name */}
            <div>
              <label className="text-xs font-semibold text-slate-600">Nom de la société</label>
              {errors.companyName && (
                <div className="mt-1 text-xs font-semibold text-red-600">{errors.companyName}</div>
              )}
              <input
                value={form.companyName ?? ""}
                onChange={(e) => {
                  const name = e.target.value;
                  setForm((p) => ({
                    ...p,
                    companyName: name,
                    companyId: editingCompanyId ? p.companyId : slugify(name),
                  }));
                  clearFieldError("companyName");
                }}
                className={[
                  "mt-1 w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-4",
                  errors.companyName ? "border-red-300 focus:ring-red-200" : "border-slate-200 focus:ring-[#289295]/20",
                ].join(" ")}
                placeholder="Ex: EBS CONTROLE"
                required
              />
            </div>

            {/* Company id with edit mode */}
            <div>
              <label className="text-xs font-semibold text-slate-600">ID Société</label>
              {errors.companyId && (
                <div className="mt-1 text-xs font-semibold text-red-600">{errors.companyId}</div>
              )}

              <div className="mt-1 flex items-center gap-2">
                <input
                  value={editingCompanyId ? companyIdDraft : (form.companyId ?? "")}
                  onChange={(e) => {
                    setCompanyIdDraft(slugify(e.target.value));
                    clearFieldError("companyId");
                  }}
                  readOnly={!editingCompanyId}
                  className={[
                    "w-full rounded-xl border px-3 py-2 text-sm font-mono outline-none focus:ring-4",
                    errors.companyId ? "border-red-300 focus:ring-red-200" : "border-slate-200 focus:ring-[#289295]/20",
                    editingCompanyId ? "bg-white" : "bg-slate-50 text-slate-600",
                  ].join(" ")}
                  placeholder="ex: ebs-controle"
                  required
                />

                {!editingCompanyId ? (
                  <button
                    type="button"
                    onClick={() => {
                      setCompanyIdDraft(form.companyId ?? "");
                      setEditingCompanyId(true);
                    }}
                    className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Modifier
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setForm((p) => ({ ...p, companyId: slugify(companyIdDraft) }));
                        setEditingCompanyId(false);
                      }}
                      className="rounded-xl bg-[#289295] px-3 py-2 text-sm font-semibold text-white hover:opacity-95"
                    >
                      Valider
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setForm((p) => ({ ...p, companyId: slugify(p.companyName ?? "") }));
                        setEditingCompanyId(false);
                      }}
                      className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      Annuler
                    </button>
                  </>
                )}
              </div>

              <div className="mt-1 text-[11px] text-slate-500">
                URL : <span className="font-mono">/societes/{form.companyId || "…"}</span>
              </div>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={() => nav(-1)}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Annuler
          </button>

          <button
            type="submit"
            className="rounded-xl bg-[#289295] px-4 py-2 text-sm font-semibold text-white hover:opacity-95"
          >
            Créer
          </button>
        </div>
      </form>

      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}