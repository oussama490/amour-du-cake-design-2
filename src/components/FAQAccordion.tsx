"use client";

import { useState } from "react";
import type { FaqTheme } from "@/data/faq";
import ContentToConfirm from "./ContentToConfirm";
import EditorialLabel from "./EditorialLabel";

type FAQAccordionProps = {
  themes: FaqTheme[];
};

export default function FAQAccordion({ themes }: FAQAccordionProps) {
  const [openIds, setOpenIds] = useState<string[]>([]);

  const toggle = (id: string) => {
    setOpenIds((current) =>
      current.includes(id)
        ? current.filter((openId) => openId !== id)
        : [...current, id],
    );
  };

  return (
    <div className="flex flex-col gap-2xl">
      {themes.map((theme, themeIndex) => (
        <section
          key={theme.id}
          id={theme.id}
          aria-labelledby={`${theme.id}-title`}
          className="scroll-mt-24"
        >
          <EditorialLabel number={String(themeIndex + 1).padStart(2, "0")}>
            Topic
          </EditorialLabel>

          <h2
            id={`${theme.id}-title`}
            className="mt-sm font-display text-[clamp(1.5rem,1.2rem+1.2vw,2rem)] font-light text-ink-strong"
          >
            {theme.title}
          </h2>

          <ul className="mt-md border-t border-line-hairline">
            {theme.items.map((item) => {
              const isOpen = openIds.includes(item.id);
              const buttonId = `${item.id}-question`;
              const panelId = `${item.id}-answer`;

              return (
                <li key={item.id} className="border-b border-line-hairline">
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      onClick={() => toggle(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="flex w-full items-start justify-between gap-md py-md text-left transition-colors duration-(--duration-quick) ease-exit hover:text-ink-brand"
                    >
                      <span className="text-base font-medium leading-snug text-pretty">
                        {item.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className="relative mt-1 block size-4 shrink-0 text-ink-brand"
                      >
                        <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-current" />
                        <span
                          className={`absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-current transition-transform duration-(--duration-settled) ease-exit ${
                            isOpen ? "scale-y-0" : "scale-y-100"
                          }`}
                        />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={`grid transition-[grid-template-rows] duration-(--duration-settled) ease-exit ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden" inert={!isOpen}>
                      <div className="max-w-reading pb-md pr-lg">
                        {item.answer ? (
                          <p className="text-sm leading-relaxed text-pretty text-ink-muted">
                            {item.answer}
                          </p>
                        ) : (
                          <ContentToConfirm />
                        )}
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
