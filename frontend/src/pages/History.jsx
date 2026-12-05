import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api, { errMsg } from '../api';
import UploadHistory from '../components/UploadHistory';

export default function History() {
  const [uploads, setUploads] = useState([]);
  const [error, setError] = useState('');
  const load = () => api.get('/uploads').then((r) => setUploads(r.data)).catch((e) => setError(errMsg(e)));
  useEffect(() => { load(); }, []);

  const remove = async (id) => {
    if (!confirm('Delete this upload and its history?')) return;
    await api.delete(`/uploads/${id}`);
    load();
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link className="btn-blue" to="/dashboard">← Back to Dashboard</Link>
        <h1 className="text-2xl font-bold">🕘 Upload History</h1>
        <span />
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <UploadHistory uploads={uploads} onDelete={remove} />
    </div>
  );
}
