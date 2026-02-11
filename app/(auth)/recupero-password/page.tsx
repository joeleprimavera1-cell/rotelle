import Link from "next/link";
import PasswordResetForm from "@/components/auth/PasswordResetForm";

export default function PasswordResetPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/5 to-background flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-card border border-border rounded-2xl shadow-xl overflow-hidden">
        <div className="p-8">
          <div className="text-center mb-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-primary mb-4"
            >
              <span className="material-symbols-outlined text-3xl font-bold">
                skateboarding
              </span>
              <h1 className="text-2xl font-bold tracking-tight text-foreground">
                Rotella<span className="text-primary">.com</span>
              </h1>
            </Link>
            <h2 className="text-2xl font-bold mb-2">Recupera la tua password</h2>
            <p className="text-muted-foreground text-sm">
              Inserisci la tua email e ti invieremo le istruzioni per reimpostare
              la password
            </p>
          </div>

          <PasswordResetForm />

          <div className="mt-6 text-center">
            <Link
              href="/login"
              className="text-primary hover:underline font-medium text-sm"
            >
              ← Torna al login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
