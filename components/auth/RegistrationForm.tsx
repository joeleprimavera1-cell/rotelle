"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";

export default function RegistrationForm() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Il nome è obbligatorio";
    }

    if (!formData.email.trim()) {
      newErrors.email = "L'email è obbligatoria";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Email non valida";
    }

    if (!formData.password) {
      newErrors.password = "La password è obbligatoria";
    } else if (formData.password.length < 8) {
      newErrors.password = "Minimo 8 caratteri";
    } else if (!/[A-Z]/.test(formData.password)) {
      newErrors.password = "Deve contenere almeno una maiuscola";
    } else if (!/[a-z]/.test(formData.password)) {
      newErrors.password = "Deve contenere almeno una minuscola";
    } else if (!/\d/.test(formData.password)) {
      newErrors.password = "Deve contenere almeno un numero";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Conferma la password";
    } else if (formData.password !== formData.confirmPassword) {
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
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          confirmPassword: formData.confirmPassword,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrors({ form: data.error || "Registrazione fallita" });
        return;
      }

      // Auto login after registration
      const signInResult = await signIn("credentials", {
        email: formData.email,
        password: formData.password,
        redirect: false,
      });

      if (signInResult?.error) {
        setErrors({ form: "Registrazione riuscita! Ora puoi accedere." });
        setTimeout(() => router.push("/login"), 2000);
      } else {
        router.push("/dashboard");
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
        <label htmlFor="name" className="block text-sm font-semibold text-foreground mb-2">
          Nome
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className={`w-full px-4 py-3.5 rounded-xl border-2 ${
            errors.name
              ? "border-destructive bg-destructive/5"
              : "border-border bg-card"
          } focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all placeholder:text-muted-foreground`}
          placeholder="Mario Rossi"
          disabled={isLoading}
        />
        {errors.name && (
          <p className="text-destructive text-sm mt-1.5 flex items-center gap-1">
            <span className="material-symbols-outlined text-sm">error</span>
            {errors.name}
          </p>
        )}
      </div>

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
          placeholder="mario.rossi@email.com"
          disabled={isLoading}
        />
        {errors.email && (
          <p className="text-destructive text-sm mt-1.5 flex items-center gap-1">
            <span className="material-symbols-outlined text-sm">error</span>
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="password" className="block text-sm font-semibold text-foreground mb-2">
          Password
        </label>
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
        />
        <p className="text-xs text-muted-foreground mt-1.5">
          Minimo 8 caratteri, con maiuscola, minuscola e numero
        </p>
        {errors.password && (
          <p className="text-destructive text-sm mt-1.5 flex items-center gap-1">
            <span className="material-symbols-outlined text-sm">error</span>
            {errors.password}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="confirmPassword" className="block text-sm font-semibold text-foreground mb-2">
          Conferma Password
        </label>
        <input
          type="password"
          id="confirmPassword"
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleChange}
          className={`w-full px-4 py-3.5 rounded-xl border-2 ${
            errors.confirmPassword
              ? "border-destructive bg-destructive/5"
              : "border-border bg-card"
          } focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all placeholder:text-muted-foreground`}
          placeholder="••••••••"
          disabled={isLoading}
        />
        {errors.confirmPassword && (
          <p className="text-destructive text-sm mt-1.5 flex items-center gap-1">
            <span className="material-symbols-outlined text-sm">error</span>
            {errors.confirmPassword}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-white py-4 rounded-xl font-bold text-base shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all active:scale-98 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {isLoading ? (
          <>
            <span className="material-symbols-outlined animate-spin">progress_activity</span>
            Registrazione in corso...
          </>
        ) : (
          <>
            <span className="material-symbols-outlined">person_add</span>
            Crea account
          </>
        )}
      </button>
    </form>
  );
}
