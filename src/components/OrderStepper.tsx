"use client";

import Image from "next/image";
import { useSearchParams } from "next/navigation";
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ChangeEvent,
  type ReactNode,
} from "react";
import {
  getPrimaryImage,
  getProductBySlug,
  getProductCategory,
  products,
} from "@/data/products";
import { ORDER_DRAFT_KEY } from "@/data/payment";
import { requestDisclaimer } from "@/data/site";
import Button from "./Button";
import ContentToConfirm from "./ContentToConfirm";
import DatePicker from "./DatePicker";
import EditorialLabel from "./EditorialLabel";
import PaymentProcessNote from "./PaymentProcessNote";
import {
  errorClasses,
  fieldClasses,
  hintClasses,
  labelClasses,
  optionCardInline,
  optionCardStacked,
  requiredMarkClasses,
  textareaClasses,
} from "./formStyles";

type OrderState = {
  requestType: "" | "creation" | "sur-mesure";
  creationSlug: string;
  occasion: string;
  occasionAutre: string;
  guests: string;
  size: string;
  flavour: string;
  colours: string;
  message: string;
  details: string;
  inspirationName: string;
  inspirationUrl: string;
  date: string;
  reception: "" | "retrait" | "livraison";
  area: string;
  timeSlot: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  contactMethod: "" | "courriel" | "telephone" | "peu-importe";
  consent: boolean;
};

type Errors = Partial<Record<keyof OrderState, string>>;

const STEPS = [
  { id: "occasion", title: "Occasion et date" },
  { id: "creation", title: "Création, taille et saveur" },
  { id: "personnalisation", title: "Personnalisation" },
  { id: "reception", title: "Ramassage ou livraison" },
  { id: "coordonnees", title: "Vos coordonnées" },
  { id: "verification", title: "Résumé et envoi" },
] as const;

const OCCASIONS = [
  "Anniversaire",
  "Anniversaire d'enfant",
  "Baby shower",
  "Mariage ou fiançailles",
  "Fête de famille",
  "Événement professionnel",
  "Autre",
] as const;

const CONTACT_METHODS = [
  { value: "courriel", label: "Courriel" },
  { value: "telephone", label: "Téléphone" },
  { value: "peu-importe", label: "Peu importe" },
] as const;

const initialState: OrderState = {
  requestType: "",
  creationSlug: "",
  occasion: "",
  occasionAutre: "",
  guests: "",
  size: "",
  flavour: "",
  colours: "",
  message: "",
  details: "",
  inspirationName: "",
  inspirationUrl: "",
  date: "",
  reception: "",
  area: "",
  timeSlot: "",
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  contactMethod: "",
  consent: false,
};

function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

function validate(stepIndex: number, state: OrderState): Errors {
  const errors: Errors = {};

  if (stepIndex === 0) {
    if (!state.occasion) errors.occasion = "Indiquez l'occasion.";
    if (state.occasion === "Autre" && !state.occasionAutre.trim()) {
      errors.occasionAutre = "Précisez l'occasion.";
    }
    if (!state.date) {
      errors.date = "Indiquez la date souhaitée.";
    } else if (state.date < todayISO()) {
      errors.date = "Cette date est déjà passée.";
    }
    if (!state.guests.trim()) {
      errors.guests = "Indiquez un nombre approximatif de personnes.";
    } else if (Number(state.guests) < 1) {
      errors.guests = "Ce nombre doit être supérieur à zéro.";
    }
  }

  if (stepIndex === 1) {
    if (!state.requestType) {
      errors.requestType = "Choisissez un type de demande.";
    } else if (state.requestType === "creation" && !state.creationSlug) {
      errors.creationSlug =
        "Choisissez la création qui sert de point de départ.";
    }
  }

  /* Étape 2 (personnalisation) : champs optionnels */

  if (stepIndex === 3) {
    if (!state.reception) errors.reception = "Choisissez retrait ou livraison.";
    if (state.reception === "livraison" && !state.area.trim()) {
      errors.area = "Indiquez un secteur ou une adresse approximative.";
    }
  }

  if (stepIndex === 4) {
    if (!state.firstName.trim()) errors.firstName = "Indiquez votre prénom.";
    if (!state.lastName.trim()) errors.lastName = "Indiquez votre nom.";
    if (!state.email.trim()) {
      errors.email = "Indiquez votre courriel.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email.trim())) {
      errors.email = "Ce courriel semble incomplet.";
    }
    if (!state.contactMethod) {
      errors.contactMethod = "Choisissez une méthode de contact.";
    }
    if (state.contactMethod === "telephone" && !state.phone.trim()) {
      errors.phone = "Indiquez un téléphone pour être joint ainsi.";
    }
  }

  if (stepIndex === 5 && !state.consent) {
    errors.consent = "Vous devez accepter cette autorisation avant de continuer.";
  }

  return errors;
}

