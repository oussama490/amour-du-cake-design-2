"use client";

import { useState, type FormEvent } from "react";
import Button from "./Button";
import {
  errorClasses,
  fieldClasses,
  labelClasses,
  textareaClasses,
} from "./formStyles";

type Field = "nom" | "courriel" | "sujet" | "message";

const fields: { id: Field; label: string; type: "text" | "email" }[] = [
  { id: "nom", label: "Nom", type: "text" },
  { id: "courriel", label: "Courriel", type: "email" },
  { id: "sujet", label: "Sujet", type: "text" },
];

export default function ContactForm() {
  const [values, setValues] = useState<Record<Field, string>>({
    nom: "",
    courriel: "",
    sujet: "",
    message: "",
  });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [attempted, setAttempted] = useState(false);

  const update = (field: Field, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: Partial<Record<Field, string>> = {};
    if (!values.nom.trim()) nextErrors.nom = "Indiquez votre nom.";
    if (!values.courriel.trim()) {
      nextErrors.courriel = "Indiquez votre courriel.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.courriel.trim())) {
      nextErrors.courriel = "Ce courriel semble incomplet.";
    }
    if (!values.message.trim()) nextErrors.message = "Écrivez votre message.";

    setErrors(nextErrors);
    setAttempted(true);

    if (Object.keys(nextErrors).length > 0) {
      const firstError = Object.keys(nextErrors)[0];
      document.getElementById(firstError)?.focus();
    }
  };

  const hasErrors = Object.values(errors).some(Boolean);

  return (
    <form onSubmit={handleSubmit} noValidate className="max-w-[560px]">
      <div className="flex flex-col gap-md">
        {fields.map((field) => (
          <div key={field.id}>
            <label htmlFor={field.id} className={labelClasses}>
              {field.label}
            </label>
            <input
              id={field.id}
              name={field.id}
              type={field.type}
              value={values[field.id]}
              onChange={(event) => update(field.id, event.target.value)}
              aria-invalid={Boolean(errors[field.id])}
              aria-describedby={errors[field.id] ? `${field.id}-error` : undefined}
              className={fieldClasses}
            />
            {errors[field.id] ? (
              <p id={`${field.id}-error`} className={errorClasses}>
                {errors[field.id]}
              </p>
            ) : null}
          </div>
        ))}

        <div>
          <label htmlFor="message" className={labelClasses}>
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            value={values.message}
            onChange={(event) => update("message", event.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
            className={textareaClasses}
          />
          {errors.message ? (
            <p id="message-error" className={errorClasses}>
              {errors.message}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-lg flex flex-wrap items-center gap-md">
        <Button type="submit" size="lg">
          Envoyer le message
        </Button>
      </div>

      <p
        aria-live="polite"
        className="mt-md rounded-field border border-dashed border-line-strong px-sm py-xs text-sm leading-relaxed text-ink-muted"
      >
        {attempted && !hasErrors
          ? "Rien n'a été envoyé : ce formulaire n'est pas encore relié à une boîte de réception. L'interface est prête, sa connexion sécurisée viendra lors de la phase suivante."
          : "Ce formulaire est une interface de présentation. Aucun message n'est transmis ni conservé pour le moment."}
      </p>
    </form>
  );
}
