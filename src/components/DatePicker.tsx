"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";

type DatePickerProps = {
  id: string;
  name?: string;
  value: string;
  min?: string;
  onChange: (value: string) => void;
  "aria-invalid"?: boolean;
  "aria-describedby"?: string;
};

const WEEKDAYS = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];

function parseISODate(value: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const [y, m, d] = value.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  if (
    date.getFullYear() !== y ||
    date.getMonth() !== m - 1 ||
    date.getDate() !== d
  ) {
    return null;
  }
  return date;
}

function toISODate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function formatFrench(value: string): string {
  const date = parseISODate(value);
  if (!date) return "";
  return new Intl.DateTimeFormat("fr-CA", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

/**
 * Calendrier éditorial crème / bordeaux.
 * Aucune date n'est annoncée comme disponible : seules les dates passées
 * sont désactivées. Accessible clavier.
 */
export default function DatePicker({
  id,
  name,
  value,
  min,
  onChange,
  "aria-invalid": ariaInvalid,
  "aria-describedby": ariaDescribedBy,
}: DatePickerProps) {
  const today = useMemo(() => startOfDay(new Date()), []);
  const minDate = useMemo(
    () => (min ? parseISODate(min) ?? today : today),
    [min, today],
  );

  const selected = parseISODate(value);
  const [open, setOpen] = useState(false);
  const [viewMonth, setViewMonth] = useState(() => {
    const base = selected ?? today;
    return { year: base.getFullYear(), month: base.getMonth() };
  });
  const rootRef = useRef<HTMLDivElement>(null);
  const listboxId = useId();

  const toggleOpen = () => {
    if (!open) {
      const base = selected ?? today;
      setViewMonth({
        year: base.getFullYear(),
        month: base.getMonth(),
      });
    }
    setOpen(!open);
  };

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const { year, month } = viewMonth;
  const first = new Date(year, month, 1);
  const startOffset = (first.getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells: Array<{ date: Date } | null> = [];
  for (let i = 0; i < startOffset; i++) cells.push(null);
  for (let day = 1; day <= daysInMonth; day++) {
    cells.push({ date: new Date(year, month, day) });
  }

  const monthLabel = new Intl.DateTimeFormat("fr-CA", {
    month: "long",
    year: "numeric",
  }).format(new Date(year, month, 1));

  const selectDay = (date: Date) => {
    if (startOfDay(date) < startOfDay(minDate)) return;
    onChange(toISODate(date));
    setOpen(false);
  };

  return (
    <div ref={rootRef} className="relative mt-xs">
      <button
        id={id}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-describedby={ariaDescribedBy}
        data-invalid={ariaInvalid ? "true" : undefined}
        onClick={toggleOpen}
        className="flex min-h-12 w-full items-center justify-between rounded-field border border-line-strong bg-surface-base px-sm py-xs text-left text-base text-ink-strong transition-colors duration-(--duration-quick) ease-exit hover:border-ink-muted focus:border-ink-brand data-[invalid=true]:border-accent-cherry"
      >
        <span className={value ? "capitalize" : "text-ink-muted"}>
          {value ? formatFrench(value) : "Choisir une date"}
        </span>
        <span aria-hidden="true" className="text-ink-brand">
          ▾
        </span>
      </button>
      {name ? <input type="hidden" name={name} value={value} /> : null}

      {open ? (
        <div
          id={listboxId}
          role="dialog"
          aria-label="Choisir une date"
          className="absolute z-30 mt-xs w-full min-w-[280px] max-w-[calc(100vw-2rem)] rounded-frame border border-line-strong bg-surface-brand p-sm shadow-hairline-strong"
        >
          <div className="mb-sm flex items-center justify-between gap-sm">
            <button
              type="button"
              onClick={() =>
                setViewMonth({
                  year: month === 0 ? year - 1 : year,
                  month: month === 0 ? 11 : month - 1,
                })
              }
              className="inline-flex size-11 items-center justify-center rounded-field text-ink-brand transition-colors duration-(--duration-quick) ease-exit hover:bg-accent-blush"
              aria-label="Mois précédent"
            >
              ←
            </button>
            <p className="font-display text-lg font-light capitalize text-ink-strong">
              {monthLabel}
            </p>
            <button
              type="button"
              onClick={() =>
                setViewMonth({
                  year: month === 11 ? year + 1 : year,
                  month: month === 11 ? 0 : month + 1,
                })
              }
              className="inline-flex size-11 items-center justify-center rounded-field text-ink-brand transition-colors duration-(--duration-quick) ease-exit hover:bg-accent-blush"
              aria-label="Mois suivant"
            >
              →
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center text-xs uppercase tracking-[0.08em] text-ink-muted">
            {WEEKDAYS.map((day) => (
              <span key={day} className="py-1">
                {day}
              </span>
            ))}
          </div>

          <div className="mt-1 grid grid-cols-7 gap-1">
            {cells.map((cell, index) => {
              if (!cell) {
                return <span key={`empty-${index}`} className="min-h-11" />;
              }
              const iso = toISODate(cell.date);
              const disabled = startOfDay(cell.date) < startOfDay(minDate);
              const isSelected = value === iso;
              const isToday = toISODate(today) === iso;

              return (
                <button
                  key={iso}
                  type="button"
                  disabled={disabled}
                  onClick={() => selectDay(cell.date)}
                  aria-pressed={isSelected}
                  aria-current={isToday ? "date" : undefined}
                  className={`min-h-11 rounded-field text-sm transition-colors duration-(--duration-quick) ease-exit disabled:cursor-not-allowed disabled:opacity-30 ${
                    isSelected
                      ? "bg-ink-brand font-medium text-ink-inverse"
                      : isToday
                        ? "border border-ink-brand text-ink-brand hover:bg-accent-blush"
                        : "text-ink-strong hover:bg-accent-blush"
                  }`}
                >
                  {cell.date.getDate()}
                </button>
              );
            })}
          </div>

          <p className="mt-sm border-t border-line-hairline pt-sm text-sm leading-relaxed text-ink-muted">
            La disponibilité de cette date sera vérifiée avant confirmation.
          </p>
        </div>
      ) : null}
    </div>
  );
}
