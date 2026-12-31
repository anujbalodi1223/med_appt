import { useState } from 'react';

const slots = ['09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'];

const pad = (n) => String(n).padStart(2, '0');
function tomorrow() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

// Appointment booking form: Name, Phone Number, Date and Time.
export default function AppointmentForm({ onSubmit }) {
  const [form, setForm] = useState({ name: '', phone: '', date: '', time: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      await onSubmit(form);
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="appt-name">Name</label>
      <input id="appt-name" name="name" value={form.name} onChange={handleChange} minLength={2} required />

      <label htmlFor="appt-phone">Phone Number</label>
      <input id="appt-phone" name="phone" type="tel" value={form.phone} onChange={handleChange} pattern="[0-9]{10}" title="10 digits" required />

      <label htmlFor="appt-date">Date of Appointment</label>
      <input id="appt-date" name="date" type="date" min={tomorrow()} value={form.date} onChange={handleChange} required />

      <label htmlFor="appt-time">Time</label>
      <select id="appt-time" name="time" value={form.time} onChange={handleChange} required>
        <option value="" disabled>Select a time slot</option>
        {slots.map((s) => <option key={s}>{s}</option>)}
      </select>

      {error && <p className="error" role="alert">{error}</p>}
      <button className="btn" disabled={busy}>{busy ? 'Booking…' : 'Book Now'}</button>
    </form>
  );
}
