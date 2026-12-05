import { useEffect, useState } from 'react';
import api, { errMsg } from '../api';

export default function Admin() {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [error, setError] = useState('');

  const load = async () => {
    try {
      const [s, u] = await Promise.all([api.get('/admin/stats'), api.get('/admin/users')]);
      setStats(s.data); setUsers(u.data);
    } catch (e) { setError(errMsg(e)); }
  };
  useEffect(() => { load(); }, []);

  const block = async (id) => { await api.patch(`/admin/users/${id}/block`); load(); };
  const remove = async (id) => { if (confirm('Delete this user and all their uploads?')) { await api.delete(`/admin/users/${id}`); load(); } };

  return (
    <div className="space-y-6">
      {error && <p className="text-sm text-red-600">{error}</p>}
      {stats && (
        <div className="grid gap-3 sm:grid-cols-4">
          {[['Users', stats.users], ['Uploads', stats.uploads], ['Rows stored', stats.totalRows], ['Storage (MB)', (stats.totalBytes / 1048576).toFixed(2)]].map(([k, v]) => (
            <div key={k} className="card"><div className="text-sm text-slate-500">{k}</div><div className="text-2xl font-semibold">{v}</div></div>
          ))}
        </div>
      )}
      <div className="card overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="text-slate-500"><tr><th className="py-2">Name</th><th>Email</th><th>Role</th><th>Uploads</th><th>Status</th><th /></tr></thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id} className="border-t">
                <td className="py-2">{u.name}</td><td>{u.email}</td><td>{u.role}</td><td>{u.uploadCount}</td>
                <td>{u.isBlocked ? 'Blocked' : 'Active'}</td>
                <td className="space-x-2 text-right">
                  {u.role !== 'admin' && <>
                    <button className="btn-ghost" onClick={() => block(u._id)}>{u.isBlocked ? 'Unblock' : 'Block'}</button>
                    <button className="btn-ghost" onClick={() => remove(u._id)}>Delete</button>
                  </>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
