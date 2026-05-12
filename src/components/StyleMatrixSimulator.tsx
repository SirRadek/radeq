import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import type { Locale } from '../data/locales';
import type { SiteContent } from '../data/siteContent';
import { getEpochOptions, getModuleOptions, type EpochId, type MatrixPreset, type ModuleId } from '../data/styleMatrix';
import { DEFAULT_MATRIX_SELECTION, getMatrixPreset, getRuntimeStyle } from '../lib/matrix';

interface Props {
  locale: Locale;
  content: SiteContent['matrix'];
}

export default function StyleMatrixSimulator({ locale, content }: Props) {
  const [moduleId, setModuleId] = useState<ModuleId>(DEFAULT_MATRIX_SELECTION.moduleId);
  const [epochId, setEpochId] = useState<EpochId>(DEFAULT_MATRIX_SELECTION.epochId);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  const selection = useMemo(() => ({ moduleId, epochId }), [moduleId, epochId]);
  const preset = getMatrixPreset(selection, locale);
  const runtimeStyle = getRuntimeStyle(selection, locale) as CSSProperties;
  const moduleOptions = getModuleOptions(locale);
  const epochOptions = getEpochOptions(locale);

  return (
    <section
      className="matrix-section"
      id="matrix"
      aria-labelledby="matrix-title"
      style={runtimeStyle}
      data-hydrated={hydrated ? 'true' : 'false'}
    >
      <div className="section-heading" data-cat-platform="matrix-heading">
        {content.sectionCode ? <p className="section-code">{content.sectionCode}</p> : null}
        <h2 id="matrix-title">{content.title}</h2>
        <p>{content.lead}</p>
      </div>

      <div className="matrix-workbench" data-cat-platform="matrix-workbench">
        <div className="matrix-controls matrix-controls--combined">
          <div
            className="matrix-control-group matrix-control-group--modules"
            role="group"
            aria-label={content.moduleAria}
          >
            <h3>{content.moduleLabel}</h3>
            {moduleOptions.map((option) => {
              const isActiveModule = moduleId === option.id;
              const pickerId = `style-picker-${option.id}`;

              return (
                <div key={option.id} className={`module-choice${isActiveModule ? ' is-active' : ''}`}>
                  <button
                    type="button"
                    className={`module-card${isActiveModule ? ' is-active' : ''}`}
                    onClick={() => setModuleId(option.id)}
                    disabled={!hydrated}
                    aria-expanded={isActiveModule}
                    aria-controls={isActiveModule ? pickerId : undefined}
                  >
                    <span className="module-card__title">{option.label}</span>
                    <span className="module-card__benefit">{option.benefit}</span>
                  </button>

                  {isActiveModule ? (
                    <div
                      id={pickerId}
                      className="module-style-picker"
                      role="group"
                      aria-label={`${content.epochLabel}: ${option.label}`}
                    >
                      <span className="module-style-picker__label">{content.epochLabel}</span>
                      <div className="style-chip-grid">
                        {epochOptions.map((styleOption) => (
                          <button
                            key={styleOption.id}
                            type="button"
                            className={`style-chip${epochId === styleOption.id ? ' is-active' : ''}`}
                            onClick={() => setEpochId(styleOption.id)}
                            disabled={!hydrated}
                            title={styleOption.benefit}
                          >
                            <span>{styleOption.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>

        <div
          key={preset.id}
          className="matrix-preview"
          aria-live="polite"
          data-module={moduleId}
          data-style={epochId}
          data-layout={preset.design.layout}
        >
          <div className="preview-copy">
            <p className="preview-style-name">{preset.design.name}</p>
            <h3>{preset.headline}</h3>
            <p className="preview-lead">{preset.lead}</p>
            <a href="#terminal" className="preview-cta">
              {preset.cta}
            </a>
          </div>
          <dl className="preview-proof">
            {preset.proofPoints.map((point) => (
              <div key={point.label}>
                <dt>{point.label}</dt>
                <dd>{point.value}</dd>
              </div>
            ))}
          </dl>
          <div className="matrix-browser">
            <div className="matrix-browser-bar">
              <div className="matrix-browser-url">
                <span aria-hidden="true" />
                <strong>{preset.preview.urlLabel}</strong>
              </div>
              <span>{preset.preview.eyebrow}</span>
            </div>
            <PreviewMockup preset={preset} moduleId={moduleId} locale={locale} />
          </div>
          <div className="matrix-lifecycle" aria-label={locale === 'cs' ? 'Kontrolní rámec ukázky' : 'Preview review framework'}>
            {preset.lifecycle.map((card) => (
              <section key={card.title} className="matrix-lifecycle-card">
                <h4>{card.title}</h4>
                <p>{card.body}</p>
                <ul>
                  {card.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
          <ul className="preview-detail-list">
            {preset.design.details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function PreviewMockup({ preset, moduleId, locale }: { preset: MatrixPreset; moduleId: ModuleId; locale: Locale }) {
  const preview = preset.preview;
  const className = `preview-screen preview-screen--${preset.design.layout} preview-screen--${moduleId}`;
  const labels = previewLabels[locale];

  if (moduleId === 'blog-docs') {
    return (
      <div className={className} data-preview-screen data-module={moduleId}>
        <PreviewHeader preset={preset} nav={labels.blogNav} />
        <section className="preview-screen__hero">
          <p>{preview.eyebrow}</p>
          <h4>{preview.title}</h4>
          <span>{preview.body}</span>
          <PreviewActions preview={preview} />
        </section>
        <aside className="preview-screen__side-panel">
          <strong>{labels.seoMap}</strong>
          <PreviewChecks checks={preview.checks} />
        </aside>
        <PreviewMetrics metrics={preview.metrics} />
        <PreviewPanels panels={preview.panels} />
      </div>
    );
  }

  if (moduleId === 'service-landing') {
    return (
      <div className={className} data-preview-screen data-module={moduleId}>
        <PreviewHeader preset={preset} nav={labels.serviceNav} />
        <section className="preview-screen__hero">
          <p>{preview.eyebrow}</p>
          <h4>{preview.title}</h4>
          <span>{preview.body}</span>
          <PreviewActions preview={preview} />
        </section>
        <aside className="preview-screen__lead-form">
          <strong>{preview.eyebrow}</strong>
          {labels.leadFormFields.map((field) => (
            <label key={field}>{field}</label>
          ))}
        </aside>
        <PreviewMetrics metrics={preview.metrics} />
        <PreviewPanels panels={preview.panels} />
      </div>
    );
  }

  if (moduleId === 'admin-dashboard') {
    return (
      <div className={className} data-preview-screen data-module={moduleId}>
        <PreviewHeader preset={preset} nav={labels.dashboardNav} />
        <PreviewMetrics metrics={preview.metrics} />
        <section className="preview-screen__queue">
          <h4>{preview.metrics[1]?.label}</h4>
          <PreviewChecks checks={preview.checks} />
        </section>
        <aside className="preview-screen__side-panel">
          <strong>{preview.metrics[0]?.label}</strong>
          <PreviewPanels panels={preview.panels} />
        </aside>
        <div className="preview-screen__table" aria-label={preview.title}>
          {labels.dashboardRows.map((row) => (
            <span key={row}>{row}</span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={className} data-preview-screen data-module={moduleId}>
      <PreviewHeader preset={preset} nav={labels.offerNav} />
      <section className="preview-screen__hero">
        <p>{preview.eyebrow}</p>
        <h4>{preview.title}</h4>
        <span>{preview.body}</span>
        <PreviewActions preview={preview} />
      </section>
      <PreviewMetrics metrics={preview.metrics} />
      <section className="preview-screen__offer-grid">
        {labels.offers.map((offer, index) => (
          <article key={offer.title} className={index === 1 ? 'is-featured' : undefined}>
            <strong>{offer.title}</strong>
            <span>{offer.body}</span>
          </article>
        ))}
      </section>
      <PreviewPanels panels={preview.panels} />
    </div>
  );
}

const previewLabels: Record<
  Locale,
  {
    blogNav: string[];
    serviceNav: string[];
    dashboardNav: string[];
    offerNav: string[];
    seoMap: string;
    leadFormFields: string[];
    dashboardRows: string[];
    offers: { title: string; body: string }[];
  }
> = {
  cs: {
    blogNav: ['Témata', 'Návody', 'Kontakt'],
    serviceNav: ['Služba', 'Důkazy', 'Kontakt'],
    dashboardNav: ['Inbox', 'Automaty', 'Report'],
    offerNav: ['Varianty', 'Srovnání', 'Objednávka'],
    seoMap: 'SEO mapa',
    leadFormFields: ['Typ projektu', 'Rozpočet / rozsah', 'Priorita kontaktu'],
    dashboardRows: ['Nová poptávka', 'čeká na odpověď', 'Automat e-mailu', 'vyžaduje kontrolu'],
    offers: [
      { title: 'Zjednodušit výběr', body: 'méně váhání' },
      { title: 'Doporučit variantu', body: 'jasnější rozhodnutí' },
      { title: 'Napojit správu', body: 'průběžné úpravy' },
    ],
  },
  en: {
    blogNav: ['Topics', 'Guides', 'Contact'],
    serviceNav: ['Service', 'Proof', 'Contact'],
    dashboardNav: ['Inbox', 'Automations', 'Report'],
    offerNav: ['Variants', 'Comparison', 'Order'],
    seoMap: 'SEO map',
    leadFormFields: ['Project type', 'Budget / scope', 'Contact priority'],
    dashboardRows: ['New request', 'waiting for reply', 'Email automation', 'needs review'],
    offers: [
      { title: 'Simplify choice', body: 'less hesitation' },
      { title: 'Recommend variant', body: 'clearer decision' },
      { title: 'Connect care', body: 'ongoing updates' },
    ],
  },
};

function PreviewHeader({ preset, nav }: { preset: MatrixPreset; nav: string[] }) {
  return (
    <header className="preview-screen__header">
      <strong>{preset.title}</strong>
      <nav aria-label={preset.title}>
        {nav.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </nav>
    </header>
  );
}

function PreviewActions({ preview }: { preview: MatrixPreset['preview'] }) {
  return (
    <div className="preview-screen__actions">
      <button type="button">{preview.primaryAction}</button>
      <button type="button">{preview.secondaryAction}</button>
    </div>
  );
}

function PreviewMetrics({ metrics }: { metrics: MatrixPreset['preview']['metrics'] }) {
  return (
    <dl className="preview-screen__metrics">
      {metrics.map((metric) => (
        <div key={metric.label}>
          <dt>{metric.label}</dt>
          <dd>{metric.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function PreviewChecks({ checks }: { checks: string[] }) {
  return (
    <ul className="preview-screen__checks">
      {checks.map((check) => (
        <li key={check}>{check}</li>
      ))}
    </ul>
  );
}

function PreviewPanels({ panels }: { panels: MatrixPreset['preview']['panels'] }) {
  return (
    <div className="preview-screen__panels">
      {panels.map((panel) => (
        <article key={panel.label}>
          <strong>{panel.label}</strong>
          <span>{panel.value}</span>
        </article>
      ))}
    </div>
  );
}
