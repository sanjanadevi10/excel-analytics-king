import { useRef, useState } from 'react';
import api, { errMsg } from '../api';

export default function UploadFile({ onUploaded }) {
  const inputRef = useRef(null);
  const [file, setFile] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const send = async () => {
    if (!file) return setError('Choose an Excel file first');
    const fd = new FormData();
    fd.append('file', file);
    setBusy(true); setError('');
    try {
      const { data } = await api.post('/uploads', fd);
      onUploaded(data);
      setFile(null);
      inputRef.current.value = '';
    } catch (e) { setError(errMsg(e)); }
    finally { setBusy(false); }
  };

  return (
    <div className="card mx-auto max-w-xl text-center">
      <h2 className="text-xl font-bold">📤 Upload Excel File</h2>
      <p className="mb-4 text-sm text-slate-500">.xls or .xlsx, up to 5 MB</p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <input ref={inputRef} type="file" accept=".xls,.xlsx" className="text-sm" onChange={(e) => setFile(e.target.files[0])} />
        <button className="btn" onClick={send} disabled={busy}>{busy ? 'Uploading…' : 'Upload'}</button>
      </div>
      {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
    </div>
  );
}
