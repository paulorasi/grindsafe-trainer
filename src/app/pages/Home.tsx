import { Link } from "react-router";
import {
  ArrowRight,
  CheckCircle2,
  GitBranch,
  Grid3X3,
  Sparkles,
  Target,
} from "lucide-react";
import Seo from "../components/Seo";
import { ChartsMockup } from "../components/ProductMockups";
import { FaqSection, SectionKicker, StepsSection, WorkflowSection } from "../components/LandingSections";
import { pages } from "../seoContent";

const page = pages.home;

const iconMap: Record<string, any> = {
  branch: GitBranch,
  grid: Grid3X3,
  target: Target,
};

export default function Home() {
  const builtBy = page.builtBy;

  return (
    <div className="h-full overflow-y-auto">
      <Seo page={page} />

      <section className="relative overflow-hidden border-b border-border px-4 pb-12 pt-24 md:px-8 md:pb-20 md:pt-28">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/60" />
        <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-sky-400/10 blur-3xl" />
        <div className="relative mx-auto grid max-w-5xl items-center gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12">
          <div>
            {builtBy && (
              <a
                href={builtBy.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${builtBy.prefix} ${builtBy.name}`}
                className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-background/80 py-1.5 pl-3 pr-3.5 text-xs text-muted-foreground shadow-sm backdrop-blur transition-colors hover:border-primary/50 hover:text-foreground"
              >
                <span>{builtBy.prefix}</span>
                <img
                  src={builtBy.image}
                  alt={builtBy.name}
                  width={22}
                  height={22}
                  loading="eager"
                  referrerPolicy="no-referrer"
                  className="h-[22px] w-[22px] rounded-full object-cover ring-1 ring-border"
                />
                <span className="font-semibold text-foreground">{builtBy.name}</span>
              </a>
            )}

            <div className="mb-5 flex flex-wrap items-center gap-2">
              <a
                href="https://github.com/grindsafes/preflop-trainer"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center"
              >
                <img
                  alt="GitHub Repo stars"
                  src="https://img.shields.io/github/stars/grindsafes/preflop-trainer"
                  className="h-5"
                />
              </a>
              <a
                href="https://discord.com/invite/2WtGERkjY7"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full bg-[#5865F2] px-2.5 py-1 text-xs font-medium text-white transition-colors hover:bg-[#4752C4]"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width={13} height={13} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>
                Discord
              </a>
            </div>

            <h1 className="max-w-xl text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
              {page.h1}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              {page.intro}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to="/trainer/"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Start Training <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link
                to="/charts/"
                className="rounded-full border border-border bg-background px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
              >
                Build a Range Chart
              </Link>
            </div>

            {page.trustPoints && (
              <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground">
                {page.trustPoints.map((point: string) => (
                  <li key={point} className="inline-flex items-center gap-1.5">
                    <CheckCircle2 size={14} className="text-primary" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-br from-primary/15 via-transparent to-secondary blur-2xl" />
            <div className="relative rounded-2xl border border-border bg-card p-4 shadow-xl shadow-primary/5 md:p-5">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                  <span className="h-2 w-2 rounded-full bg-primary" />
                  Range Chart Builder
                </div>
                <span className="rounded-full bg-secondary px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
                  13×13 matrix
                </span>
              </div>
              <ChartsMockup />
            </div>

            <div className="relative z-10 mx-auto -mt-5 flex w-[88%] items-center gap-3 rounded-xl border border-border bg-card px-3.5 py-3 shadow-lg sm:absolute sm:-bottom-7 sm:-left-5 sm:mx-0 sm:mt-0 sm:w-auto">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 size={17} aria-hidden="true" />
              </span>
              <div>
                <div className="text-[11px] font-semibold text-foreground">Instant drill feedback</div>
                <div className="text-[10px] text-muted-foreground">A9s → Raise · tracked accuracy</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background px-4 py-12 md:px-8 md:py-16">
        <div className="mx-auto max-w-5xl">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <SectionKicker>{page.featureOverview.kicker}</SectionKicker>
              <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                {page.featureOverview.title}
              </h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">{page.featureOverview.subtitle}</p>
            </div>
            <Link
              to={page.featureOverview.allHref}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
            >
              {page.featureOverview.allLabel} <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {page.featureLinks.map((item: any) => {
              const Icon = iconMap[item.icon] || Sparkles;
              return (
                <div
                  key={item.href}
                  className="flex flex-col rounded-2xl border border-border bg-card p-5 transition-all hover:border-primary/50 hover:shadow-md md:p-6"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon size={20} />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">{item.label}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                  {item.tags && (
                    <div className="mt-4 flex flex-wrap content-start gap-1.5 lg:min-h-[50px]">
                      {item.tags.map((tag: string) => (
                        <span
                          key={tag}
                          className="rounded-full bg-secondary/70 px-2.5 py-1 text-[10px] font-medium text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-border pt-4">
                    <Link
                      to={item.href}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                    >
                      Explore feature <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                    <Link
                      to={item.toolHref}
                      className="ml-auto rounded-full bg-primary px-3.5 py-1.5 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                    >
                      {item.toolLabel}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <StepsSection steps={page.steps} />
      <WorkflowSection workflow={page.workflow} />
      <FaqSection faqs={page.faqs} />
    </div>
  );
}
