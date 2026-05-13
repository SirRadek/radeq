import type { Locale } from '../data/locales';
import type { MatrixPreset, ModuleId } from '../data/styleMatrix';

export default function MatrixPreviewScreen({
  preset,
  moduleId,
  locale,
}: {
  preset: MatrixPreset;
  moduleId: ModuleId;
  locale: Locale;
}) {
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
        <PreviewHeader preset={preset} nav={labels.workflowNav} />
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
    workflowNav: string[];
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
    workflowNav: ['Kroky', 'Formulář', 'Předání'],
    dashboardNav: ['Obsah', 'Automaty', 'Report'],
    offerNav: ['Varianty', 'Srovnání', 'Objednávka'],
    seoMap: 'SEO mapa',
    leadFormFields: ['Typ situace', 'Rozsah / priorita', 'Kontakt pro předání'],
    dashboardRows: ['Nová úprava', 'čeká na schválení', 'Automat e-mailu', 'vyžaduje kontrolu'],
    offers: [
      { title: 'Zjednodušit výběr', body: 'méně váhání' },
      { title: 'Doporučit variantu', body: 'jasnější rozhodnutí' },
      { title: 'Napojit správu', body: 'průběžné úpravy' },
    ],
  },
  en: {
    blogNav: ['Topics', 'Guides', 'Contact'],
    workflowNav: ['Steps', 'Form', 'Handoff'],
    dashboardNav: ['Content', 'Automations', 'Report'],
    offerNav: ['Variants', 'Comparison', 'Order'],
    seoMap: 'SEO map',
    leadFormFields: ['Situation type', 'Scope / priority', 'Handoff contact'],
    dashboardRows: ['New edit', 'waiting for approval', 'Email automation', 'needs review'],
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
