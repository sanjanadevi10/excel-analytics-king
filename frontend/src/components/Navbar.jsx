import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../store/authSlice';

export default function Navbar() {
  const user = useSelector((s) => s.auth.user);
  const dispatch = useDispatch();
  const nav = useNavigate();
  return (
    <header className="border-b border-sky-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-3">
        <Link to="/" className="font-bold text-slate-700">🏠 Home</Link>
        <nav className="flex flex-wrap items-center gap-2">
          {user ? (
            <>
              {user.role === 'admin' && <Link className="btn-dark" to="/admin">Admin</Link>}
              <Link className="btn-blue" to="/history">Upload History</Link>
              <button className="btn-red" onClick={() => { dispatch(logout()); nav('/'); }}>Logout</button>
            </>
          ) : (
            <>
              <Link className="btn-dark" to="/login">Login</Link>
              <Link className="btn-blue" to="/signup">Signup</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
