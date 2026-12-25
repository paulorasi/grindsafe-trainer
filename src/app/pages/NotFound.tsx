import { Link } from "react-router";
import { Helmet } from "react-helmet-async";

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>Page Not Found | GrindSafe</title>
        <meta
          name="description"
          content="The page you are looking for could not be found on GrindSafe."
        />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <div className="flex h-full items-center justify-center px-4 pt-20 text-center md:pt-24">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-2">404</p>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
            Page not found
          </h1>
          <p className="text-sm md:text-base text-muted-foreground max-w-md mx-auto mb-6">
            The page you are looking for does not exist. Head back to the GrindSafe homepage
            to keep training your preflop ranges.
          </p>
          <Link
            to="/"
            className="inline-flex rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Return to GrindSafe
          </Link>
        </div>
      </div>
    </>
  );
}
