import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/useAuth";
import { loginService } from "../services/auth.service";

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const user = await loginService({ email, password });
      login(user);

      // ✅ Redirection UNIQUE (option A)
      navigate("/entreprises", { replace: true });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Identifiants invalides";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm rounded-2xl bg-white p-6 shadow"
      >
        <h1 className="mb-4 text-xl font-semibold text-slate-900">Connexion</h1>

        <div className="space-y-3">
          <input
            type="email"
            placeholder="Email"
            className="w-full rounded-lg border px-3 py-2"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Mot de passe"
            className="w-full rounded-lg border px-3 py-2"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {error && <p className="mt-3 text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="mt-4 w-full rounded-lg bg-[#289295] py-2 text-white hover:opacity-90 disabled:opacity-50"
        >
          {loading ? "Connexion..." : "Se connecter"}
        </button>

        {/* Aide dev */}

        <div className="mt-4 text-xs text-slate-500 space-y-1">
          <p>Admin : admin@demo.com / admin</p>
          <p>Client EBS : ebs@demo.com / client</p>
          <p>Client NOVA : nova@demo.com / client</p>
          <p>Client ATLAS : atlas@demo.com / client</p>
          <p>Société EBS ETUDE : ebs-etude@demo.com / societe</p>
          <p>Société NOVA LYON : nova-lyon@demo.com / societe</p>
        </div>
      </form>
    </div>
  );
}
