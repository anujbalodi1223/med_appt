import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext.jsx';
import Modal from '../Modal/Modal.jsx';
import AppointmentForm from '../AppointmentForm/AppointmentForm.jsx';
import AppointmentFormIC from '../AppointmentFormIC/AppointmentFormIC.jsx';

export default function DoctorCard({ doctor, type = 'booking' }) {
  const { user, api, appointments, setAppointments } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  const instant = type === 'instant';
  const Form = instant ? AppointmentFormIC : AppointmentForm;
  const appointment = appointments.find((a) => a.doctorId === doctor.id && a.type === type);

  const openForm = () => (user ? setShowForm(true) : navigate('/login'));

  const handleBook = async (details) => {
    const created = await api('/api/appointments', 'POST', { ...details, doctorId: doctor.id, type });
    setAppointments((list) => [...list, created]);
    setShowForm(false);
  };

  // Cancel: deletes the appointment on the server, then removes it from the
  // shared list, which also clears the notification.
  const handleCancel = async () => {
    setError('');
    setBusy(true);
    try {
      await api(`/api/appointments/${appointment.id}`, 'DELETE');
      setAppointments((list) => list.filter((a) => a.id !== appointment.id));
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const initials = doctor.name.replace('Dr. ', '').split(' ').map((n) => n[0]).join('');

  return (
    <article className="doctor-card">
      <div className="doctor-head">
        <span className="avatar" aria-hidden="true">{initials}</span>
        <div>
          <h3>{doctor.name}</h3>
          <p>{doctor.speciality}, {doctor.city}</p>
        </div>
      </div>
      <p>{doctor.experience} years of experience. Rated {doctor.rating} out of 5.</p>

      {appointment ? (
        <>
          <p className="booked">
            {instant ? 'Consultation requested' : `Booked for ${appointment.date} at ${appointment.time}`}
          </p>
          <button className="btn btn-danger" onClick={handleCancel} disabled={busy}>
            {busy ? 'Cancelling…' : 'Cancel Appointment'}
          </button>
        </>
      ) : (
        <button className="btn" onClick={openForm}>{instant ? 'Consult Now' : 'Book Appointment'}</button>
      )}
      {error && <p className="error" role="alert">{error}</p>}

      {showForm && (
        <Modal title={`${instant ? 'Consult' : 'Book'} ${doctor.name}`} onClose={() => setShowForm(false)}>
          <Form onSubmit={handleBook} />
        </Modal>
      )}
    </article>
  );
}
