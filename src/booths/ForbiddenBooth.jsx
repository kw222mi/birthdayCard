import { useRef, useState } from "react";
import { useTickets } from "../state/TicketsContext.jsx";

export default function ForbiddenBooth({ showToast }) {
  const { done, markDone, addTickets } = useTickets();
  const [msg, setMsg] = useState("Knappen tittar tillbaka.");
  const attemptsRef = useRef(0);
  const holdTimerRef = useRef(null);

  const relocate = (el) => {
    if (!el) return;
    const x = (Math.random() - 0.5) * 18;
    const y = (Math.random() - 0.5) * 18;
    const r = (Math.random() - 0.5) * 6;
    el.style.transform = `translate(${x}px, ${y}px) rotate(${r}deg)`;
  };

  const onClickForbidden = (e) => {
    attemptsRef.current += 1;
    relocate(e.currentTarget);

    const lines = [
      "NEJ.",
      "Jag sa ju…",
      "Det här är pinsamt för oss båda.",
      "Knappen: “Du testade gränser. Bra. Dåligt.”",
      "Okej. En gång till så pratar vi med chefen.",
      "Knappen viskar: “Håll inne mig i 2 sekunder. Men säg inget.”",
    ];
    setMsg(lines[Math.min(lines.length - 1, attemptsRef.current - 1)]);
  };

  const onHoldStart = () => {
    holdTimerRef.current = window.setTimeout(() => {
      if (!done.forbidden) {
        markDone("forbidden");
        addTickets(1);
        showToast("+1 biljett • förbjuden knapp");
        setMsg("Knappen: “Okej… ta en biljett och gå.”");
      } else {
        showToast("Knappen: “Inte fler. Vi sa en.”");
      }
    }, 2000);
  };

  const onHoldEnd = () => {
    if (holdTimerRef.current) window.clearTimeout(holdTimerRef.current);
  };

  return (
    <div className="boothWrap dangerBox">
      <div className="warning">
        <strong>VARNING:</strong> Den här knappen får inte tryckas.
        <div className="tiny">(Det finns inget sätt att verifiera detta.)</div>
      </div>

      <div className="row">
        <button
          className="btn danger"
          onMouseEnter={(e) =>
            attemptsRef.current < 5 && relocate(e.currentTarget)
          }
          onClick={onClickForbidden}
          onMouseDown={onHoldStart}
          onMouseUp={onHoldEnd}
          onMouseLeave={onHoldEnd}
        >
          TRYCK INTE
        </button>

        <button
          className="btn"
          onClick={() =>
            showToast("Den här knappen gör ingenting. Precis som många möten.")
          }
        >
          Tryck här istället
        </button>
      </div>

      <div className="hint">{msg}</div>
    </div>
  );
}
