import { Link } from "react-router";
import { ArrowRight } from "lucide-react";

export default function ToolFooter({ page }: { page: any }) {
  return (
    <div className="border-t border-border bg-background">
      <div className="px-4 md:px-8">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 py-3">
          <div className="min-w-0">
            <h1 className="text-sm font-semibold text-foreground">{page.h1}</h1>
            <p className="text-xs text-muted-foreground">{page.intro}</p>
          </div>
          {page.guideLink && (
            <Link
              to={page.guideLink.to}
              className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline whitespace-nowrap"
            >
              {page.guideLink.label} <ArrowRight size={13} />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
