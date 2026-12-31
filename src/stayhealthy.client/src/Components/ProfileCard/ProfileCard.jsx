import { useState } from 'react';
import { useApp } from '../../context/AppContext.jsx';

export default function ProfileCard() {
  const { user, token, setSession, api } = useApp();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const startEdit = () => {
    setForm({ name: user.name, phone: user.phone });
    setMessage('');
    setError('');
    setEditing(true);
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const updated = await api('/api/auth/user', 'PUT', form);
      setSession({ token, user: updated });
      setEditing(false);
      setMessage('Profile updated.');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="form-page">
      <h1>Your profile</h1>
      {editing ? (
        <form onSubmit={handleSubmit}>
          <label htmlFor="profile-email">Email</label>
          <input id="profile-email" value={user.email} disabled />

          <label htmlFor="profile-name">Name</label>
          <input id="profile-name" name="name" value={form.name} onChange={handleChange} minLength={2} required />

          <label htmlFor="profile-phone">Phone</label>
          <input id="profile-phone" name="phone" type="tel" value={form.phone} onChange={handleChange} pattern="[0-9]{10}" title="10 digits" required />

          {error && <p className="error" role="alert">{error}</p>}
          <div className="row">
            <button className="btn">Save</button>
            <button type="button" className="btn btn-outline" onClick={() => setEditing(false)}>Cancel</button>
          </div>
        </form>
      ) : (
        <div className="profile-card">
          <h2>Welcome, {user.name}</h2>
          <dl>
            <dt>Role</dt><dd>{user.role}</dd>
            <dt>Email</dt><dd>{user.email}</dd>
            <dt>Phone</dt><dd>{user.phone}</dd>
          </dl>
          {message && <p role="status">{message}</p>}
          <button className="btn" onClick={startEdit}>Edit</button>
        </div>
      )}
    </section>
  );
}
