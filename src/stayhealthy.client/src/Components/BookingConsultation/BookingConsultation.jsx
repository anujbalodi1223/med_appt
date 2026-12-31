import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import DoctorCard from '../DoctorCard/DoctorCard.jsx';
import FindDoctorSearch from './FindDoctorSearch.jsx';

export default function BookingConsultation() {
  const [doctors, setDoctors] = useState([]);
  const [status, setStatus] = useState('loading');
  const [params] = useSearchParams();

  useEffect(() => {
    fetch('/api/doctors')
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((list) => { setDoctors(list); setStatus('ready'); })
      .catch(() => setStatus('error'));
  }, []);

  // The search text comes from the URL. It matches speciality, doctor name or city.
  const term = (params.get('speciality') ?? '').trim().toLowerCase();
  const results = doctors.filter((d) => `${d.name} ${d.speciality} ${d.city}`.toLowerCase().includes(term));

  return (
    <section className="page">
      <h1>Book an appointment</h1>
      {status === 'ready' && <FindDoctorSearch doctors={doctors} />}
      {status === 'loading' && <p>Loading doctors…</p>}
      {status === 'error' && <p className="error" role="alert">Could not load doctors. Check that the server is running, then refresh.</p>}
      {status === 'ready' && results.length === 0 && <p>No doctors match that search. Try a speciality such as Dentist.</p>}
      <div className="doctor-grid">
        {results.map((d) => <DoctorCard key={d.id} doctor={d} />)}
      </div>
    </section>
  );
}
