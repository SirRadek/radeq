interface Props {
  locale?: 'cs' | 'en';
}

const copy = {
  cs: {
    title: 'Menší opravy, health check a čitelný předávací zápis.',
    patchTitle: 'Fronta oprav',
    patchText: '3 menší opravy spojené do jednoho ověřeného vydání.',
    healthTitle: 'Kontrola zdraví',
    healthText: 'Formuláře, rychlost, zálohy a základní bezpečnost prošly kontrolou.',
    checks: ['content.update: nasazeno', 'form.submit: ověřeno', 'backup.snapshot: čerstvý'],
  },
  en: {
    title: 'Small fixes, health checks, and a readable handoff note.',
    patchTitle: 'Patch queue',
    patchText: '3 small fixes grouped into one verified release.',
    healthTitle: 'Health check',
    healthText: 'Forms, speed, backups, and basic security reviewed.',
    checks: ['content.update: shipped', 'form.submit: verified', 'backup.snapshot: fresh'],
  },
};

export default function MaintenancePreview({ locale = 'en' }: Props) {
  const text = copy[locale];

  return (
    <div className="mini-site mini-site--maintenance" data-demo-preview="maintenance">
      <header className="mini-site__header">
        <p>CARE_QUEUE_V1</p>
        <h2>{text.title}</h2>
      </header>
      <div className="mini-status-grid">
        <article>
          <strong>{text.patchTitle}</strong>
          <p>{text.patchText}</p>
        </article>
        <article>
          <strong>{text.healthTitle}</strong>
          <p>{text.healthText}</p>
        </article>
      </div>
      <ul className="mini-checks">
        {text.checks.map((check) => (
          <li key={check}>{check}</li>
        ))}
      </ul>
    </div>
  );
}
