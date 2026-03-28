import { createContext, useState, useEffect } from "react";

export const SessionContext = createContext();

export const SessionProvider = ({ children }) => {
  const [sessions, setSessions] = useState(() => {
    return JSON.parse(localStorage.getItem("sessions")) || [];
  });

  useEffect(() => {
    localStorage.setItem("sessions", JSON.stringify(sessions));
  }, [sessions]);

const addSession = (session) => {
  setSessions((prev) => [
    ...prev,
    {
      ...session,
      duration: Number(session.duration), // ✅ FIX
      id: Date.now(),
    },
  ]);
};

  const deleteSession = (id) => {
    setSessions((prev) => prev.filter((s) => s.id !== id));
  };

  return (
    <SessionContext.Provider value={{ sessions, addSession, deleteSession }}>
      {children}
    </SessionContext.Provider>
  );
};