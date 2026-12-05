import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import api, { errMsg } from '../api';
import UploadFile from '../components/UploadFile';
import DataTable from '../components/DataTable';
import Visualizer from '../components/Visualizer';

export default function Dashboard() {
  const { id } = useParams();
  const user = useSelector((s) => s.auth.user);
  const [upload, setUpload] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    setUpload(null);
    if (id) api.get(`/uploads/${id}`).then((r) => setUpload(r.data)).catch((e) => setError(errMsg(e)));
  }, [id]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link className="btn-blue" to="/">← Go back to Home</Link>
        <h1 className="text-2xl font-bold">Welcome {user.name}! Dashboard</h1>
        <span />
      </div>
      <UploadFile onUploaded={setUpload} />
      {error && <p className="text-center text-sm text-red-600">{error}</p>}
      {upload && (
        <>
          <p className="text-center text-sm text-slate-500">Current file: <b>{upload.fileName}</b></p>
          <DataTable headers={upload.headers} rows={upload.rows} />
          <Visualizer key={upload._id} upload={upload} />
        </>
      )}
    </div>
  );
}
