interface SeoArticleProps {
  page: any;
  showHeading?: boolean;
  includeFaq?: boolean;
}

export default function SeoArticle({
  page,
  showHeading = true,
  includeFaq = true,
}: SeoArticleProps) {
  return (
    <article className="border-t border-border bg-background px-4 md:px-8 py-10 md:py-14 text-foreground">
      <div className="mx-auto max-w-4xl">
        {showHeading && (
          <>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight mb-4">
              {page.h1}
            </h1>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-10">
              {page.intro}
            </p>
          </>
        )}

        <div className="space-y-10">
          {page.sections.map((section: any) => (
            <section key={section.id} id={section.id} aria-labelledby={`${page.routePath.replace(/\W/g, "") || "home"}-${section.id}`}>
              <h2
                id={`${page.routePath.replace(/\W/g, "") || "home"}-${section.id}`}
                className="text-xl md:text-2xl font-semibold mb-3"
              >
                {section.title}
              </h2>
              {(section.paragraphs ?? []).map((paragraph: string, index: number) => (
                <p key={index} className="text-muted-foreground leading-relaxed mb-3">
                  {paragraph}
                </p>
              ))}
              {section.bullets && section.bullets.length > 0 && (
                <ul className="list-disc pl-5 space-y-2 text-muted-foreground leading-relaxed">
                  {section.bullets.map((bullet: string, index: number) => (
                    <li key={index}>{bullet}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {includeFaq && page.faqs && page.faqs.length > 0 && (
          <section className="mt-12 pt-10 border-t border-border" aria-labelledby="page-faq">
            <h2 id="page-faq" className="text-xl md:text-2xl font-semibold mb-6">
              Frequently asked questions
            </h2>
            <div className="space-y-6">
              {page.faqs.map((faq: any, index: number) => (
                <div key={index}>
                  <h3 className="text-base font-semibold text-foreground mb-1">{faq.q}</h3>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
