interface Props {
  locale?: 'cs' | 'en';
}

const copy = {
  cs: {
    title: 'Oprava metadat, strukturovaných dat a měřitelné kontroly.',
    baseline: 'Původní stav',
    optimized: 'Opraveno',
    titleLabel: 'Titulek',
    genericTitle: 'Obecný název úvodu',
    description: 'Popis',
    missing: 'Chybí',
    duplicated: 'Duplicitní',
    score: 'SEO skóre',
    offerTitle: 'Titulek vedený nabídkou',
    chars: '155 znaků',
  },
  en: {
    title: 'Metadata repair, structured data, and measurable checks.',
    baseline: 'BASELINE',
    optimized: 'OPTIMIZED',
    titleLabel: 'Title',
    genericTitle: 'Generic home label',
    description: 'Description',
    missing: 'Missing',
    duplicated: 'Duplicated',
    score: 'SEO score',
    offerTitle: 'Offer-led search title',
    chars: '155 chars',
  },
};

export default function SeoAuditPreview({ locale = 'en' }: Props) {
  const text = copy[locale];

  return (
    <div className="mini-site mini-site--seo" data-demo-preview="seo-audit">
      <header className="mini-site__header">
        <p>SEO_AUDIT_REPORT_V1</p>
        <h2>{text.title}</h2>
      </header>
      <div className="mini-compare">
        <section>
          <strong>{text.baseline}</strong>
          <dl>
            <div>
              <dt>{text.titleLabel}</dt>
              <dd>{text.genericTitle}</dd>
            </div>
            <div>
              <dt>{text.description}</dt>
              <dd>{text.missing}</dd>
            </div>
            <div>
              <dt>H1</dt>
              <dd>{text.duplicated}</dd>
            </div>
            <div>
              <dt>{text.score}</dt>
              <dd>64/100</dd>
            </div>
          </dl>
        </section>
        <section>
          <strong>{text.optimized}</strong>
          <dl>
            <div>
              <dt>{text.titleLabel}</dt>
              <dd>{text.offerTitle}</dd>
            </div>
            <div>
              <dt>{text.description}</dt>
              <dd>{text.chars}</dd>
            </div>
            <div>
              <dt>Schema</dt>
              <dd>Service JSON-LD</dd>
            </div>
            <div>
              <dt>{text.score}</dt>
              <dd>100/100</dd>
            </div>
          </dl>
        </section>
      </div>
      <ul className="mini-checks">
        <li>canonical.check: OK</li>
        <li>sitemap.xml: OK</li>
        <li>og:image: OK</li>
        <li>robots.txt: OK</li>
      </ul>
    </div>
  );
}
