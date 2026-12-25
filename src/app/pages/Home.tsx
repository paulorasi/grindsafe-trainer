import { Link } from "react-router";
import { BarChart3, GitBranch, Grid3X3, ShieldCheck } from "lucide-react";
import Seo from "../components/Seo";
import SeoArticle from "../components/SeoArticle";
import { pages } from "../seoContent";

const page = pages.home;

const quickLinks = [
  {
    to: "/features/charts/",
    title: "Range Charts",
    description: "Learn how the 13×13 hand matrix works and how to build custom preflop charts.",
    icon: Grid3X3,
  },
  {
    to: "/features/trainer/",
    title: "Range Trainer",
    description: "See how drilling saved ranges turns charts into fast, reliable recall.",
    icon: BarChart3,
  },
  {
    to: "/features/lines/",
    title: "Line Trainer",
    description: "Explore multi-street scenario trees and how line drills work.",
    icon: GitBranch,
  },
];

export default function Home() {
  return (
    <div className="flex flex-col h-full overflow-y-auto">
      <Seo page={page} />

      <section className="relative overflow-hidden border-b border-border px-4 md:px-8 py-14 md:py-24">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/60 pointer-events-none" />
        <div className="relative mx-auto max-w-5xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/80 px-3 py-1 text-xs font-medium text-muted-foreground mb-5">
            <ShieldCheck size={13} /> Free · Open source · No sign-up
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground max-w-4xl mx-auto">
            {page.h1}
          </h1>
          <p className="mt-5 text-base md:text-lg text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            {page.intro}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/trainer/"
              className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              Start Training
            </Link>
            <Link
              to="/charts/"
              className="rounded-full border border-border bg-background px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-secondary transition-colors"
            >
              Build a Range Chart
            </Link>
          </div>
        </div>
      </section>

      <section className="px-4 md:px-8 py-10 md:py-14 bg-background">
        <div className="mx-auto max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-4">
          {quickLinks.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className="group rounded-xl border border-border bg-card p-5 hover:border-primary/60 transition-colors"
              >
                <div className="flex items-center gap-2 mb-2">
                  <Icon size={18} className="text-primary" />
                  <h2 className="text-base font-semibold text-foreground group-hover:text-primary transition-colors">
                    {item.title}
                  </h2>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
              </Link>
            );
          })}
        </div>
      </section>

      <SeoArticle page={page} showHeading={false} />
    </div>
  );
}
