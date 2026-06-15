"use client";

import { useState } from "react";
import Link from "next/link";
import { z } from "zod";
import { Loader2, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const SUBJECTS = ["Prise de contact", "Demande d'information", "Proposition d'émission", "Autre"] as const;

const schema = z.object({
  firstName: z.string().min(2, "Indiquez votre prénom."),
  name: z.string().min(2, "Indiquez votre nom."),
  email: z.string().email("Adresse e-mail invalide."),
  phone: z.string().optional(),
  subject: z.enum(SUBJECTS),
  message: z.string().min(10, "Votre message est un peu court (10 caractères min.)."),
  consent: z.boolean().refine((v) => v === true, {
    message: "Vous devez accepter la politique de confidentialité.",
  }),
});

type FieldErrors = Partial<Record<keyof z.infer<typeof schema>, string>>;
type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [serverError, setServerError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setServerError("");
    const form = e.currentTarget;
    const fd = new FormData(form);

    const data = {
      firstName: String(fd.get("firstName") ?? ""),
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      subject: String(fd.get("subject") ?? ""),
      message: String(fd.get("message") ?? ""),
      consent: fd.get("consent") === "on",
    };

    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      const fe: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const k = issue.path[0] as keyof FieldErrors;
        if (!fe[k]) fe[k] = issue.message;
      }
      setErrors(fe);
      return;
    }
    setErrors({});
    setStatus("submitting");

    try {
      const res = await fetch("/contact.php", { method: "POST", body: fd });
      const json = await res.json().catch(() => ({ ok: false }));
      if (res.ok && json.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
        setServerError(json.error === "config" ? "Le service d'envoi n'est pas encore configuré." : "L'envoi a échoué. Réessayez ou appelez-nous.");
      }
    } catch {
      setStatus("error");
      setServerError("Connexion impossible. Vérifiez votre réseau et réessayez.");
    }
  }

  if (status === "success") {
    return (
      <div className="card flex flex-col items-center gap-4 p-10 text-center">
        <CheckCircle2 className="size-12 text-mint" aria-hidden="true" />
        <h2 className="font-display text-h4 font-bold">Message envoyé, merci !</h2>
        <p className="max-w-md text-fg-soft">
          Nous avons bien reçu votre message et reviendrons vers vous au plus vite.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="console mt-2 text-sm font-semibold text-mint underline-offset-4 hover:underline"
        >
          Envoyer un autre message
        </button>
      </div>
    );
  }

  const fieldErr = (k: keyof FieldErrors) =>
    errors[k] ? (
      <p id={`${k}-error`} className="mt-1.5 flex items-center gap-1.5 text-sm text-onair">
        <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
        {errors[k]}
      </p>
    ) : null;

  return (
    <form onSubmit={onSubmit} noValidate className="card p-6 sm:p-8">
      {/* Honeypot anti-bot (caché ; faux succès côté serveur si rempli) */}
      <input type="hidden" name="amitie_hp" defaultValue="" />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="firstName" className="mb-1.5 block text-sm font-medium text-fg-soft">
            Prénom <span className="text-onair">*</span>
          </label>
          <input id="firstName" name="firstName" type="text" autoComplete="given-name" required
            aria-invalid={!!errors.firstName} aria-describedby={errors.firstName ? "firstName-error" : undefined}
            className="field" />
          {fieldErr("firstName")}
        </div>
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-fg-soft">
            Nom <span className="text-onair">*</span>
          </label>
          <input id="name" name="name" type="text" autoComplete="family-name" required
            aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined}
            className="field" />
          {fieldErr("name")}
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-fg-soft">
            E-mail <span className="text-onair">*</span>
          </label>
          <input id="email" name="email" type="email" autoComplete="email" required
            aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined}
            className="field" />
          {fieldErr("email")}
        </div>
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-fg-soft">
            Téléphone <span className="text-faint">(facultatif)</span>
          </label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" className="field" />
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="subject" className="mb-1.5 block text-sm font-medium text-fg-soft">
          Objet
        </label>
        <select id="subject" name="subject" defaultValue={SUBJECTS[0]} className="field">
          {SUBJECTS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-5">
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-fg-soft">
          Message <span className="text-onair">*</span>
        </label>
        <textarea id="message" name="message" rows={6} required
          aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error" : undefined}
          className="field resize-y" />
        {fieldErr("message")}
      </div>

      <div className="mt-5 flex items-start gap-3">
        <input id="consent" name="consent" type="checkbox" required
          className="mt-1 size-4 shrink-0 accent-[var(--color-mint)]"
          aria-invalid={!!errors.consent} aria-describedby={errors.consent ? "consent-error" : undefined} />
        <label htmlFor="consent" className="text-sm text-mute">
          J&apos;accepte que mes informations soient utilisées pour être recontacté(e). Voir notre{" "}
          <Link href="/-Politique-de-confidentialite-" className="text-mint underline underline-offset-2">
            politique de confidentialité
          </Link>
          . <span className="text-onair">*</span>
        </label>
      </div>
      {errors.consent ? (
        <p id="consent-error" className="mt-1.5 flex items-center gap-1.5 text-sm text-onair">
          <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
          {errors.consent}
        </p>
      ) : null}

      {status === "error" && serverError ? (
        <p role="alert" className="mt-5 flex items-center gap-2 rounded-md border border-onair/40 bg-onair/10 px-4 py-3 text-sm text-onair">
          <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
          {serverError}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "submitting"}
        className={cn(
          "mt-7 inline-flex w-full items-center justify-center gap-2 rounded-md bg-mint px-7 py-3.5 font-semibold text-night transition-colors hover:bg-mint/90 disabled:opacity-60 sm:w-auto",
        )}
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="size-5 animate-spin" aria-hidden="true" />
            Envoi en cours…
          </>
        ) : (
          <>
            <Send className="size-5" aria-hidden="true" />
            Envoyer le message
          </>
        )}
      </button>
    </form>
  );
}
