import type { ReactNode } from "react";
import { CheckCircle2 } from "lucide-react";

export function SectionKicker({ children }: { children: ReactNode }) {
  return (
    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-primary">{children}</p>
  );
}

export function StepsSection({ steps }: { steps: any }) {
  if (!steps) return null;

  return (
    <section className="border-y border-border bg-secondary/25 px-4 py-12 md:px-8 md:py-16">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 max-w-2xl md:mb-10">
          <SectionKicker>How it works</SectionKicker>
          <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">{steps.title}</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">{steps.subtitle}</p>
        </div>
        <ol className="grid gap-4 md:grid-cols-3">
          {steps.items.map((item: any, index: number) => (
            <li key={item.title} className="rounded-2xl border border-border bg-card p-5 md:p-6">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                {index + 1}
              </span>
              <h3 className="mt-4 text-base font-semibold text-foreground">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function WorkflowSection({ workflow }: { workflow: any }) {
  if (!workflow) return null;

  return (
    <section className="border-y border-border bg-gradient-to-br from-primary/10 via-background to-secondary/50 px-4 py-12 md:px-8 md:py-16">
      <div className="mx-auto grid max-w-5xl items-center gap-8 lg:grid-cols-2 lg:gap-12">
        <div>
          <SectionKicker>Workflow</SectionKicker>
          <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">{workflow.title}</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">{workflow.paragraph}</p>
        </div>
        <ul className="space-y-3 rounded-2xl border border-border bg-card p-5 shadow-sm md:p-6">
          {workflow.bullets.map((bullet: string) => (
            <li key={bullet} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
              <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function FaqSection({ faqs }: { faqs: any[] }) {
  if (!faqs || faqs.length === 0) return null;

  return (
    <section className="bg-background px-4 py-12 md:px-8 md:py-16">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 max-w-2xl">
          <SectionKicker>FAQ</SectionKicker>
          <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">Frequently asked questions</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {faqs.map((faq: any, index: number) => (
            <div
              key={faq.q}
              className={`rounded-2xl border border-border bg-card p-5 md:p-6 ${
                index === faqs.length - 1 && faqs.length % 2 === 1 ? "md:col-span-2" : ""
              }`}
            >
              <h3 className="text-base font-semibold text-foreground">{faq.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
