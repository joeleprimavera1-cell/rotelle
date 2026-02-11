import Link from "next/link";
import RegistrationForm from "@/components/auth/RegistrationForm";
import SocialLoginButtons from "@/components/auth/SocialLoginButtons";

export default function RegisterPage() {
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
            <h2 className="text-2xl font-bold mb-2">Crea il tuo account</h2>
            <p className="text-muted-foreground text-sm">
              Unisciti alla community di pattinatori più grande d&apos;Italia
            </p>
          </div>

          <RegistrationForm />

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
              Hai già un account?{" "}
              <Link
                href="/login"
                className="text-primary hover:underline font-medium"
              >
                Accedi
              </Link>
            </p>
          </div>
        </div>

        <div className="bg-muted/50 px-8 py-4 text-center text-xs text-muted-foreground">
          Registrandoti accetti i nostri{" "}
          <Link href="/termini" className="text-primary hover:underline">
            Termini di Servizio
          </Link>{" "}
          e{" "}
          <Link href="/privacy" className="text-primary hover:underline">
            Privacy Policy
          </Link>
        </div>
      </div>
    </div>
  );
}
