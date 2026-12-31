import { useState } from 'react';
import { useApp } from '../../context/AppContext.jsx';

// Shows the latest appointment on every page. It disappears when the
// appointment is cancelled, when the user logs out, or when dismissed.
export default function Notification() {
  const { user, appointments } = useApp();
  const [dismissedId, setDismissedId] = useState(null);
  const latest = appointments.at(-1);

  if (!user || !latest || latest.id === dismissedId) return null;

  return (
    <aside className="notification" role="status">
      <h3>Appointment details</h3>
      <p><strong>{latest.doctorName}</strong>, {latest.speciality}</p>
      <p>Patient: {latest.name}</p>
      <p>Phone: {latest.phone}</p>
      <p>{latest.type === 'instant' ? 'Instant consultation' : `${latest.date} at ${latest.time}`}</p>
      <button className="btn-quiet" onClick={() => setDismissedId(latest.id)}>Dismiss</button>
    </aside>
  );
}
