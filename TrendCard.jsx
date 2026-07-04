export default function DataTable({ columns, rows, maxHeight = 420, totalRow }) {
  return (
    <div className="overflow-auto rounded-[var(--radius)] border border-border-soft" style={{ maxHeight }}>
      <table className="w-full text-sm border-collapse">
        <thead className="sticky top-0 bg-surface-2">
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                className={`px-3 py-2 text-[11px] uppercase tracking-[0.5px] text-text-muted font-medium
                  ${col.align === 'right' ? 'text-right' : 'text-left'}`}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={row.id ?? i} className="border-t border-border-soft/50 hover:bg-surface-2/60 transition-colors">
              {columns.map((col) => (
                <td
                  key={col.key}
                  className={`px-3 py-2 ${col.align === 'right' ? 'text-right font-mono text-text-secondary' : 'text-text-primary'}`}
                >
                  {col.render ? col.render(row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
          {totalRow && (
            <tr className="border-t border-border-soft bg-surface-2/80 font-medium">
              {columns.map((col) => (
                <td
                  key={col.key}
                  className={`px-3 py-2 ${col.align === 'right' ? 'text-right font-mono' : ''}`}
                >
                  {col.renderTotal ? col.renderTotal(totalRow) : totalRow[col.key]}
                </td>
              ))}
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
