/** Styles de formulaire partagés entre la page contact et le tunnel de commande. */

export const labelClasses =
  "block text-xs font-medium uppercase tracking-[0.14em] text-ink-strong";

export const hintClasses = "mt-xs text-sm leading-relaxed text-ink-muted";

export const fieldClasses =
  "mt-xs w-full min-h-12 rounded-field border border-line-strong bg-surface-base px-sm py-xs text-base text-ink-strong transition-[border-color,background-color] duration-(--duration-quick) ease-exit hover:border-ink-muted focus:border-ink-brand aria-[invalid=true]:border-accent-cherry";

export const textareaClasses = `${fieldClasses} min-h-36 resize-y leading-relaxed`;

export const errorClasses =
  "mt-xs flex items-center gap-xs text-sm font-medium text-accent-cherry";

export const requiredMarkClasses =
  "ml-2xs text-ink-brand normal-case tracking-normal";

/**
 * Option visuelle sélectionnable au clavier, construite sur un input natif.
 * Les variantes portent leur propre direction et leur propre espacement :
 * les surcharger depuis l'appelant dépendrait de l'ordre de la feuille de style.
 */
const optionCardBase =
  "relative cursor-pointer rounded-frame border border-line-strong bg-surface-base transition-[border-color,background-color,transform] duration-(--duration-settled) ease-exit hover:border-ink-brand has-[:checked]:border-ink-brand has-[:checked]:bg-surface-brand has-[:checked]:option-selected-ring has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink-brand";

export const optionCardStacked = `${optionCardBase} flex h-full flex-col gap-xs p-md`;

export const optionCardInline = `${optionCardBase} flex items-center gap-md p-xs`;
