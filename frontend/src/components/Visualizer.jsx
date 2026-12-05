import { useRef, useState } from 'react';
import { jsPDF } from 'jspdf';
import api, { errMsg } from '../api';
import Chart2D from './Chart2D';
import Chart3D from './Chart3D';

const TYPES = [['bar', 'Bar (2D)'], ['line', 'Line (2D)'], ['pie', 'Pie (2D)'], ['scatter', 'Scatter (2D)'], ['column3d', 'Column (3D)']];

export default function Visualizer({ upload }) {
  const [x, setX] = useState(upload.headers[0] || '');
  const [y, setY] = useState(upload.headers[1] || upload.headers[0] || '');
  const [type, setType] = useState('bar');
  const [shown, setShown] = useState(null);
  const [msg, setMsg] = useState('');
  const [summary, setSummary] = useState(upload.summary || '');
  const canvasRef = useRef(null);

  const image = () => canvasRef.current.toDataURL('image/png');
  const png = () => {
    const a = document.createElement('a');
    a.href = image(); a.download = `${shown.y}-by-${shown.x}.png`; a.click();
  };
  const pdf = () => {
    const doc = new jsPDF({ orientation: 'landscape' });
    doc.text(`${upload.fileName}: ${shown.y} by ${shown.x}`, 14, 14);
    const w = doc.internal.pageSize.getWidth() - 28;
    const c = canvasRef.current;
    doc.addImage(image(), 'PNG', 14, 22, w, (c.height / c.width) * w);
    doc.save(`${shown.y}-by-${shown.x}.pdf`);
  };
  const save = async () => {
    try { await api.post(`/uploads/${upload._id}/analysis`, { xAxis: shown.x, yAxis: shown.y, chartType: shown.type }); setMsg('✅ Saved to Upload History'); }
    catch (e) { setMsg(errMsg(e)); }
  };
  const ai = async () => {
    setMsg('Generating summary…');
    try { setSummary((await api.post(`/uploads/${upload._id}/summary`)).data.summary); setMsg(''); }
    catch (e) { setMsg(errMsg(e)); }
  };

  const pick = (label, val, set) => (
    <label className="text-sm font-medium">{label}
      <select className="input mt-1" value={val} onChange={(e) => set(e.target.value)}>
        {upload.headers.map((h) => <option key={h}>{h}</option>)}
      </select>
    </label>
  );

  return (
    <div className="card space-y-4">
      <h2 className="text-xl font-bold">📊 Data Visualization</h2>
      <div className="grid gap-3 sm:grid-cols-4 sm:items-end">
        {pick('X axis', x, setX)}
        {pick('Y axis', y, setY)}
        <label className="text-sm font-medium">Chart type
          <select className="input mt-1" value={type} onChange={(e) => setType(e.target.value)}>
            {TYPES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </label>
        <button className="btn" onClick={() => { setShown({ x, y, type }); setMsg(''); }}>Generate Chart</button>
      </div>

      {shown && (
        <>
          <div className="rounded-xl border border-slate-200 bg-white p-3">
            {shown.type === 'column3d'
              ? <Chart3D key={`3d${shown.x}${shown.y}`} rows={upload.rows} x={shown.x} y={shown.y} canvasRef={canvasRef} />
              : <Chart2D key={`${shown.type}${shown.x}${shown.y}`} rows={upload.rows} x={shown.x} y={shown.y} type={shown.type} canvasRef={canvasRef} />}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button className="btn-blue" onClick={png}>⬇ Download PNG</button>
            <button className="btn-blue" onClick={pdf}>⬇ Download PDF</button>
            <button className="btn" onClick={save}>💾 Save to history</button>
            <button className="btn-ghost" onClick={ai}>✨ AI summary</button>
            {msg && <span className="text-sm text-slate-600">{msg}</span>}
          </div>
        </>
      )}
      {summary && <div className="whitespace-pre-wrap rounded-xl bg-sky-50 p-4 text-sm">{summary}</div>}
    </div>
  );
}
