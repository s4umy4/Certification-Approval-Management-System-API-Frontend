import { useState } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext.jsx';
import Field from '../components/Field.jsx';

export default function LoginPage() {
  const { user, login } = useAuth();
  const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [busy, setBusy] = useState(false);

  // Already logged in (or just logged in): go where the user wanted to go.
  if (user) return <Navigate to={location.state?.from || '/'} replace />;

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    const next = {};
    if (!form.email.trim()) next.email = 'Email is required';
    if (!form.password) next.password = 'Password is required';
    setErrors(next);
    setFormError('');
    if (Object.keys(next).length) return;

    setBusy(true);
    try {
      await login(form.email.trim(), form.password);
    } catch (err) {
      setErrors(err.errors || {});
      setFormError(err.message);
      setBusy(false);
    }
  }

  return (
    <div className="auth-wrap">
      <div className="card">
        <h1>Log in</h1>
        <p className="muted">Certification Approval Management System</p>
        {formError && <div className="form-error">{formError}</div>}
        <form onSubmit={submit} noValidate>
          <Field label="Email" error={errors.email}>
            <input name="email" type="email" value={form.email} onChange={change} autoComplete="username" />
          </Field>
          <Field label="Password" error={errors.password}>
            <input name="password" type="password" value={form.password} onChange={change} autoComplete="current-password" />
          </Field>
          <button className="btn" disabled={busy}>{busy ? 'Logging in…' : 'Log in'}</button>
        </form>
        <p className="small">No account? <Link to="/register">Register</Link></p>
      </div>
    </div>
  );
}
