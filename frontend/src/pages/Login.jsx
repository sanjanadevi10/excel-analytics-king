import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { authenticate } from '../store/authSlice';

export default function Login({ mode }) {
  const dispatch = useDispatch();
  const { user, loading, error } = useSelector((s) => s.auth);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  if (user) return <Navigate to="/dashboard" replace />;
  const isReg = mode === 'register';
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  return (
    <div className="card mx-auto mt-10 max-w-sm space-y-3">
      <h1 className="text-center text-2xl font-bold">{isReg ? '📝 Signup' : '🔐 Login'}</h1>
      {isReg && <input className="input" placeholder="Name" value={form.name} onChange={set('name')} />}
      <input className="input" type="email" placeholder="Email" value={form.email} onChange={set('email')} />
      <input className="input" type="password" placeholder="Password (min 6 characters)" value={form.password} onChange={set('password')} />
      {error && <p className="text-sm text-red-600">{error}</p>}
      <button className="btn w-full" disabled={loading} onClick={() => dispatch(authenticate({ mode, form }))}>
        {loading ? 'Please wait…' : isReg ? 'Signup' : 'Login'}
      </button>
      <p className="text-center text-sm text-slate-500">
        {isReg ? <>Have an account? <Link className="text-blue-600" to="/login">Login</Link></>
               : <>New here? <Link className="text-blue-600" to="/signup">Signup</Link></>}
      </p>
    </div>
  );
}
