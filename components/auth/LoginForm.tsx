"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import Link from "next/link";

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/dashboard";
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: Record<string, string> = {};

    if (!formData.email.trim()) {
      newErrors.email = "L'email è obbligatoria";
    }

    if (!formData.password) {
      newErrors.password = "La password è obbligatoria";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsLoading(true);
    setErrors({});

    try {
      const result = await signIn("credentials", {
        email: formData.email,
        password: formData.password,
        redirect: false,
      });

      if (result?.error) {
        setErrors({ form: "Email o password non corretti" });
      } else {
        router.push(callbackUrl);
        router.refresh();
      }
    } catch {
      setErrors({ form: "Si è verificato un errore. Riprova." });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {errors.form && (
        <div className="bg-destructive/10 border border-destructive/20 text-destructive p-4 rounded-xl text-sm flex items-start gap-3">
          <span className="material-symbols-outlined text-lg">info</span>
          <span>{errors.form}</span>
        </div>
      )}

      <div>
        <label htmlFor="email" className="block text-sm font-semibold text-foreground mb-2">
          Email
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className={`w-full px-4 py-3.5 rounded-xl border-2 ${
            errors.email
              ? "border-destructive bg-destructive/5"
              : "border-border bg-card"
          } focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all placeholder:text-muted-foreground`}
          placeholder="la.tua@email.com"
          disabled={isLoading}
          autoComplete="email"
        />
        {errors.email && (
          <p className="text-destructive text-sm mt-1.5 flex items-center gap-1">
            <span className="material-symbols-outlined text-sm">error</span>
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <label htmlFor="password" className="block text-sm font-semibold text-foreground">
            Password
          </label>
          <Link
            href="/recupero-password"
            className="text-sm font-medium text-primary hover:text-primary/80 transition-colors"
          >
            Dimenticata?
          </Link>
        </div>
        <input
          type="password"
          id="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          className={`w-full px-4 py-3.5 rounded-xl border-2 ${
            errors.password
              ? "border-destructive bg-destructive/5"
              : "border-border bg-card"
          } focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all placeholder:text-muted-foreground`}
          placeholder="••••••••"
          disabled={isLoading}
          autoComplete="current-password"
        />
        {errors.password && (
          <p className="text-destructive text-sm mt-1.5 flex items-center gap-1">
            <span className="material-symbols-outlined text-sm">error</span>
            {errors.password}
          </p>
        )}
      </div>

      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          id="remember"
          className="w-4 h-4 rounded border-border text-primary focus:ring-2 focus:ring-primary/20 cursor-pointer"
        />
        <label htmlFor="remember" className="text-sm text-muted-foreground cursor-pointer select-none">
          Ricordami
        </label>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-white py-4 rounded-xl font-bold text-base shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all active:scale-98 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {isLoading ? (
          <>
            <span className="material-symbols-outlined animate-spin">progress_activity</span>
            Accesso in corso...
          </>
        ) : (
          <>
            <span className="material-symbols-outlined">login</span>
            Accedi
          </>
        )}
      </button>
    </form>
  );
}
