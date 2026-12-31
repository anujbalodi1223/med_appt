import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext.jsx';

export default function Navbar() {
  const { user, setSession } = useApp();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const close = () => setOpen(false);

  // Logout: clears the saved token and user, then returns to the landing page.
  const handleLogout = () => {
    setSession(null);
    close();
    navigate('/');
  };

  return (
    <header className="navbar">
      <Link to="/" className="brand" onClick={close}>
        <img src="/favicon.svg" alt="" width="30" height="30" /> StayHealthy
      </Link>
      <button className="menu-toggle" aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen(!open)}>
        Menu
      </button>
      <nav id="nav-links" className={open ? 'nav-links open' : 'nav-links'} onClick={(e) => e.target.closest('a') && close()}>
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/appointments">Appointments</NavLink>
        <NavLink to="/instant-consultation">Instant Consultation</NavLink>
        {user ? (
          <>
            <NavLink to="/reviews">Reviews</NavLink>
            <NavLink to="/reports">Reports</NavLink>
            <NavLink to="/profile">Hi, {user.name.split(' ')[0]}</NavLink>
            <button className="btn btn-small" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <NavLink to="/login">Login</NavLink>
            <Link to="/signup" className="btn btn-small">Sign Up</Link>
          </>
        )}
      </nav>
    </header>
  );
}
