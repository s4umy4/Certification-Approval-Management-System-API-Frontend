import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { auth } from '../api/endpoints.js';
import { useAuth } from '../auth/AuthContext.jsx';
import Field from '../components/Field.jsx';
import { useToast } from '../components/Toast.jsx';

export default function RegisterPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'APPLICANT' });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to="/" replace />;

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // Same rules as RegisterRequestDto on the server; the server still re-checks everything.
  function validate() {
    const next = {};
    if (!form.name.trim()) next.name = 'Name is required';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email';
    if (form.password.length < 6) next.password = 'Password must be at least 6 characters';
    return next;
  }

  async function submit(e) {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    setFormError('');
    if (Object.keys(next).length) return;

    setBusy(true);
    try {
      await auth.register({ ...form, name: form.name.trim(), email: form.email.trim() });
      toast.show('Registration successful. Please log in.');
      navigate('/login', { replace: true });
    } catch (err) {
      setErrors(err.errors || {});
      setFormError(err.message);
      setBusy(false);
    }
  }

  return (
    <div className="auth-wrap">
      <div className="card">
        <h1>Register</h1>
        {formError && <div className="form-error">{formError}</div>}
        <form onSubmit={submit} noValidate>
          <Field label="Full name" error={errors.name}>
            <input name="name" value={form.name} onChange={change} />
          </Field>
          <Field label="Email" error={errors.email}>
            <input name="email" type="email" value={form.email} onChange={change} />
          </Field>
          <Field label="Password" error={errors.password} hint="At least 6 characters">
            <input name="password" type="password" value={form.password} onChange={change} autoComplete="new-password" />
          </Field>
          <Field label="I am registering as" error={errors.role}>
            <select name="role" value={form.role} onChange={change}>
              <option value="APPLICANT">Applicant (submits certifications)</option>
              <option value="VERIFIER">Verifier (verifies or rejects)</option>
            </select>
          </Field>
          <button className="btn" disabled={busy}>{busy ? 'Creating account…' : 'Create account'}</button>
        </form>
        <p className="small">Already registered? <Link to="/login">Log in</Link></p>
      </div>
    </div>
  );
}
