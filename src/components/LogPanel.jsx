import { useTickets } from "../state/TicketsContext.jsx";

export default function LogPanel({ showToast }) {
  const { goal, tickets } = useTickets();

  const whispers = [
    "Lyckohjulet är inte runt. Det låtsas.",
    "Den förbjudna knappen håller grudge.",
    "Skraplotten är ett kontrakt.",
    "En ballong minns ditt namn.",
    "Gratulationen är närmare än den verkar.",
  ];

  return (
    <>
      <h2>📌 Mystisk logg</h2>
      <p className="muted">
        Finalen öppnas när du har minst <strong>{goal}</strong> biljetter. Nu:{" "}
        <strong>{tickets}</strong>.
      </p>

      <div className="stack">
        <button
          className="btn"
          onClick={() =>
            showToast(whispers[Math.floor(Math.random() * whispers.length)])
          }
        >
          👁️ Få en viskning
        </button>
        <button
          className="btn danger"
          onClick={() => showToast("PANIK: “...”")}
        >
          PANIK
        </button>
      </div>
    </>
  );
}
