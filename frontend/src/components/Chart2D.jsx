import { useEffect, useRef } from 'react';
import { Chart, registerables } from 'chart.js';
Chart.register(...registerables);

const COLORS = ['#2563eb', '#0d9488', '#f59e0b', '#dc2626', '#7c3aed', '#16a34a', '#db2777', '#0891b2'];
const whiteBg = { id: 'whiteBg', beforeDraw(c) { const g = c.ctx; g.save(); g.globalCompositeOperation = 'destination-over'; g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.restore(); } };

// Sums Y per X category (bar, line, pie); raw points for scatter
export function buildData(rows, x, y, type) {
  if (type === 'scatter') {
    return { datasets: [{ label: `${y} vs ${x}`, backgroundColor: COLORS[0], pointRadius: 5,
      data: rows.map((r) => ({ x: Number(r[x]), y: Number(r[y]) })).filter((p) => !isNaN(p.x) && !isNaN(p.y)) }] };
  }
  const totals = new Map();
  rows.forEach((r) => {
    const v = Number(r[y]);
    if (isNaN(v)) return;
    const k = String(r[x] ?? '');
    totals.set(k, (totals.get(k) || 0) + v);
  });
  const labels = [...totals.keys()].slice(0, 50);
  const data = labels.map((l) => totals.get(l));
  const colors = type === 'pie' ? labels.map((_, i) => COLORS[i % COLORS.length]) : labels.map((_, i) => COLORS[i % COLORS.length]);
  return { labels, datasets: [{ label: y, data, backgroundColor: type === 'line' ? COLORS[0] : colors, borderColor: COLORS[0], tension: 0.25 }] };
}

export default function Chart2D({ rows, x, y, type, canvasRef }) {
  const inner = useRef(null);
  const ref = canvasRef || inner;
  useEffect(() => {
    const axis = (text) => ({ title: { display: true, text, color: '#0f172a', font: { size: 14, weight: 'bold' } } });
    const chart = new Chart(ref.current, {
      type, data: buildData(rows, x, y, type), plugins: [whiteBg],
      options: {
        responsive: true, animation: false,
        plugins: { legend: { display: type === 'pie' }, title: { display: true, text: `${y} by ${x}`, font: { size: 16 } } },
        scales: type === 'pie' ? {} : { x: axis(x), y: { ...axis(y), beginAtZero: type !== 'scatter' } },
      },
    });
    return () => chart.destroy();
  }, [rows, x, y, type]);
  return <canvas ref={ref} />;
}
