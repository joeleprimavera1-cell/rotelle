"use client";

import { useState } from "react";
import Link from "next/link";
import { sendPasswordResetEmail } from "@/lib/auth";

export default function PasswordResetForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.trim()) {
      setError("Inserisci la tua email");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const result = await sendPasswordResetEmail(email);

      if (result.success) {
        setSuccess(true);
      } else {
        setError(result.error || "Invio email fallito");
      }
    } catch (error) {
      setError("Si è verificato un errore. Riprova.");
    } finally {
      setIsLoading(false);
    }
  };

  if (success) {
    return (
      <div className="text-center py-8">
        <div className="size-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="material-symbols-outlined text-green-600 text-3xl">check</span>
        </div>
        <h3 className="text-xl font-bold mb-2">Email inviata!</h3>
        <p className="text-muted-foreground mb-6">
          Abbiamo inviato le istruzioni per reimpostare la password a <strong>{email}</strong>.
        </p>
        <div className="bg-muted/50 p-4 rounded-lg text-sm text-muted-foreground">
          <p className="font-medium mb-2">Simulazione (dev mode):</p>
          <Link
            href={`/recupero-password/reset?email=${encodeURIComponent(email)}`}
            className="text-primary hover:underline"
          >
            Clicca qui per reimpostare la password
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="bg-destructive/10 text-destructive p-4 rounded-lg text-sm">
          {error}
        </div>
      )}

      <div>
        <label htmlFor="email" className="block text-sm font-medium mb-2">
          Email
        </label>
        <input
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
          placeholder="la.tua@email.com"
          disabled={isLoading}
        />
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-primary hover:bg-primary/90 text-white py-3 rounded-lg font-bold transition-all disabled:opacity-50"
      >
        {isLoading ? "Invio in corso..." : "Invia email di recupero"}
      </button>
    </form>
  );
}
