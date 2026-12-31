import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { getError } from '../api/getError.js';

const AppContext = createContext(null);
export const useApp = () => useContext(AppContext);

function readSession() {
  try {
    return JSON.parse(sessionStorage.getItem('session')) || { token: null, user: null };
  } catch {
    return { token: null, user: null };
  }
}

export function AppProvider({ children }) {
  const [session, setSessionState] = useState(readSession);
  const [appointments, setAppointments] = useState([]);
  const { token, user } = session;

  // Pass null to end the session.
  const setSession = useCallback((next) => {
    if (next) sessionStorage.setItem('session', JSON.stringify(next));
    else sessionStorage.removeItem('session');
    setSessionState(next || { token: null, user: null });
    if (!next) setAppointments([]);
  }, []);

  // Calls the API with the user's token and throws a readable error on failure.
  const api = useCallback(
    async (url, method = 'GET', body) => {
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: body && JSON.stringify(body),
      });
      const data = await response.json().catch(() => ({}));
      if (response.status === 401) setSession(null);
      if (!response.ok) throw new Error(getError(data));
      return data;
    },
    [token, setSession]
  );

  useEffect(() => {
    if (!token) return;
    let active = true;
    api('/api/appointments').then((list) => active && setAppointments(list)).catch(() => {});
    return () => { active = false; };
  }, [token, api]);

  return (
    <AppContext.Provider value={{ user, token, setSession, api, appointments, setAppointments }}>
      {children}
    </AppContext.Provider>
  );
}
