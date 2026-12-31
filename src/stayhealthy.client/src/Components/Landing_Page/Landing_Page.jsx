import { Link } from 'react-router-dom';

const services = [
  { to: '/appointments', title: 'Book an appointment', text: 'Search by speciality, then pick the date and time that suit you.' },
  { to: '/instant-consultation', title: 'Consult right now', text: 'Share your name and phone number, and a doctor calls you back.' },
  { to: '/reports', title: 'Read your reports', text: 'View or download your patient report and prescription as a PDF.' },
];

export default function Landing_Page() {
  return (
    <>
      <section className="hero">
        <h1>StayHealthy</h1>
        <p className="tagline">Your health, our priority.</p>
        <p>Find a doctor you trust, book a visit in a minute and keep your medical reports in one place.</p>
        <div className="row">
          <Link to="/appointments" className="btn btn-accent">Find a doctor</Link>
          <Link to="/signup" className="btn btn-outline">Create an account</Link>
        </div>
      </section>
      <section className="page">
        <h2>What you can do here</h2>
        <div className="services">
          {services.map((s) => (
            <Link key={s.to} to={s.to} className="service">
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
