import { useState } from 'react';

// Search box for the Appointment Booking page. Filters by speciality, doctor name or city.
export default function FindDoctorSearch({ doctors, onSearch }) {
  const [query, setQuery] = useState('');
  const specialities = [...new Set(doctors.map((d) => d.speciality))].sort();

  const search = (value) => {
    setQuery(value);
    const term = value.trim().toLowerCase();
    onSearch(doctors.filter((d) => `${d.name} ${d.speciality} ${d.city}`.toLowerCase().includes(term)));
  };

  return (
    <form className="search" role="search" onSubmit={(e) => e.preventDefault()}>
      <label htmlFor="doctor-search">Search doctors</label>
      <input id="doctor-search" type="search" value={query} onChange={(e) => search(e.target.value)}
        placeholder="Speciality, doctor name or city" autoComplete="off" />
      <div className="chips">
        {specialities.map((s) => (
          <button key={s} type="button" className="chip" aria-pressed={query === s} onClick={() => search(query === s ? '' : s)}>
            {s}
          </button>
        ))}
      </div>
    </form>
  );
}
