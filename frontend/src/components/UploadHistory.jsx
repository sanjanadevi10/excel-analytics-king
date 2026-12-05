import { Link } from 'react-router-dom';

export default function UploadHistory({ uploads, onDelete }) {
  if (uploads.length === 0) return <div className="card text-center text-slate-500">No uploads yet. Go to the dashboard and upload an Excel file.</div>;
  return (
    <div className="card overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="bg-teal-600 text-white">
            {['File', 'Rows', 'Charts saved', 'Uploaded', ''].map((h) => <th key={h} className="px-3 py-2">{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {uploads.map((u, i) => (
            <tr key={u._id} className={i % 2 ? 'bg-sky-50' : 'bg-white'}>
              <td className="px-3 py-2 font-medium">{u.fileName}</td>
              <td className="px-3">{u.rowCount}</td>
              <td className="px-3">{u.analyses.length}</td>
              <td className="px-3">{new Date(u.createdAt).toLocaleString()}</td>
              <td className="space-x-2 px-3 text-right">
                <Link className="btn-blue" to={`/dashboard/${u._id}`}>Open</Link>
                <button className="btn-red" onClick={() => onDelete(u._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