function Field({
  id,
  label,
  error,
  hint,
  required,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: ReactNode;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className={labelClasses}>
        {label}
        {required ? (
          <>
            <span className={requiredMarkClasses} aria-hidden="true">
              *
            </span>
            <span className="sr-only"> (obligatoire)</span>
          </>
        ) : null}
      </label>
      {children}
      {hint ? <div className={hintClasses}>{hint}</div> : null}
      {error ? (
        <p id={`${id}-error`} className={errorClasses} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function OptionCard({
  name,
  value,
  checked,
  onChange,
  title,
  description,
}: {
  name: string;
  value: string;
  checked: boolean;
  onChange: (value: string) => void;
  title: string;
  description?: string;
}) {
  return (
    <label className={optionCardStacked}>
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={() => onChange(value)}
        className="peer sr-only"
      />
      <span
        aria-hidden="true"
        className="absolute right-md top-md block size-4 rounded-full border border-line-strong transition-colors duration-(--duration-quick) ease-exit peer-checked:border-[5px] peer-checked:border-ink-brand"
      />
      <span className="pr-lg font-display text-lg font-light text-ink-strong">
        {title}
      </span>
      {description ? (
        <span className="text-sm leading-relaxed text-ink-muted">
          {description}
        </span>
      ) : null}
    </label>
  );
}

type OrderStepperProps = {
  initialCreationSlug?: string;
};

type PersistedDraft = {
  state: Omit<OrderState, "inspirationUrl">;
  stepIndex: number;
  furthestStep: number;
  savedAt: string;
};

let draftCacheRaw: string | null | undefined;
let draftCacheParsed: PersistedDraft | null = null;

function readDraftRaw(): string | null {
  try {
    return window.localStorage.getItem(ORDER_DRAFT_KEY);
  } catch {
    return null;
  }
}

function getDraftSnapshot(): PersistedDraft | null {
  const raw = readDraftRaw();
  if (raw === draftCacheRaw) return draftCacheParsed;
  draftCacheRaw = raw;
  if (!raw) {
    draftCacheParsed = null;
    return null;
  }
  try {
    draftCacheParsed = JSON.parse(raw) as PersistedDraft;
  } catch {
    draftCacheParsed = null;
  }
  return draftCacheParsed;
}

function getServerDraftSnapshot(): PersistedDraft | null {
  return null;
}

function subscribeDraft(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  return () => window.removeEventListener("storage", onStoreChange);
}

function notifyDraftListeners() {
  draftCacheRaw = undefined;
  window.dispatchEvent(new Event("storage"));
}

function writeDraft(
  state: OrderState,
  stepIndex: number,
  furthestStep: number,
) {
  try {
    const { inspirationUrl: _unused, ...persistable } = state;
    void _unused;
    const payload: PersistedDraft = {
      state: persistable,
      stepIndex,
      furthestStep,
      savedAt: new Date().toISOString(),
    };
    window.localStorage.setItem(ORDER_DRAFT_KEY, JSON.stringify(payload));
    draftCacheRaw = undefined;
  } catch {
    // Quota ou mode privé : le formulaire continue sans brouillon.
  }
}

function clearDraft() {
  try {
    window.localStorage.removeItem(ORDER_DRAFT_KEY);
    draftCacheRaw = undefined;
    notifyDraftListeners();
  } catch {
    /* ignore */
  }
}

function buildInitialState(creationSlug?: string): OrderState {
  const product = creationSlug ? getProductBySlug(creationSlug) : undefined;
  return product
    ? {
        ...initialState,
        requestType: "creation",
        creationSlug: product.slug,
      }
    : initialState;
}

function formatDateFr(value: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  const [y, m, d] = value.split("-").map(Number);
  return new Intl.DateTimeFormat("fr-CA", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(y, m - 1, d));
}

export default function OrderStepper({
  initialCreationSlug: initialCreationSlugProp,
}: OrderStepperProps) {
  const searchParams = useSearchParams();
  const initialCreationSlug =
    initialCreationSlugProp ?? searchParams.get("creation") ?? undefined;
  const storedDraft = useSyncExternalStore(
    subscribeDraft,
    getDraftSnapshot,
    getServerDraftSnapshot,
  );
  const isClient = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  const [state, setState] = useState<OrderState>(() =>
    buildInitialState(initialCreationSlug),
  );
  const [stepIndex, setStepIndex] = useState(0);
  const [errors, setErrors] = useState<Errors>({});
  const [furthestStep, setFurthestStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [draftApplied, setDraftApplied] = useState(false);
  const [readyToPersist, setReadyToPersist] = useState(false);

  const headingRef = useRef<HTMLHeadingElement>(null);
  const shouldFocusHeading = useRef(false);

  if (isClient && storedDraft && !draftApplied && !submitted) {
    const fromUrl = initialCreationSlug
      ? getProductBySlug(initialCreationSlug)
      : undefined;
    setDraftApplied(true);
    setReadyToPersist(true);
    setState({
      ...initialState,
      ...storedDraft.state,
      inspirationUrl: "",
      ...(fromUrl
        ? {
            requestType: "creation" as const,
            creationSlug: fromUrl.slug,
          }
        : {}),
    });
    setStepIndex(
      Math.min(Math.max(storedDraft.stepIndex, 0), STEPS.length - 1),
    );
    setFurthestStep(
      Math.min(Math.max(storedDraft.furthestStep, 0), STEPS.length - 1),
    );
  } else if (isClient && !storedDraft && !readyToPersist) {
    setReadyToPersist(true);
  }

  const draftRestored = draftApplied;

  useEffect(() => {
    if (!readyToPersist || submitted) return;
    writeDraft(state, stepIndex, furthestStep);
  }, [state, stepIndex, furthestStep, readyToPersist, submitted]);

  useEffect(() => {
    if (!shouldFocusHeading.current) return;
    shouldFocusHeading.current = false;
    headingRef.current?.focus();
  }, [stepIndex, submitted]);

  useEffect(() => {
    return () => {
      if (state.inspirationUrl) URL.revokeObjectURL(state.inspirationUrl);
    };
  }, [state.inspirationUrl]);

  const set = <K extends keyof OrderState>(key: K, value: OrderState[K]) => {
    setState((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const goTo = (index: number) => {
    shouldFocusHeading.current = true;
    setStepIndex(index);
    setFurthestStep((current) => Math.max(current, index));
  };

  const goNext = () => {
    const nextErrors = validate(stepIndex, state);
    setErrors(nextErrors);

    const firstError = Object.keys(nextErrors)[0];
    if (firstError) {
      const target =
        document.getElementById(firstError) ??
        document.querySelector<HTMLElement>(`[name="${firstError}"]`);
      target?.focus();
      return;
    }

    goTo(Math.min(stepIndex + 1, STEPS.length - 1));
  };

  const goBack = () => goTo(Math.max(stepIndex - 1, 0));

  const handleFile = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (state.inspirationUrl) URL.revokeObjectURL(state.inspirationUrl);

    if (!file) {
      setState((current) => ({
        ...current,
        inspirationName: "",
        inspirationUrl: "",
      }));
      return;
    }

    setState((current) => ({
      ...current,
      inspirationName: file.name,
      inspirationUrl: URL.createObjectURL(file),
    }));
  };

  const handleSubmit = () => {
    if (submitting) return;

    const nextErrors = validate(5, state);
    setErrors(nextErrors);

    if (nextErrors.consent) {
      const consentInput = document.getElementById("consent");
      consentInput?.scrollIntoView({ behavior: "smooth", block: "center" });
      consentInput?.focus();
      return;
    }

    setSubmitting(true);
    window.setTimeout(() => {
      clearDraft();
      shouldFocusHeading.current = true;
      setSubmitted(true);
      setSubmitting(false);
    }, 450);
  };

  const clearLocalDraft = () => {
    clearDraft();
    if (state.inspirationUrl) URL.revokeObjectURL(state.inspirationUrl);
    setState(buildInitialState(initialCreationSlug));
    setStepIndex(0);
    setFurthestStep(0);
    setErrors({});
    setDraftApplied(false);
    shouldFocusHeading.current = true;
  };

  const selectedProduct = state.creationSlug
    ? getProductBySlug(state.creationSlug)
    : undefined;
  const selectedCategory = selectedProduct
    ? getProductCategory(selectedProduct)
    : undefined;
  const selectedImage = selectedProduct
    ? getPrimaryImage(selectedProduct)
    : undefined;

  const occasionLabel =
    state.occasion === "Autre" ? state.occasionAutre : state.occasion;

  if (submitted) {
    return (
      <div className="mx-auto max-w-[720px]">
        <EditorialLabel>Demande préparée</EditorialLabel>
        <h2
          ref={headingRef}
          tabIndex={-1}
          className="mt-md font-display text-[clamp(1.8rem,1.2rem+2.4vw,2.8rem)] font-light leading-tight text-ink-strong"
        >
          Votre demande n&apos;a pas encore été transmise.
        </h2>
        <div className="mt-md h-px bg-line-strong" />
        <p className="mt-md text-base leading-relaxed text-ink-muted">
          Le formulaire est complet et l&apos;interface est prête, mais sa
          connexion sécurisée au système de commandes n&apos;existe pas encore.
          Elle sera mise en place lors de la phase suivante du projet. Rien
          n&apos;a donc été envoyé, enregistré ni transmis.
        </p>
        <p className="mt-md text-base leading-relaxed text-ink-muted">
          En attendant, vous pouvez joindre Amour du Cake directement.
        </p>
        <div className="mt-lg flex flex-wrap gap-md">
          <Button href="/contact" size="lg">
            Voir la page contact
          </Button>
          <Button href="/creations" variant="outline" size="lg">
            Retour aux créations
          </Button>
        </div>
      </div>
    );
  }

  const step = STEPS[stepIndex];
  const isLastStep = stepIndex === STEPS.length - 1;

  return (
    <div>
      <nav aria-label="Progression de la demande">
        <p className="text-xs uppercase tracking-[0.16em] text-ink-brand">
          Étape {stepIndex + 1} sur {STEPS.length}
        </p>

        <ol className="mt-md hidden gap-2xs lg:grid lg:grid-cols-6">
          {STEPS.map((item, index) => {
            const isCurrent = index === stepIndex;
            const isReachable = index <= furthestStep;

            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => (isReachable ? goTo(index) : undefined)}
                  disabled={!isReachable}
                  aria-current={isCurrent ? "step" : undefined}
                  className="w-full text-left disabled:cursor-default"
                >
                  <span
                    className={`block h-px w-full transition-colors duration-(--duration-settled) ease-exit ${
                      index <= stepIndex ? "bg-ink-brand" : "bg-line-strong"
                    }`}
                  />
                  <span
                    className={`mt-xs block text-xs uppercase tracking-[0.12em] transition-colors duration-(--duration-quick) ease-exit ${
                      isCurrent
                        ? "text-ink-brand"
                        : isReachable
                          ? "text-ink-muted hover:text-ink-brand"
                          : "text-ink-muted/50"
                    }`}
                  >
                    {item.title}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        <div className="mt-md h-px w-full bg-line-strong lg:hidden">
          <div
            className="h-px bg-ink-brand transition-[width] duration-(--duration-settled) ease-exit"
            style={{ width: `${((stepIndex + 1) / STEPS.length) * 100}%` }}
          />
        </div>
      </nav>

      {draftRestored ? (
        <div className="mt-md flex flex-wrap items-center justify-between gap-sm rounded-frame border border-line-strong bg-surface-brand px-md py-sm text-sm leading-relaxed text-ink-muted">
          <p>
            Votre brouillon a été restauré sur cet appareil. Rien n&apos;a été
            envoyé.
          </p>
          <button
            type="button"
            onClick={clearLocalDraft}
            className="text-xs uppercase tracking-[0.14em] text-ink-brand underline-offset-4 hover:underline"
          >
            Recommencer
          </button>
        </div>
      ) : (
        <p className="mt-md text-sm leading-relaxed text-ink-muted">
          Les champs marqués d&apos;un{" "}
          <span className="text-ink-brand" aria-hidden="true">
            *
          </span>{" "}
          <span className="sr-only">astérisque</span> sont obligatoires. Un
          brouillon est conservé localement sur cet appareil.
        </p>
      )}

      <div key={step.id} className="entry mt-lg">
        <h2
          ref={headingRef}
          tabIndex={-1}
          className="font-display text-[clamp(1.7rem,1.2rem+2vw,2.6rem)] font-light leading-tight text-ink-strong"
        >
          {step.title}
        </h2>

        <div className="mt-lg max-w-[720px]">
          {stepIndex === 0 ? (
            <div className="flex flex-col gap-lg">
              <fieldset>
                <legend className={labelClasses}>
                  Type d&apos;occasion
                  <span className={requiredMarkClasses} aria-hidden="true">
                    *
                  </span>
                  <span className="sr-only"> (obligatoire)</span>
                </legend>
                <div className="mt-md grid gap-sm sm:grid-cols-2">
                  {OCCASIONS.map((occasion) => (
                    <label key={occasion} className={optionCardStacked}>
                      <input
                        type="radio"
                        name="occasion"
                        value={occasion}
                        checked={state.occasion === occasion}
                        onChange={() => set("occasion", occasion)}
                        className="peer sr-only"
                      />
                      <span className="font-display text-lg font-light text-ink-strong">
                        {occasion}
                      </span>
                    </label>
                  ))}
                </div>
                {errors.occasion ? (
                  <p className={errorClasses} role="alert">
                    {errors.occasion}
                  </p>
                ) : null}
              </fieldset>

              {state.occasion === "Autre" ? (
                <Field
                  id="occasionAutre"
                  label="Précisez l'occasion"
                  error={errors.occasionAutre}
                  required
                >
                  <input
                    id="occasionAutre"
                    name="occasionAutre"
                    type="text"
                    value={state.occasionAutre}
                    onChange={(event) =>
                      set("occasionAutre", event.target.value)
                    }
                    aria-invalid={Boolean(errors.occasionAutre)}
                    className={fieldClasses}
                  />
                </Field>
              ) : null}

              <Field
                id="date"
                label="Date souhaitée"
                error={errors.date}
                required
                hint="La disponibilité de cette date sera vérifiée avant toute confirmation."
              >
                <DatePicker
                  id="date"
                  name="date"
                  value={state.date}
                  min={todayISO()}
                  onChange={(value) => set("date", value)}
                  aria-invalid={Boolean(errors.date)}
                  aria-describedby={errors.date ? "date-error" : undefined}
                />
              </Field>

              <Field
                id="guests"
                label="Nombre approximatif de personnes"
                error={errors.guests}
                required
                hint="Une estimation suffit. Le format exact se décide ensemble."
              >
                <input
                  id="guests"
                  name="guests"
                  type="number"
                  inputMode="numeric"
                  min={1}
                  value={state.guests}
                  onChange={(event) => set("guests", event.target.value)}
                  aria-invalid={Boolean(errors.guests)}
                  aria-describedby={errors.guests ? "guests-error" : undefined}
                  className={fieldClasses}
                />
              </Field>
            </div>
          ) : null}

          {stepIndex === 1 ? (
            <div className="flex flex-col gap-lg">
              <fieldset>
                <legend className={labelClasses}>
                  Modèle choisi
                  <span className={requiredMarkClasses} aria-hidden="true">
                    *
                  </span>
                  <span className="sr-only"> (obligatoire)</span>
                </legend>
                <div className="mt-md grid gap-md sm:grid-cols-2">
                  <OptionCard
                    name="requestType"
                    value="creation"
                    checked={state.requestType === "creation"}
                    onChange={(value) =>
                      set("requestType", value as OrderState["requestType"])
                    }
                    title="Partir d'une création"
                    description="Une pièce de la galerie sert de point de départ."
                  />
                  <OptionCard
                    name="requestType"
                    value="sur-mesure"
                    checked={state.requestType === "sur-mesure"}
                    onChange={(value) => {
                      set("requestType", value as OrderState["requestType"]);
                      set("creationSlug", "");
                    }}
                    title="Entièrement sur mesure"
                    description="Vous décrivez votre idée, et tout se construit à partir de là."
                  />
                </div>
                {errors.requestType ? (
                  <p className={errorClasses} role="alert">
                    {errors.requestType}
                  </p>
                ) : null}

                {state.requestType === "creation" ? (
                  <div className="mt-lg">
                    <p className={labelClasses}>Création de départ</p>
                    <div className="mt-md grid gap-sm sm:grid-cols-2">
                      {products.map((product) => {
                        const image = getPrimaryImage(product);
                        return (
                          <label key={product.slug} className={optionCardInline}>
                            <input
                              type="radio"
                              name="creationSlug"
                              value={product.slug}
                              checked={state.creationSlug === product.slug}
                              onChange={() => set("creationSlug", product.slug)}
                              className="peer sr-only"
                            />
                            <span className="block size-16 shrink-0 overflow-hidden rounded-field bg-surface-frame">
                              <Image
                                src={image.src}
                                alt=""
                                width={image.width}
                                height={image.height}
                                sizes="64px"
                                className="h-full w-full object-cover"
                              />
                            </span>
                            <span className="min-w-0">
                              <span className="block text-sm font-medium text-ink-strong">
                                {product.name}
                              </span>
                              <span className="block text-xs text-ink-muted">
                                {getProductCategory(product)?.name}
                              </span>
                            </span>
                          </label>
                        );
                      })}
                    </div>
                    {errors.creationSlug ? (
                      <p className={errorClasses} role="alert">
                        {errors.creationSlug}
                      </p>
                    ) : null}
                  </div>
                ) : null}
              </fieldset>

              <Field
                id="size"
                label="Taille souhaitée"
                hint="Indiquez un format approximatif ou un nombre de parts. Les options exactes seront confirmées ensemble."
              >
                <input
                  id="size"
                  name="size"
                  type="text"
                  value={state.size}
                  onChange={(event) => set("size", event.target.value)}
                  className={fieldClasses}
                />
                <ContentToConfirm
                  subject="Formats et nombre de parts"
                  className="mt-sm"
                />
              </Field>

              <Field id="flavour" label="Saveur souhaitée">
                <input
                  id="flavour"
                  name="flavour"
                  type="text"
                  value={state.flavour}
                  onChange={(event) => set("flavour", event.target.value)}
                  className={fieldClasses}
                />
                <ContentToConfirm
                  subject="Saveurs et garnitures proposées"
                  className="mt-sm"
                />
              </Field>
            </div>
          ) : null}

          {stepIndex === 2 ? (
            <div className="flex flex-col gap-lg">
              <Field
                id="colours"
                label="Couleur"
                hint="Décrivez une palette, une ambiance ou une couleur à éviter."
              >
                <input
                  id="colours"
                  name="colours"
                  type="text"
                  value={state.colours}
                  onChange={(event) => set("colours", event.target.value)}
                  className={fieldClasses}
                />
              </Field>

              <Field
                id="message"
                label="Message sur le gâteau"
                hint="Le texte exact qui devrait apparaître, s'il y en a un."
              >
                <input
                  id="message"
                  name="message"
                  type="text"
                  value={state.message}
                  onChange={(event) => set("message", event.target.value)}
                  className={fieldClasses}
                />
              </Field>

              <Field
                id="details"
                label="Inspiration ou détails particuliers"
              >
                <textarea
                  id="details"
                  name="details"
                  rows={4}
                  value={state.details}
                  onChange={(event) => set("details", event.target.value)}
                  className={textareaClasses}
                />
              </Field>

              <Field
                id="inspiration"
                label="Image de référence"
                hint="Formats prévus : JPG, PNG ou WEBP. L'image reste dans votre navigateur : rien n'est téléversé à cette étape."
              >
                <input
                  id="inspiration"
                  name="inspiration"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleFile}
                  className="mt-xs block w-full cursor-pointer rounded-field border border-dashed border-line-strong bg-surface-base p-md text-sm text-ink-muted transition-colors duration-(--duration-quick) ease-exit hover:border-ink-brand file:mr-md file:cursor-pointer file:rounded-field file:border-0 file:bg-ink-brand file:px-md file:py-2 file:text-sm file:text-ink-inverse"
                />
              </Field>

              {state.inspirationUrl ? (
                <div>
                  <p className={labelClasses}>Aperçu local</p>
                  <div className="mt-md flex items-center gap-md rounded-frame bg-surface-mat p-xs shadow-hairline">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={state.inspirationUrl}
                      alt=""
                      className="size-20 shrink-0 rounded-field object-cover"
                    />
                    <span className="min-w-0 break-words text-sm text-ink-muted">
                      {state.inspirationName}
                    </span>
                  </div>
                </div>
              ) : null}
            </div>
          ) : null}

          {stepIndex === 3 ? (
            <div className="flex flex-col gap-lg">
              <fieldset>
                <legend className={labelClasses}>
                  Ramassage ou livraison
                  <span className={requiredMarkClasses} aria-hidden="true">
                    *
                  </span>
                  <span className="sr-only"> (obligatoire)</span>
                </legend>
                <div className="mt-md grid gap-md sm:grid-cols-2">
                  <OptionCard
                    name="reception"
                    value="retrait"
                    checked={state.reception === "retrait"}
                    onChange={(value) =>
                      set("reception", value as OrderState["reception"])
                    }
                    title="Ramassage"
                    description="Vous venez chercher la création. Le lieu et l'heure se confirment ensemble."
                  />
                  <OptionCard
                    name="reception"
                    value="livraison"
                    checked={state.reception === "livraison"}
                    onChange={(value) =>
                      set("reception", value as OrderState["reception"])
                    }
                    title="Livraison"
                    description="À discuter selon le secteur et la date. Rien n'est garanti avant vérification."
                  />
                </div>
                {errors.reception ? (
                  <p className={errorClasses} role="alert">
                    {errors.reception}
                  </p>
                ) : null}
              </fieldset>

              <Field
                id="area"
                label={
                  state.reception === "livraison"
                    ? "Adresse ou secteur de livraison"
                    : "Secteur (optionnel)"
                }
                error={errors.area}
                required={state.reception === "livraison"}
                hint="Un quartier suffit à cette étape. L'adresse exacte se précise après confirmation."
              >
                <input
                  id="area"
                  name="area"
                  type="text"
                  value={state.area}
                  onChange={(event) => set("area", event.target.value)}
                  aria-invalid={Boolean(errors.area)}
                  className={fieldClasses}
                />
              </Field>

              <Field
                id="timeSlot"
                label="Créneau souhaité"
                hint="Indiquez une plage horaire souhaitée si vous en avez une. Elle sera confirmée ensemble."
              >
                <input
                  id="timeSlot"
                  name="timeSlot"
                  type="text"
                  value={state.timeSlot}
                  onChange={(event) => set("timeSlot", event.target.value)}
                  className={fieldClasses}
                />
              </Field>
            </div>
          ) : null}

          {stepIndex === 4 ? (
            <div className="flex flex-col gap-lg">
              <div className="grid gap-lg sm:grid-cols-2">
                <Field
                  id="firstName"
                  label="Prénom"
                  error={errors.firstName}
                  required
                >
                  <input
                    id="firstName"
                    name="firstName"
                    type="text"
                    autoComplete="given-name"
                    value={state.firstName}
                    onChange={(event) => set("firstName", event.target.value)}
                    aria-invalid={Boolean(errors.firstName)}
                    aria-describedby={
                      errors.firstName ? "firstName-error" : undefined
                    }
                    className={fieldClasses}
                  />
                </Field>

                <Field
                  id="lastName"
                  label="Nom"
                  error={errors.lastName}
                  required
                >
                  <input
                    id="lastName"
                    name="lastName"
                    type="text"
                    autoComplete="family-name"
                    value={state.lastName}
                    onChange={(event) => set("lastName", event.target.value)}
                    aria-invalid={Boolean(errors.lastName)}
                    aria-describedby={
                      errors.lastName ? "lastName-error" : undefined
                    }
                    className={fieldClasses}
                  />
                </Field>
              </div>

              <Field id="email" label="Courriel" error={errors.email} required>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={state.email}
                  onChange={(event) => set("email", event.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  className={fieldClasses}
                />
              </Field>

              <Field
                id="phone"
                label="Téléphone"
                error={errors.phone}
                required={state.contactMethod === "telephone"}
              >
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  value={state.phone}
                  onChange={(event) => set("phone", event.target.value)}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? "phone-error" : undefined}
                  className={fieldClasses}
                />
              </Field>

              <fieldset>
                <legend className={labelClasses}>
                  Moyen de contact préféré
                  <span className={requiredMarkClasses} aria-hidden="true">
                    *
                  </span>
                  <span className="sr-only"> (obligatoire)</span>
                </legend>
                <div className="mt-md flex flex-wrap gap-sm">
                  {CONTACT_METHODS.map((method) => (
                    <label
                      key={method.value}
                      className="flex min-h-11 cursor-pointer items-center gap-xs rounded-frame border border-line-strong px-md text-sm transition-colors duration-(--duration-quick) ease-exit hover:border-ink-brand has-[:checked]:border-ink-brand has-[:checked]:bg-surface-brand has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink-brand"
                    >
                      <input
                        type="radio"
                        name="contactMethod"
                        value={method.value}
                        checked={state.contactMethod === method.value}
                        onChange={() =>
                          set(
                            "contactMethod",
                            method.value as OrderState["contactMethod"],
                          )
                        }
                        className="sr-only"
                      />
                      {method.label}
                    </label>
                  ))}
                </div>
                {errors.contactMethod ? (
                  <p className={errorClasses} role="alert">
                    {errors.contactMethod}
                  </p>
                ) : null}
              </fieldset>
            </div>
          ) : null}

          {stepIndex === 5 ? (
            <div>
              <dl className="border-t border-line-hairline">
                <SummaryRow
                  label="Occasion"
                  value={occasionLabel}
                  onEdit={() => goTo(0)}
                />
                <SummaryRow
                  label="Date souhaitée"
                  value={state.date ? formatDateFr(state.date) : ""}
                  onEdit={() => goTo(0)}
                />
                <SummaryRow
                  label="Nombre de personnes"
                  value={state.guests ? `Environ ${state.guests}` : ""}
                  onEdit={() => goTo(0)}
                />
                <SummaryRow
                  label="Modèle"
                  value={
                    state.requestType === "creation"
                      ? selectedProduct
                        ? `${selectedProduct.name}${
                            selectedCategory
                              ? ` · ${selectedCategory.name}`
                              : ""
                          }`
                        : "Création à préciser"
                      : state.requestType === "sur-mesure"
                        ? "Entièrement sur mesure"
                        : ""
                  }
                  onEdit={() => goTo(1)}
                />
                {selectedImage ? (
                  <div className="flex flex-wrap items-center gap-md border-b border-line-hairline py-sm">
                    <p className="w-full text-xs uppercase tracking-[0.14em] text-ink-muted sm:w-56">
                      Image principale
                    </p>
                    <div className="flex items-center gap-md">
                      <span className="relative block size-16 overflow-hidden rounded-field bg-surface-frame">
                        <Image
                          src={selectedImage.src}
                          alt={selectedImage.alt}
                          width={selectedImage.width}
                          height={selectedImage.height}
                          sizes="64px"
                          className="h-full w-full object-cover"
                        />
                      </span>
                      <button
                        type="button"
                        onClick={() => goTo(1)}
                        className="text-xs uppercase tracking-[0.14em] text-ink-brand underline-offset-4 hover:underline"
                      >
                        Modifier
                      </button>
                    </div>
                  </div>
                ) : null}
                <SummaryRow
                  label="Taille"
                  value={state.size}
                  onEdit={() => goTo(1)}
                />
                <SummaryRow
                  label="Saveur"
                  value={state.flavour}
                  onEdit={() => goTo(1)}
                />
                <SummaryRow
                  label="Couleur"
                  value={state.colours}
                  onEdit={() => goTo(2)}
                />
                <SummaryRow
                  label="Message"
                  value={state.message}
                  onEdit={() => goTo(2)}
                />
                <SummaryRow
                  label="Détails"
                  value={state.details}
                  onEdit={() => goTo(2)}
                />
                <SummaryRow
                  label="Image de référence"
                  value={state.inspirationName}
                  onEdit={() => goTo(2)}
                />
                <SummaryRow
                  label="Récupération"
                  value={
                    state.reception === "retrait"
                      ? "Ramassage"
                      : state.reception === "livraison"
                        ? "Livraison"
                        : ""
                  }
                  onEdit={() => goTo(3)}
                />
                <SummaryRow
                  label="Secteur / adresse"
                  value={state.area}
                  onEdit={() => goTo(3)}
                />
                <SummaryRow
                  label="Créneau"
                  value={state.timeSlot}
                  onEdit={() => goTo(3)}
                />
                <SummaryRow
                  label="Contact"
                  value={[
                    `${state.firstName} ${state.lastName}`.trim(),
                    state.email,
                    state.phone,
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                  onEdit={() => goTo(4)}
                />
              </dl>

              <PaymentProcessNote className="mt-lg" />

              <div className="mt-lg rounded-frame border border-line-strong bg-surface-brand p-md">
                <p className="text-base leading-relaxed text-ink-strong">
                  Votre demande ne constitue pas encore une confirmation. Nous
                  vérifierons la disponibilité, les détails et le prix final
                  avant de vous contacter.
                </p>
              </div>

              <div
                className={`mt-lg rounded-frame bg-surface-brand p-md transition-colors duration-(--duration-quick) ease-exit ${
                  errors.consent
                    ? "outline outline-2 outline-offset-2 outline-accent-cherry"
                    : ""
                }`}
              >
                <label
                  htmlFor="consent"
                  className="flex cursor-pointer items-start gap-sm text-base leading-relaxed text-ink-strong"
                >
                  <input
                    id="consent"
                    name="consent"
                    type="checkbox"
                    checked={state.consent}
                    onChange={(event) => set("consent", event.target.checked)}
                    aria-invalid={Boolean(errors.consent)}
                    aria-describedby={
                      errors.consent ? "consent-error" : undefined
                    }
                    className="mt-1 size-5 shrink-0 accent-[var(--color-ink-brand)]"
                  />
                  <span>
                    J&apos;accepte qu&apos;Amour du Cake me contacte au sujet de
                    cette demande.
                    <span className="text-ink-brand" aria-hidden="true">
                      {" "}
                      *
                    </span>
                  </span>
                </label>
                {errors.consent ? (
                  <p id="consent-error" className={errorClasses} role="alert">
                    {errors.consent}
                  </p>
                ) : null}
              </div>

              <p className="mt-md text-sm leading-relaxed text-ink-muted">
                {requestDisclaimer} Les conditions restent provisoires et seront
                validées avant toute collecte réelle de données.
              </p>
            </div>
          ) : null}
        </div>
      </div>

      <div className="mt-xl flex flex-wrap items-center gap-md border-t border-line-hairline pt-lg">
        {stepIndex > 0 ? (
          <Button variant="outline" onClick={goBack} disabled={submitting}>
            Précédent
          </Button>
        ) : null}

        {isLastStep ? (
          <Button size="lg" onClick={handleSubmit} loading={submitting}>
            {submitting ? "Envoi en cours…" : "Envoyer ma demande"}
          </Button>
        ) : (
          <Button size="lg" onClick={goNext}>
            Continuer
          </Button>
        )}
      </div>

      <p className="mt-lg max-w-[62ch] text-sm leading-relaxed text-ink-muted">
        {requestDisclaimer}
      </p>
    </div>
  );
}

function SummaryRow({
  label,
  value,
  onEdit,
}: {
  label: string;
  value: string;
  onEdit: () => void;
}) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-md gap-y-2xs border-b border-line-hairline py-sm">
      <dt className="w-full text-xs uppercase tracking-[0.14em] text-ink-muted sm:w-56">
        {label}
      </dt>
      <dd className="flex flex-1 flex-wrap items-baseline justify-between gap-md text-base text-ink-strong">
        <span className="min-w-0 break-words leading-relaxed">
          {value ? value : <span className="text-ink-muted">Non précisé</span>}
        </span>
        <button
          type="button"
          onClick={onEdit}
          className="text-xs uppercase tracking-[0.14em] text-ink-brand underline-offset-4 transition-colors duration-(--duration-quick) ease-exit hover:underline"
        >
          Modifier
          <span className="sr-only"> {label}</span>
        </button>
      </dd>
    </div>
  );
}
