export default function Comparison({ heading, columnA, columnB, rows }) {
  // On a phone the table is stacked, so each cell shows its own column name.
  const cellLabel = 'mr-2 font-bold text-night md:hidden';

  return (
    <section className="wrap section">
      <h2 id="comparison" className="max-w-2xl">
        {heading}
      </h2>
      {/* The roles look redundant, but some browsers drop them once CSS stacks a table. */}
      <table role="table" aria-labelledby="comparison" className="compare mt-10 w-full text-left">
        <thead role="rowgroup">
          <tr role="row" className="border-b-2 border-night align-bottom">
            <td className="w-1/3" />
            <th role="columnheader" scope="col" className="py-3 pr-8 font-bold">
              {columnA}
            </th>
            <th role="columnheader" scope="col" className="py-3 font-bold">
              {columnB}
            </th>
          </tr>
        </thead>
        <tbody role="rowgroup">
          {rows.map((row) => (
            <tr key={row._key} role="row" className="border-b border-mist align-top max-md:py-5">
              <th role="rowheader" scope="row" className="pr-8 font-bold md:py-5">
                {row.label}
              </th>
              <td role="cell" className="pr-8 text-slate max-md:mt-2 md:py-5">
                <span className={cellLabel}>{columnA}:</span>
                {row.a}
              </td>
              <td role="cell" className="max-md:mt-1 md:py-5">
                <span className={cellLabel}>{columnB}:</span>
                {row.b}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
