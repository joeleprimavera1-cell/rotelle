"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";

function PasswordResetConfirmForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email") || "";

  const [formData, setFormData] = useState({
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.password) {
      newErrors.password = "La password è obbligatoria";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Conferma la password";
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Le password non coincidono";
    }

    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsLoading(true);
    setErrors({});

    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password: formData.password }),
      });

      if (res.ok) {
        setSuccess(true);

        setTimeout(async () => {
          const result = await signIn("credentials", {
            email,
            password: formData.password,
            redirect: false,
          });
          if (!result?.error) {
            router.push("/dashboard");
            router.refresh();
          }
        }, 2000);
      } else {
        const data = await res.json();
        setErrors({ form: data.error || "Reimpostazione password fallita" });
      }
    } catch {
      setErrors({ form: "Si è verificato un errore. Riprova." });
    } finally {
      setIsLoading(false);
    }
  };

  if (success) {
    return (
      <div className="text-center py-8">
        <div className="size-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="material-symbols-outlined text-green-600 text-3xl">
            check
          </span>
        </div>
        <h3 className="text-xl font-bold mb-2">Password reimpostata!</h3>
        <p className="text-muted-foreground">
          Verrai reindirizzato automaticamente alla dashboard...
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {errors.form && (
        <div className="bg-destructive/10 text-destructive p-4 rounded-lg text-sm">
          {errors.form}
        </div>
      )}

      <div>
        <label htmlFor="password" className="block text-sm font-medium mb-2">
          Nuova Password
        </label>
        <input
          type="password"
          id="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          className={`w-full px-4 py-3 rounded-lg border ${
            errors.password ? "border-destructive" : "border-input"
          } bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all`}
          placeholder="Minimo 8 caratteri, maiuscola e numero"
          disabled={isLoading}
          autoComplete="new-password"
        />
        {errors.password && (
          <p className="text-destructive text-sm mt-1">{errors.password}</p>
        )}
      </div>

      <div>
        <label htmlFor="confirmPassword" className="block text-sm font-medium mb-2">
          Conferma Nuova Password
        </label>
        <input
          type="password"
          id="confirmPassword"
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleChange}
          className={`w-full px-4 py-3 rounded-lg border ${
            errors.confirmPassword ? "border-destructive" : "border-input"
          } bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all`}
          placeholder="Ripeti la password"
          disabled={isLoading}
          autoComplete="new-password"
        />
        {errors.confirmPassword && (
          <p className="text-destructive text-sm mt-1">{errors.confirmPassword}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-primary hover:bg-primary/90 text-white py-3 rounded-lg font-bold transition-all disabled:opacity-50"
      >
        {isLoading ? "Reimpostazione in corso..." : "Reimposta Password"}
      </button>
    </form>
  );
}

export default function PasswordResetConfirm() {
  return (
    <Suspense fallback={<div className="text-center py-8">Caricamento...</div>}>
      <PasswordResetConfirmForm />
    </Suspense>
  );
}
