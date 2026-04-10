import React, { createContext, useContext, useMemo, useState } from "react";

const TicketsContext = createContext(null);

const DEFAULT_DONE = {
  balloons: false,
  confetti: false,
  scratch: false,
  present: false,
  wheel: false,
  quiz: false,
  forbidden: false,
  egg: false,
  duck: false,
};

export function TicketsProvider({ children }) {
  const [tickets, setTickets] = useState(0);
  const [goal] = useState(7);
  const [done, setDone] = useState(DEFAULT_DONE);

  const addTickets = (n) => setTickets((t) => t + n);
  const markDone = (key) => setDone((d) => ({ ...d, [key]: true }));
  const resetAll = () => {
    setTickets(0);
    setDone(DEFAULT_DONE);
  };

  const value = useMemo(
    () => ({ tickets, goal, done, addTickets, markDone, resetAll }),
    [tickets, goal, done],
  );

  return (
    <TicketsContext.Provider value={value}>{children}</TicketsContext.Provider>
  );
}

export function useTickets() {
  const ctx = useContext(TicketsContext);
  if (!ctx) throw new Error("useTickets måste användas inom TicketsProvider");
  return ctx;
}
