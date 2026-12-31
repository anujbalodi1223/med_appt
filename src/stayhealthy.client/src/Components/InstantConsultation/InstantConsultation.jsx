import { useEffect, useState } from 'react';
import DoctorCard from '../DoctorCard/DoctorCard.jsx';

export default function InstantConsultation() {
  const [doctors, setDoctors] = useState([]);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch('/api/doctors')
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((list) => setDoctors(list.filter((d) => d.speciality === 'General Physician')))
      .catch(() => setError(true));
  }, []);

  return (
    <section className="page">
      <h1>Instant consultation</h1>
      <p>These general physicians take calls without a booked slot.</p>
      {error && <p className="error" role="alert">Could not load doctors. Check that the server is running, then refresh.</p>}
      <div className="doctor-grid">
        {doctors.map((d) => <DoctorCard key={d.id} doctor={d} type="instant" />)}
      </div>
    </section>
  );
}
