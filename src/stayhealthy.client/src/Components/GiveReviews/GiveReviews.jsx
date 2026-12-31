import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext.jsx';
import Modal from '../Modal/Modal.jsx';

function ReviewForm({ onSubmit }) {
  const [form, setForm] = useState({ name: '', review: '', rating: 0 });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.rating) return setError('Choose a rating from 1 to 5.');
    setError('');
    setSubmitted(true); // disables the whole form as soon as it is submitted
    try {
      await onSubmit(form);
    } catch (err) {
      setError(err.message);
      setSubmitted(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <fieldset disabled={submitted}>
        <label htmlFor="review-name">Name</label>
        <input id="review-name" name="name" value={form.name} onChange={handleChange} required />

        <label htmlFor="review-text">Review</label>
        <textarea id="review-text" name="review" rows="4" value={form.review} onChange={handleChange} required />

        <span id="rating-label" className="label">Rating</span>
        <div className="stars" role="group" aria-labelledby="rating-label">
          {[1, 2, 3, 4, 5].map((n) => (
            <button key={n} type="button" className={n <= form.rating ? 'star on' : 'star'} aria-pressed={n === form.rating}
              aria-label={`${n} out of 5`} onClick={() => setForm({ ...form, rating: n })}>★</button>
          ))}
        </div>

        {error && <p className="error" role="alert">{error}</p>}
        <button className="btn">{submitted ? 'Submitting…' : 'Submit'}</button>
      </fieldset>
    </form>
  );
}

export default function GiveReviews() {
  const { api, appointments, setAppointments } = useApp();
  const [active, setActive] = useState(null);

  const submitReview = async (review) => {
    const updated = await api(`/api/appointments/${active.id}/review`, 'POST', review);
    setAppointments((list) => list.map((a) => (a.id === updated.id ? updated : a)));
    setActive(null);
  };

  return (
    <section className="page">
      <h1>Reviews</h1>
      {appointments.length === 0 ? (
        <p>You can review a doctor after booking. <Link to="/appointments">Book an appointment</Link></p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>No.</th><th>Doctor</th><th>Speciality</th><th>Provide feedback</th><th>Review given</th></tr>
            </thead>
            <tbody>
              {appointments.map((a, i) => (
                <tr key={a.id}>
                  <td>{i + 1}</td>
                  <td>{a.doctorName}</td>
                  <td>{a.speciality}</td>
                  <td>
                    {/* Disabled once a review has been submitted for this appointment. */}
                    <button className="btn btn-small" disabled={Boolean(a.review)} onClick={() => setActive(a)}>
                      {a.review ? 'Submitted' : 'Give review'}
                    </button>
                  </td>
                  <td>{a.review ? `${a.review.rating}/5: ${a.review.review}` : 'Not yet'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {active && (
        <Modal title={`Review ${active.doctorName}`} onClose={() => setActive(null)}>
          <ReviewForm onSubmit={submitReview} />
        </Modal>
      )}
    </section>
  );
}
