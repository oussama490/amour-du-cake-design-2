import { processSteps } from "@/data/process";
import Reveal from "./Reveal";

type ProcessStepsProps = {
  tone?: "light" | "deep";
};

export default function ProcessSteps({ tone = "light" }: ProcessStepsProps) {
  const isDeep = tone === "deep";

  return (
    <ol className="grid gap-md lg:grid-cols-3 lg:gap-lg">
      {processSteps.map((step, index) => (
        <Reveal as="li" key={step.number} delay={index * 110}>
          <div
            className={`h-px w-full ${isDeep ? "bg-line-inverse" : "bg-line-strong"}`}
          />
          <p
            className={`mt-md font-display text-3xl font-light tabular-nums ${
              isDeep ? "text-ink-inverse-muted" : "text-ink-brand"
            }`}
          >
            {step.number}
          </p>
          <h3
            className={`mt-xs font-display text-xl font-light ${
              isDeep ? "text-ink-inverse" : "text-ink-strong"
            }`}
          >
            {step.title}
          </h3>
          <p
            className={`mt-sm max-w-[42ch] text-base leading-relaxed text-pretty ${
              isDeep ? "text-ink-inverse-muted" : "text-ink-muted"
            }`}
          >
            {step.description}
          </p>
        </Reveal>
      ))}
    </ol>
  );
}
