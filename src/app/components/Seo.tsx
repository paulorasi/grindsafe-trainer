import { Helmet } from "react-helmet-async";
import { SITE_NAME, OG_IMAGE, buildStructuredData } from "../seoContent";

export default function Seo({ page, noindex = false }: { page: any; noindex?: boolean }) {
  const structuredData = JSON.stringify(buildStructuredData(page));

  if (noindex) {
    return (
      <Helmet>
        <title>{page.title}</title>
        <meta name="description" content={page.description} />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
    );
  }

  return (
    <Helmet>
      <title>{page.title}</title>
      <meta name="description" content={page.description} />
      <meta name="robots" content="index, follow, max-image-preview:large" />
      <link rel="canonical" href={page.canonical} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={page.title} />
      <meta property="og:description" content={page.description} />
      <meta property="og:url" content={page.canonical} />
      <meta property="og:image" content={OG_IMAGE} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={page.title} />
      <meta name="twitter:description" content={page.description} />
      <meta name="twitter:image" content={OG_IMAGE} />
      <meta name="twitter:url" content={page.canonical} />
      <script type="application/ld+json">{structuredData}</script>
    </Helmet>
  );
}
