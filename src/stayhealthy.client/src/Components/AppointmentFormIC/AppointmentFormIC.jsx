import { useState } from 'react';

// Instant consultation form: only Name and Phone Number.
export default function AppointmentFormIC({ onSubmit }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      await onSubmit({ name, phone });
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="ic-name">Name</label>
      <input id="ic-name" value={name} onChange={(e) => setName(e.target.value)} minLength={2} required />

      <label htmlFor="ic-phone">Phone Number</label>
      <input id="ic-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} pattern="[0-9]{10}" title="10 digits" required />

      {error && <p className="error" role="alert">{error}</p>}
      <button className="btn" disabled={busy}>{busy ? 'Requesting…' : 'Request Consultation'}</button>
    </form>
  );
}
