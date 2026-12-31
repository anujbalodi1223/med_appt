import { useEffect, useState } from 'react';
import { useNavigate, useNavigationType, useSearchParams } from 'react-router-dom';

// Search box for the Appointment Booking page.
// Every search navigates to the results route: /appointments/search?speciality=Dentist
export default function FindDoctorSearch({ doctors }) {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const speciality = params.get('speciality') ?? '';
  const [query, setQuery] = useState(speciality);
  const specialities = [...new Set(doctors.map((d) => d.speciality))].sort();

  // Keep the box in step with the URL when the user presses Back or Forward.
  const navigationType = useNavigationType();
  useEffect(() => {
    if (navigationType === 'POP') setQuery(speciality);
  }, [navigationType, speciality]);

  const searchDoctors = (value, replace = false) => {
    setQuery(value);
    navigate(value ? `/appointments/search?speciality=${encodeURIComponent(value)}` : '/appointments', { replace });
  };

  return (
    <form className="search" role="search" onSubmit={(e) => e.preventDefault()}>
      <label htmlFor="doctor-search">Search doctors</label>
      <input id="doctor-search" type="search" value={query} onChange={(e) => searchDoctors(e.target.value, true)}
        placeholder="Speciality, doctor name or city" autoComplete="off" />
      <div className="chips">
        {specialities.map((name) => (
          <button key={name} type="button" className="chip" aria-pressed={speciality === name}
            onClick={() => searchDoctors(speciality === name ? '' : name)}>
            {name}
          </button>
        ))}
      </div>
    </form>
  );
}
