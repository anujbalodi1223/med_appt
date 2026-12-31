import { useEffect, useState } from 'react';
import DoctorCard from '../DoctorCard/DoctorCard.jsx';
import FindDoctorSearch from './FindDoctorSearch.jsx';

export default function BookingConsultation() {
  const [doctors, setDoctors] = useState([]);
  const [results, setResults] = useState([]);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    fetch('/api/doctors')
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((list) => { setDoctors(list); setResults(list); setStatus('ready'); })
      .catch(() => setStatus('error'));
  }, []);

  return (
    <section className="page">
      <h1>Book an appointment</h1>
      {status === 'ready' && <FindDoctorSearch doctors={doctors} onSearch={setResults} />}
      {status === 'loading' && <p>Loading doctors…</p>}
      {status === 'error' && <p className="error" role="alert">Could not load doctors. Check that the server is running, then refresh.</p>}
      {status === 'ready' && results.length === 0 && <p>No doctors match that search. Try a speciality such as Dentist.</p>}
      <div className="doctor-grid">
        {results.map((d) => <DoctorCard key={d.id} doctor={d} />)}
      </div>
    </section>
  );
}
