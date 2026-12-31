import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getError } from '../../api/getError.js';
import { useApp } from '../../context/AppContext.jsx';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const { setSession } = useApp();
  const navigate = useNavigate();

  // Calls the login API and stores the returned token.
  const login = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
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
      <h1>Login</h1>
      <p>New here? <Link to="/signup">Sign Up</Link></p>
      <form onSubmit={login}>
        <label htmlFor="email">Email</label>
        <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required />

        <label htmlFor="password">Password</label>
        <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password" required />

        {error && <p className="error" role="alert">{error}</p>}
        <div className="row">
          <button className="btn" disabled={busy}>{busy ? 'Logging in…' : 'Login'}</button>
          <button type="button" className="btn btn-outline" onClick={() => { setEmail(''); setPassword(''); setError(''); }}>Reset</button>
        </div>
      </form>
    </section>
  );
}
