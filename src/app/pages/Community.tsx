import { useEffect, useState } from "react";
import Seo from "../components/Seo";
import SeoArticle from "../components/SeoArticle";
import { pages } from "../seoContent";

interface Contributor {
  id: number;
  login: string;
  avatar_url: string;
  html_url: string;
}

const page = pages.community;

function ContributorCircle({ contributor }: { contributor: Contributor }) {
  return (
    <a
      href={contributor.html_url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex flex-col items-center gap-2"
      title={contributor.login}
    >
      <div className="h-16 w-16 overflow-hidden rounded-full border-2 border-border">
        <img
          src={contributor.avatar_url}
          alt={contributor.login}
          className="h-full w-full object-cover"
        />
      </div>
      <span className="max-w-20 truncate text-xs text-muted-foreground text-center">
        {contributor.login}
      </span>
    </a>
  );
}

function SkeletonCircle() {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="h-16 w-16 animate-pulse rounded-full bg-muted" />
      <div className="h-3 w-16 animate-pulse rounded bg-muted" />
    </div>
  );
}

export default function Community() {
  const [contributors, setContributors] = useState<Contributor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch("https://api.github.com/repos/grindsafes/preflop-trainer/contributors")
      .then((res) => res.json())
      .then((data) => {
        if (cancelled) return;
        if (Array.isArray(data)) {
          setContributors(data.slice(0, 20));
        } else {
          setError(true);
        }
      })
      .catch(() => {
        if (!cancelled) setError(true);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="h-full overflow-y-auto">
      <Seo page={page} />

      <div className="relative overflow-hidden text-white px-4 md:px-8 min-h-[42vh] md:min-h-[48vh] flex items-center justify-center text-center pb-10 pt-24 md:pb-14 md:pt-28">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/hero-bg.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 md:mb-4 text-white">
            {page.h1}
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-gray-200 max-w-2xl mx-auto px-2">
            {page.intro}
          </p>
        </div>
      </div>

      <div className="px-4 md:px-8 py-8 md:py-10">
        <div className="mx-auto max-w-4xl">
          <section>
            <h2 className="text-xl font-semibold mb-6">Contributors to the Project</h2>
            <div className="flex flex-wrap gap-6">
              {loading ? (
                Array.from({ length: 8 }).map((_, i) => (
                  <SkeletonCircle key={i} />
                ))
              ) : error ? (
                <p className="text-muted-foreground text-sm">
                  Could not load contributors at this time.
                </p>
              ) : contributors.length === 0 ? (
                <p className="text-muted-foreground text-sm">
                  No contributors found.
                </p>
              ) : (
                contributors.map((c) => (
                  <ContributorCircle key={c.id} contributor={c} />
                ))
              )}
            </div>
          </section>
        </div>
      </div>

      <SeoArticle page={page} showHeading={false} />
    </div>
  );
}
