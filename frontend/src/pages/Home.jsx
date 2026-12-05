import { Link } from 'react-router-dom';

const cards = [
  ['📤', 'Upload', 'Add an Excel file', '/dashboard'],
  ['📊', 'Visualize', 'Make 2D and 3D charts', '/dashboard'],
  ['🔍', 'Analyze', 'Open saved files', '/history'],
];

export default function Home() {
  return (
    <div className="py-12 text-center">
      <h1 className="text-4xl font-extrabold text-slate-700">Welcome to <span className="text-teal-600">Excel Analytics King</span> 📒</h1>
      <p className="mt-2 text-slate-500">Upload data, visualize, analyze.</p>
      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
        {cards.map(([icon, title, text, to]) => (
          <Link key={title} to={to} className="card transition hover:-translate-y-1 hover:shadow-xl">
            <div className="text-4xl">{icon}</div>
            <div className="mt-2 text-lg font-bold">{title}</div>
            <div className="text-sm text-slate-500">{text}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
