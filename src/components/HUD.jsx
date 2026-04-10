import { useTickets } from "../state/TicketsContext.jsx";

export default function HUD({ onOpenFinal }) {
  const { tickets, goal, resetAll } = useTickets();

  return (
    <div className="hud">
      <div className="badge">
        🎟 Biljetter: <strong>{tickets}</strong> / <strong>{goal}</strong>
      </div>
      <button
        className={`btn ${tickets >= goal ? "ok" : ""}`}
        onClick={onOpenFinal}
      >
        {tickets >= goal ? "Finalen är redo" : "Öppna finalen"}
      </button>
      <button className="btn" onClick={resetAll}>
        Reset
      </button>
      
    </div>
  );
}
