import { Navigate, Route, Routes } from 'react-router-dom';
import { useApp } from './context/AppContext.jsx';
import Navbar from './Components/Navbar/Navbar.jsx';
import Notification from './Components/Notification/Notification.jsx';
import Landing_Page from './Components/Landing_Page/Landing_Page.jsx';
import Sign_Up from './Components/Sign_Up/Sign_Up.jsx';
import Login from './Components/Login/Login.jsx';
import BookingConsultation from './Components/BookingConsultation/BookingConsultation.jsx';
import InstantConsultation from './Components/InstantConsultation/InstantConsultation.jsx';
import GiveReviews from './Components/GiveReviews/GiveReviews.jsx';
import ProfileCard from './Components/ProfileCard/ProfileCard.jsx';
import ReportsLayout from './Components/ReportsLayout/ReportsLayout.jsx';

// Pages that need a signed-in user.
function Private({ children }) {
  const { user } = useApp();
  return user ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Landing_Page />} />
          <Route path="/signup" element={<Sign_Up />} />
          <Route path="/login" element={<Login />} />
          <Route path="/appointments/:view?" element={<BookingConsultation />} />
          <Route path="/instant-consultation" element={<InstantConsultation />} />
          <Route path="/reviews" element={<Private><GiveReviews /></Private>} />
          <Route path="/profile" element={<Private><ProfileCard /></Private>} />
          <Route path="/reports" element={<Private><ReportsLayout /></Private>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      {/* Rendered outside <Routes>, so notifications are visible on every page. */}
      <Notification />
    </>
  );
}
