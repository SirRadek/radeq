interface Props {
  locale?: 'cs' | 'en';
}

const copy = {
  cs: {
    title: 'Vstupní řádky zkontrolované, filtrované a převedené do rozhodovacího pohledu.',
    headers: ['Zdroj', 'Stav', 'Výstup'],
    rows: [
      ['Formulářové leady', 'validováno', '12 kvalifikovaných'],
      ['Import tabulky', 'vyčištěno', '4 duplicity odstraněny'],
      ['Prioritní pohled', 'připraveno', 'přiřazen vlastník'],
    ],
  },
  en: {
    title: 'Intake rows checked, filtered, and converted into a decision view.',
    headers: ['Source', 'Status', 'Output'],
    rows: [
      ['Form leads', 'validated', '12 qualified'],
      ['Sheet import', 'cleaned', '4 duplicates removed'],
      ['Priority view', 'ready', 'owner assigned'],
    ],
  },
};

export default function DataProcessingPreview({ locale = 'en' }: Props) {
  const text = copy[locale];

  return (
    <div className="mini-site mini-site--data" data-demo-preview="data-processing">
      <header className="mini-site__header">
        <p>DATA_FILTER_V1</p>
        <h2>{text.title}</h2>
      </header>
      <table className="mini-table">
        <thead>
          <tr>
            {text.headers.map((header) => (
              <th key={header}>{header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {text.rows.map(([source, status, output]) => (
            <tr key={source}>
              <td>{source}</td>
              <td>{status}</td>
              <td>{output}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <ul className="mini-checks">
        <li>required.fields: OK</li>
        <li>duplicate.scan: OK</li>
      </ul>
    </div>
  );
}
