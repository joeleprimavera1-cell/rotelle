"use client";

import { useState } from "react";
import { REPORT_REASONS } from "@/lib/constants";

interface ReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (reason: string, notes: string) => void;
}

export default function ReportModal({ isOpen, onClose, onSubmit }: ReportModalProps) {
  const [reason, setReason] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reason) return;

    onSubmit(reason, notes);
    setSubmitted(true);

    setTimeout(() => {
      setSubmitted(false);
      setReason("");
      setNotes("");
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-card border border-border rounded-2xl w-full max-w-lg p-6 space-y-6 shadow-2xl">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-2xl font-black">Segnala Annuncio</h3>
            <p className="text-muted-foreground text-sm mt-1">
              Aiutaci a mantenere la community sicura e affidabile
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-muted rounded-full transition-colors"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {submitted ? (
          <div className="text-center py-8 space-y-4">
            <div className="size-20 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-full flex items-center justify-center mx-auto">
              <span className="material-symbols-outlined text-4xl filled-icon">check_circle</span>
            </div>
            <h4 className="text-xl font-black">Segnalazione Inviata!</h4>
            <p className="text-muted-foreground">
              Grazie per il tuo contributo. Il nostro team esaminerà la segnalazione.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="font-black text-sm uppercase tracking-wide">
                Motivo della segnalazione
              </label>
              <div className="space-y-2">
                {REPORT_REASONS.map((r) => (
                  <label
                    key={r}
                    className={`flex items-center gap-3 p-4 border-2 rounded-xl cursor-pointer transition-all ${
                      reason === r
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <input
                      type="radio"
                      name="reason"
                      value={r}
                      checked={reason === r}
                      onChange={(e) => setReason(e.target.value)}
                      className="accent-primary size-5"
                    />
                    <span className="font-medium">{r}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="font-black text-sm uppercase tracking-wide">
                Note aggiuntive (opzionale)
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value.slice(0, 500))}
                placeholder="Descrivi dettagliatamente il problema..."
                className="w-full min-h-[120px] px-4 py-3 bg-muted border border-border rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 resize-none"
                maxLength={500}
              />
              <p className="text-xs text-muted-foreground text-right">
                {notes.length}/500
              </p>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-4 px-6 bg-muted hover:bg-muted/80 font-black rounded-xl transition-all"
              >
                Annulla
              </button>
              <button
                type="submit"
                disabled={!reason}
                className={`flex-1 py-4 px-6 font-black rounded-xl transition-all ${
                  !reason
                    ? "bg-muted text-muted-foreground cursor-not-allowed"
                    : "bg-primary text-white hover:scale-105 shadow-xl shadow-primary/40"
                }`}
              >
                Invia Segnalazione
              </button>
            </div>
          </form>
        )}

        <p className="text-xs text-muted-foreground text-center">
          La tua identità rimarrà anonima. Le segnalazioni falsevoli verranno ignorate.
        </p>
      </div>
    </div>
  );
}
