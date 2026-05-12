interface Props {
  locale?: 'cs' | 'en';
}

const copy = {
  cs: {
    title: 'Soukromý brief převedený do bezpečného realizačního balíčku.',
    logAria: 'Log workflow',
    steps: [
      ['01', 'Příjem briefu', 'Rozsah, rizika a veřejně bezpečné podklady jsou oddělené.'],
      ['02', 'Sestavení plánu', 'Úkoly, akceptační kontroly a hranice odpovědnosti jsou definované.'],
      ['03', 'Ověření', 'Testy a screenshoty jsou připojené k předání.'],
      ['04', 'Předání', 'Čitelný výstup bez odhalení soukromých zdrojů.'],
    ],
  },
  en: {
    title: 'Private brief converted into a safe execution packet.',
    logAria: 'Workflow log',
    steps: [
      ['01', 'Brief intake', 'Scope, risk, and public-safe material separated.'],
      ['02', 'Plan build', 'Tasks, acceptance checks, and owner boundaries defined.'],
      ['03', 'Verification', 'Tests and screenshots attached to the handoff.'],
      ['04', 'Delivery', 'Readable output without private source exposure.'],
    ],
  },
};

export default function WorkflowPrototypePreview({ locale = 'en' }: Props) {
  const text = copy[locale];

  return (
    <div className="mini-site mini-site--workflow" data-demo-preview="workflow-prototype">
      <header className="mini-site__header">
        <p>WORKFLOW_PIPELINE_V1</p>
        <h2>{text.title}</h2>
      </header>
      <ol className="mini-pipeline">
        {text.steps.map(([number, title, detail]) => (
          <li key={number}>
            <span>{number}</span>
            <strong>{title}</strong>
            <small>{detail}</small>
          </li>
        ))}
      </ol>
      <div className="mini-log" aria-label={text.logAria}>
        <p>[09:12] brief.sanitized = true</p>
        <p>[09:14] prompt_pack.generated = true</p>
        <p>[09:19] checks.passed = 8</p>
      </div>
    </div>
  );
}
