import { Suspense } from "react";
import Link from "next/link";
import LoginForm from "@/components/auth/LoginForm";
import SocialLoginButtons from "@/components/auth/SocialLoginButtons";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-background to-accent/20 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-card/90 backdrop-blur-lg border-2 border-border/50 rounded-3xl shadow-2xl overflow-hidden animate-fade-in">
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
            <h2 className="text-2xl font-bold mb-2">Accedi al tuo account</h2>
            <p className="text-muted-foreground text-sm">
              Bentornato su Rotella.com
            </p>
          </div>

          <Suspense fallback={<div className="h-64 flex items-center justify-center text-muted-foreground">Caricamento...</div>}>
            <LoginForm />
          </Suspense>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-card text-muted-foreground">oppure</span>
              </div>
            </div>

            <div className="mt-6">
              <SocialLoginButtons />
            </div>
          </div>

          <div className="mt-6 text-center">
            <p className="text-sm text-muted-foreground">
              Non hai un account?{" "}
              <Link
                href="/registrati"
                className="text-primary hover:underline font-medium"
              >
                Registrati
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
