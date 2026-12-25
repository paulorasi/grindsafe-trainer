import { Link } from "react-router";
import {
  Activity,
  ArrowRight,
  BarChart3,
  BookOpen,
  ChevronRight,
  Download,
  FolderOpen,
  GitBranch,
  Grid3X3,
  Layers,
  Palette,
  Play,
  Route,
  ShieldCheck,
  Shuffle,
  Sparkles,
  Target,
} from "lucide-react";
import Seo from "../components/Seo";
import { ChartsMockup, LinesMockup, TrainerMockup } from "../components/ProductMockups";
import { FaqSection, SectionKicker, StepsSection, WorkflowSection } from "../components/LandingSections";
import { featureMenu } from "../seoContent";

const iconMap: Record<string, any> = {
  activity: Activity,
  branch: GitBranch,
  chart: BarChart3,
  download: Download,
  folder: FolderOpen,
  grid: Grid3X3,
  layers: Layers,
  palette: Palette,
  play: Play,
  route: Route,
  shield: ShieldCheck,
  shuffle: Shuffle,
  target: Target,
  book: BookOpen,
};

function FeatureIcon({ routePath, size = 18 }: { routePath: string; size?: number }) {
  if (routePath === "/features/charts/") return <Grid3X3 size={size} />;
  if (routePath === "/features/trainer/") return <Target size={size} />;
  if (routePath === "/features/lines/") return <GitBranch size={size} />;
  return <Sparkles size={size} />;
}

function Breadcrumbs({ page }: { page: any }) {
  if (!page.breadcrumbs) return null;

  return (
    <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
      {page.breadcrumbs.map((crumb: any, index: number) => (
        <span key={crumb.href} className="inline-flex items-center gap-1.5">
          {index > 0 && <ChevronRight size={12} aria-hidden="true" />}
          {index === page.breadcrumbs.length - 1 ? (
            <span aria-current="page" className="text-foreground">{crumb.name}</span>
          ) : (
            <Link to={crumb.href} className="transition-colors hover:text-foreground">{crumb.name}</Link>
          )}
        </span>
      ))}
    </nav>
  );
}

