import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getError } from '../../api/getError.js';
import { useApp } from '../../context/AppContext.jsx';

const empty = { role: '', name: '', email: '', phone: '', password: '' };

export default function Sign_Up() {
  const [form, setForm] = useState(empty);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const { setSession } = useApp();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // Calls the registration API and signs the new user in.
  const register = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(getError(data));
      setSession({ token: data.token, user: data.user });
      navigate('/appointments');
    } catch (err) {
      setError(err instanceof SyntaxError || err instanceof TypeError ? 'Could not reach the server. Try again.' : err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="form-page">
      <h1>Sign Up</h1>
      <p>Already a member? <Link to="/login">Login</Link></p>
      <form onSubmit={register}>
        <label htmlFor="role">Role</label>
        <select id="role" name="role" value={form.role} onChange={handleChange} required>
          <option value="" disabled>Select role</option>
          <option>Patient</option>
          <option>Doctor</option>
        </select>

        <label htmlFor="name">Name</label>
        <input id="name" name="name" value={form.name} onChange={handleChange} autoComplete="name" minLength={2} required />

        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" value={form.email} onChange={handleChange} autoComplete="email" required />

        <label htmlFor="phone">Phone</label>
        <input id="phone" name="phone" type="tel" value={form.phone} onChange={handleChange} autoComplete="tel-national"
          pattern="[0-9]{10}" title="10 digits" required />

        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" value={form.password} onChange={handleChange}
          autoComplete="new-password" minLength={8} aria-describedby="password-hint" required />
        <small id="password-hint">At least 8 characters</small>

        {error && <p className="error" role="alert">{error}</p>}
        <div className="row">
          <button className="btn" disabled={busy}>{busy ? 'Signing up…' : 'Sign Up'}</button>
          <button type="button" className="btn btn-outline" onClick={() => { setForm(empty); setError(''); }}>Reset</button>
        </div>
      </form>
    </section>
  );
}
