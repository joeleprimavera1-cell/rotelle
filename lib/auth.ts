import { User, SocialUserData, AuthProvider } from "./types";
import { MOCK_USERS, REGEX_EMAIL, REGEX_PASSWORD } from "./constants";

let users = { ...MOCK_USERS };

export function validateEmail(email: string): boolean {
  return REGEX_EMAIL.test(email);
}

export function validatePassword(password: string): {
  valid: boolean;
  errors: string[];
} {
  const errors: string[] = [];

  if (password.length < 8) {
    errors.push("La password deve contenere almeno 8 caratteri");
  }
  if (!/[a-z]/.test(password)) {
    errors.push("La password deve contenere almeno una minuscola");
  }
  if (!/[A-Z]/.test(password)) {
    errors.push("La password deve contenere almeno una maiuscola");
  }
  if (!/\d/.test(password)) {
    errors.push("La password deve contenere almeno un numero");
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

export async function registerUser(data: {
  name: string;
  email: string;
  password: string;
}): Promise<{ success: boolean; user?: User; error?: string }> {
  if (!validateEmail(data.email)) {
    return { success: false, error: "Email non valida" };
  }

  const passwordValidation = validatePassword(data.password);
  if (!passwordValidation.valid) {
    return { success: false, error: passwordValidation.errors.join(". ") };
  }

  const existingUser = Object.values(users).find((u) => u.email === data.email);
  if (existingUser) {
    return { success: false, error: "Email già registrata" };
  }

  const newUser: User = {
    id: `u${Date.now()}`,
    name: data.name,
    username: `@${data.name.toLowerCase().replace(/\s/g, "")}`,
    email: data.email,
    emailVerified: false,
    password: data.password,
    avatar: `https://picsum.photos/seed/${data.email}/200/200`,
    rating: 0,
    reviewCount: 0,
    isVerified: false,
    location: "Italia",
    memberSince: new Date().toLocaleDateString("it-IT", {
      month: "long",
      year: "numeric",
    }),
    authProvider: "email",
    favorites: [],
    savedSearches: [],
    activeListings: 0,
    soldListings: 0,
    archivedListings: 0,
  };

  users[newUser.id] = newUser;

  return { success: true, user: newUser };
}

export async function loginUser(
  email: string,
  password: string
): Promise<{ success: boolean; user?: User; error?: string }> {
  const user = Object.values(users).find((u) => u.email === email);

  if (!user) {
    return { success: false, error: "Email o password non corretti" };
  }

  if (user.password !== password) {
    return { success: false, error: "Email o password non corretti" };
  }

  if (!user.emailVerified) {
    return { success: false, error: "Email non verificata. Controlla la tua casella di posta." };
  }

  return { success: true, user };
}

export async function verifyEmail(email: string): Promise<{ success: boolean; error?: string }> {
  const user = Object.values(users).find((u) => u.email === email);

  if (!user) {
    return { success: false, error: "Utente non trovato" };
  }

  user.emailVerified = true;
  users[user.id] = user;

  return { success: true };
}

export async function sendPasswordResetEmail(email: string): Promise<{ success: boolean; error?: string }> {
  const user = Object.values(users).find((u) => u.email === email);

  if (!user) {
    return { success: false, error: "Email non registrata" };
  }

  console.log(`[MOCK] Password reset email sent to ${email}`);
  return { success: true };
}

export async function resetPassword(
  email: string,
  newPassword: string
): Promise<{ success: boolean; error?: string }> {
  const user = Object.values(users).find((u) => u.email === email);

  if (!user) {
    return { success: false, error: "Utente non trovato" };
  }

  const passwordValidation = validatePassword(newPassword);
  if (!passwordValidation.valid) {
    return { success: false, error: passwordValidation.errors.join(". ") };
  }

  user.password = newPassword;
  users[user.id] = user;

  return { success: true };
}

export function getCurrentUser(): User | null {
  if (typeof window === "undefined") return null;
  const userJson = localStorage.getItem("currentUser");
  return userJson ? JSON.parse(userJson) : null;
}

export function setCurrentUser(user: User | null): void {
  if (typeof window === "undefined") return;
  if (user) {
    localStorage.setItem("currentUser", JSON.stringify(user));
  } else {
    localStorage.removeItem("currentUser");
  }
}

export async function socialLogin(
  socialData: SocialUserData
): Promise<{ success: boolean; user?: User; error?: string; needsVerification?: boolean }> {
  const { provider, email, name } = socialData;

  if (!validateEmail(email)) {
    return { success: false, error: "Email non valida" };
  }

  const existingUser = Object.values(users).find((u) => u.email === email);

  if (existingUser) {
    if (existingUser.authProvider && existingUser.authProvider !== provider) {
      return { 
        success: false, 
        error: `Questa email è già registrata con ${existingUser.authProvider}. Usa lo stesso metodo per accedere.` 
      };
    }

    if (!existingUser.emailVerified) {
      console.log(`[MOCK] Verification email re-sent to ${email}`);
      return { 
        success: false, 
        error: "Email non verificata. Controlla la tua casella di posta.",
        needsVerification: true
      };
    }

    return { success: true, user: existingUser };
  }

  const newUser: User = {
    id: `u${Date.now()}`,
    name: name,
    username: `@${name.toLowerCase().replace(/\s/g, "")}`,
    email: email,
    emailVerified: false,
    avatar: `https://picsum.photos/seed/${email}/200/200`,
    rating: 0,
    reviewCount: 0,
    isVerified: false,
    location: "Italia",
    memberSince: new Date().toLocaleDateString("it-IT", {
      month: "long",
      year: "numeric",
    }),
    authProvider: provider,
    favorites: [],
    savedSearches: [],
    activeListings: 0,
    soldListings: 0,
    archivedListings: 0,
  };

  users[newUser.id] = newUser;

  console.log(`[MOCK] Verification email sent to ${email} for new ${provider} account`);

  return { 
    success: false, 
    error: "Account creato! Controlla la tua email per verificare l'account.",
    needsVerification: true
  };
}

export function getMockSocialUserData(provider: AuthProvider): SocialUserData {
  const mockData: Record<AuthProvider, { email: string; name: string }> = {
    google: { email: "utente.google@gmail.com", name: "Utente Google" },
    facebook: { email: "utente.facebook@facebook.com", name: "Utente Facebook" },
    apple: { email: "utente.apple@icloud.com", name: "Utente Apple" },
    email: { email: "", name: "" },
  };

  return {
    provider,
    ...mockData[provider],
  };
}