function Hero({ page }: { page: any }) {
  return (
    <section className="relative overflow-hidden border-b border-border px-4 pb-10 pt-24 md:px-8 md:pb-16 md:pt-28">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/60" />
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
      <div className="relative mx-auto max-w-5xl">
        <Breadcrumbs page={page} />
        {page.eyebrow && (
          <span className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-border bg-background/80 px-3 py-1 text-[11px] font-medium text-muted-foreground backdrop-blur">
            <Sparkles size={12} className="text-primary" aria-hidden="true" />
            {page.eyebrow}
          </span>
        )}
        <h1 className="mt-3 max-w-3xl text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
          {page.h1}
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg">
          {page.intro}
        </p>
        {page.stats && (
          <div className="mt-8 grid max-w-lg grid-cols-3 gap-3">
            {page.stats.map((stat: any) => (
              <div key={stat.label} className="rounded-xl border border-border bg-background/70 px-3 py-3 backdrop-blur">
                <div className="text-xl font-bold text-foreground md:text-2xl">{stat.value}</div>
                <div className="text-[11px] leading-snug text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function CtaBar({ page }: { page: any }) {
  if (!page.cta) return null;

  return (
    <section className="border-b border-border bg-secondary/30 px-4 py-5 md:px-8">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">{page.cta.description}</p>
        <Link
          to={page.cta.href}
          className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          {page.cta.label} <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

function FeatureVisual({ visual }: { visual: any }) {
  if (!visual) return null;

  return (
    <div className="relative">
      <div className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-br from-primary/15 via-transparent to-secondary blur-2xl" />
      <div className="relative rounded-2xl border border-border bg-card p-4 shadow-xl shadow-primary/5 md:p-5">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
            <span className="h-2 w-2 rounded-full bg-primary" />
            {visual.label}
          </div>
          <span className="rounded-full bg-secondary px-2 py-0.5 text-[10px] font-medium text-muted-foreground">Example</span>
        </div>
        {visual.type === "charts" && <ChartsMockup />}
        {visual.type === "trainer" && <TrainerMockup />}
        {visual.type === "lines" && <LinesMockup />}
        <p className="mt-4 text-xs leading-relaxed text-muted-foreground">{visual.caption}</p>
      </div>
    </div>
  );
}

function HighlightsSection({ highlights }: { highlights: any }) {
  if (!highlights) return null;

  return (
    <section className="bg-background px-4 py-12 md:px-8 md:py-16">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 max-w-2xl">
          <SectionKicker>Feature highlights</SectionKicker>
          <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">{highlights.title}</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">{highlights.subtitle}</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {highlights.items.map((item: any) => {
            const Icon = iconMap[item.icon] || Sparkles;
            return (
              <div
                key={item.title}
                className="flex gap-4 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/50"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon size={18} />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function RelatedFeatures({ current }: { current: any }) {
  const related = featureMenu.filter((item) => item.routePath !== current.routePath);
  if (related.length === 0) return null;

  return (
    <section className="border-t border-border bg-secondary/20 px-4 py-10 md:px-8 md:py-12">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-5 text-xl font-bold tracking-tight text-foreground md:text-2xl">Explore the other features</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {related.map((item: any) => (
            <Link
              key={item.routePath}
              to={item.routePath}
              className="group rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/60"
            >
              <div className="mb-2 flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <FeatureIcon routePath={item.routePath} size={16} />
                </span>
                <h3 className="text-base font-semibold text-foreground transition-colors group-hover:text-primary">
                  {item.navLabel}
                </h3>
                <ArrowRight size={14} className="ml-auto text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" aria-hidden="true" />
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">{item.cardDescription || item.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureLanding({ page }: { page: any }) {
  return (
    <div className="h-full overflow-y-auto">
      <Seo page={page} />
      <Hero page={page} />
      <CtaBar page={page} />

      {page.snapshot && (
        <section className="bg-background px-4 py-12 md:px-8 md:py-16">
          <div className="mx-auto grid max-w-5xl items-start gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
            <div>
              <SectionKicker>At a glance</SectionKicker>
              <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">{page.snapshot.title}</h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">{page.snapshot.paragraph}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {page.snapshot.chips.map((chip: string) => (
                  <span key={chip} className="rounded-full border border-border bg-secondary/50 px-3 py-1 text-xs font-medium text-foreground">
                    {chip}
                  </span>
                ))}
              </div>
            </div>
            <FeatureVisual visual={page.visual} />
          </div>
        </section>
      )}

      <StepsSection steps={page.steps} />
      <HighlightsSection highlights={page.highlights} />
      <WorkflowSection workflow={page.workflow} />
      <FaqSection faqs={page.faqs} />
      <RelatedFeatures current={page} />
    </div>
  );
}

function FeaturesHub({ page }: { page: any }) {
  return (
    <div className="h-full overflow-y-auto">
      <Seo page={page} />
      <Hero page={page} />
      <CtaBar page={page} />

      <section className="bg-background px-4 py-12 md:px-8 md:py-16">
        <div className="mx-auto max-w-5xl">
          <div className="mb-8 max-w-2xl">
            <SectionKicker>Explore the tools</SectionKicker>
            <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">Three focused tools, one study loop</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Everything shares the same local data, so your ranges become drills and your line trees stay connected.
            </p>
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
                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    <Link
                      to={item.href}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                    >
                      Explore feature <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                    <Link
                      to={item.toolHref}
                      className="ml-auto rounded-full border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/60 hover:text-foreground"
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

export default function FeaturePage({ page }: { page: any }) {
  if (page.isFeatureHub) return <FeaturesHub page={page} />;
  return <FeatureLanding page={page} />;
}
