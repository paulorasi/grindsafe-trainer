import { Link } from "react-router";
import { ArrowRight, BookOpen, ChevronRight } from "lucide-react";
import Seo from "../components/Seo";
import SeoArticle from "../components/SeoArticle";
import { featureMenu } from "../seoContent";

export default function FeaturePage({ page }: { page: any }) {
  const related = featureMenu.filter((item) => item.routePath !== page.routePath);

  return (
    <div className="flex flex-col h-full overflow-y-auto">
      <Seo page={page} />

      <section className="relative overflow-hidden border-b border-border px-4 md:px-8 py-10 md:py-16">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/60 pointer-events-none" />
        <div className="relative mx-auto max-w-4xl">
          {page.breadcrumbs && (
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground mb-4">
              {page.breadcrumbs.map((crumb: any, index: number) => (
                <span key={crumb.href} className="inline-flex items-center gap-1.5">
                  {index > 0 && <ChevronRight size={12} aria-hidden="true" />}
                  {index === page.breadcrumbs.length - 1 ? (
                    <span aria-current="page" className="text-foreground">{crumb.name}</span>
                  ) : (
                    <Link to={crumb.href} className="hover:text-foreground transition-colors">{crumb.name}</Link>
                  )}
                </span>
              ))}
            </nav>
          )}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground max-w-3xl">
            {page.h1}
          </h1>
          <p className="mt-4 text-base md:text-lg text-muted-foreground leading-relaxed max-w-3xl">
            {page.intro}
          </p>

          {page.cta && (
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to={page.cta.href}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
              >
                {page.cta.label} <ArrowRight size={15} />
              </Link>
              <span className="text-xs text-muted-foreground">{page.cta.description}</span>
            </div>
          )}
        </div>
      </section>

      {page.featureLinks && page.featureLinks.length > 0 && (
        <section className="px-4 md:px-8 py-8 md:py-10 bg-background">
          <div className="mx-auto max-w-4xl grid grid-cols-1 md:grid-cols-3 gap-4">
            {page.featureLinks.map((item: any) => (
              <Link
                key={item.href}
                to={item.href}
                className="group rounded-xl border border-border bg-card p-5 hover:border-primary/60 transition-colors"
              >
                <div className="flex items-center gap-2 mb-2">
                  <BookOpen size={16} className="text-primary" />
                  <h2 className="text-base font-semibold text-foreground group-hover:text-primary transition-colors">
                    {item.label}
                  </h2>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <SeoArticle page={page} showHeading={false} />

      {!page.featureLinks && related.length > 0 && (
        <section className="border-t border-border bg-background px-4 md:px-8 py-10">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-xl font-semibold mb-4">Explore other features</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {related.map((item) => (
                <Link
                  key={item.routePath}
                  to={item.routePath}
                  className="group rounded-xl border border-border bg-card p-4 hover:border-primary/60 transition-colors"
                >
                  <h3 className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors mb-1">
                    {item.navLabel}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{item.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {page.cta && (
        <section className="border-t border-border bg-secondary/30 px-4 md:px-8 py-8">
          <div className="mx-auto max-w-4xl flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold text-foreground">Ready to practice?</h2>
              <p className="text-sm text-muted-foreground">{page.cta.description}</p>
            </div>
            <Link
              to={page.cta.href}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              {page.cta.label} <ArrowRight size={15} />
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}
