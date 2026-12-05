export default function DataTable({ headers, rows, limit = 10 }) {
  return (
    <div className="card">
      <h2 className="mb-3 font-bold">📋 Data preview <span className="text-sm font-normal text-slate-500">(showing {Math.min(limit, rows.length)} of {rows.length} rows)</span></h2>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="bg-teal-600 text-white">{headers.map((h) => <th key={h} className="border border-teal-700 px-3 py-2">{h}</th>)}</tr>
          </thead>
          <tbody>
            {rows.slice(0, limit).map((r, i) => (
              <tr key={i} className={i % 2 ? 'bg-sky-50' : 'bg-white'}>
                {headers.map((h) => <td key={h} className="border border-slate-200 px-3 py-1.5">{String(r[h] ?? '')}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
