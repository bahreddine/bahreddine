import type { AuthUser, UserRole } from "../auth/auth.types";
import { loadUsers, saveUsers, upsertUser, emailExists, type StoredUser } from "../auth/auth.users.store";
import { mockUsers } from "../auth/auth.mock";
import { loadEnterprises, saveEnterprises, companyIdExists, addCompanyToEnterprise } from "../data/enterprises.store";

export type CreateUserPayload = {
    name: string;
    email: string;
    password: string;
    role: UserRole;

    // contexte
    enterpriseId?: string;
    companyId?: string;
};

function uid(prefix = "u") {
    return `${prefix}-${Math.random().toString(16).slice(2)}-${Date.now().toString(16)}`;
}

export async function createUserService(
    currentUser: AuthUser,
    payload: CreateUserPayload
): Promise<AuthUser> {
    // ✅ règles d’autorisation
    if (currentUser.role === "societe") {
        throw new Error("Accès refusé.");
    }

    if (currentUser.role === "client" && payload.role !== "societe") {
        throw new Error("Un client ne peut créer que des comptes société.");
    }

    // ✅ forcer le lien enterpriseId si role client
    const enterpriseId =
        currentUser.role === "client" ? currentUser.enterpriseId : payload.enterpriseId;

    if (payload.role !== "admin" && !enterpriseId) {
        throw new Error("enterpriseId requis pour client/societe.");
    }

    if (payload.role === "societe" && !payload.companyId) {
        throw new Error("companyId requis pour une société.");
    }

    // ✅ charger base (mockUsers en fallback)
    const users = loadUsers(mockUsers);

    // ✅ email unique
    if (emailExists(users, payload.email)) {
        throw new Error("Email déjà utilisé.");
    }

    // ✅ Si on crée une SOCIETE : on crée aussi la société dans les entreprises (mock)
    let finalCompanyId = payload.companyId;

    if (payload.role === "societe") {
        if (!enterpriseId) throw new Error("enterpriseId requis.");
        if (!payload.companyId) throw new Error("companyId requis (id société).");

        const enterprisesList = loadEnterprises();

        if (companyIdExists(enterprisesList, enterpriseId, payload.companyId)) {
            throw new Error("Cette société existe déjà pour ce client.");
        }

        // Ajoute la société dans l'entreprise
        const nextList = addCompanyToEnterprise(enterprisesList, enterpriseId, {
            id: payload.companyId,
            name: payload.name, // ou un champ companyName séparé (mieux, voir ci-dessous)
        });

        saveEnterprises(nextList);

        finalCompanyId = payload.companyId;
    }
    const newUser: StoredUser = {
        id: uid("u"),
        name: payload.name.trim(),
        email: payload.email.trim().toLowerCase(),
        password: payload.password,

        role: payload.role,
        enterpriseId: payload.role === "admin" ? undefined : enterpriseId,
        //companyId: payload.role === "societe" ? payload.companyId : undefined,

        companyId: payload.role === "societe" ? finalCompanyId : undefined,
    };

    const next = upsertUser(users, newUser);
    saveUsers(next);

    // renvoyer AuthUser (sans password)
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password: _pwd, ...user } = newUser;
    return user;
}
