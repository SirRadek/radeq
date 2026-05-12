interface Props {
  locale?: 'cs' | 'en';
}

const copy = {
  cs: {
    title: 'Neupravené podklady převedené do čistého publikovatelného výstupu.',
    source: 'Zdroj',
    sourceText: 'Smíšené nadpisy, opakované poznámky a nekonzistentní pole.',
    output: 'Výstup',
    outputText: 'Strukturované sekce, tabulkové řádky a finální kontrolní seznam.',
  },
  en: {
    title: 'Messy source material turned into a clean publishable output.',
    source: 'Source',
    sourceText: 'Mixed headings, repeated notes, and inconsistent fields.',
    output: 'Output',
    outputText: 'Structured page sections, table rows, and a final review checklist.',
  },
};

export default function DocumentConversionPreview({ locale = 'en' }: Props) {
  const text = copy[locale];

  return (
    <div className="mini-site mini-site--conversion" data-demo-preview="document-conversion">
      <header className="mini-site__header">
        <p>DOC_CONVERSION_V1</p>
        <h2>{text.title}</h2>
      </header>
      <div className="mini-conversion">
        <section>
          <strong>{text.source}</strong>
          <p>{text.sourceText}</p>
        </section>
        <section>
          <strong>{text.output}</strong>
          <p>{text.outputText}</p>
        </section>
      </div>
      <ul className="mini-checks">
        <li>headings.normalized: OK</li>
        <li>fields.mapped: OK</li>
        <li>review.ready: OK</li>
      </ul>
    </div>
  );
}
