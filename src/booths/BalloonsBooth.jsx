import { useEffect, useRef, useState } from "react";
import { useTickets } from "../state/TicketsContext.jsx";
import { emitConfetti } from "../effects/useConfetti";

export default function BalloonsBooth({ showToast }) {
  const { done, markDone, addTickets } = useTickets();
  const [running, setRunning] = useState(true);
  const [pops, setPops] = useState(0);
  const areaRef = useRef(null);
  const timerRef = useRef(null);

  const POPS_REQUIRED = 5;
  const faces = ["🎈", "🫧", "✦", "?", "🪙", "👁️", "🦆", "🧀"];

  const spawn = () => {
    const area = areaRef.current;
    if (!area) return;

    const b = document.createElement("div");
    b.className = "balloon";
    b.style.left = Math.floor(Math.random() * 90) + "%";
    b.style.setProperty("--dur", (4 + Math.random() * 3.5).toFixed(2) + "s");
    b.style.setProperty(
      "--drift",
      ((Math.random() - 0.5) * 120).toFixed(0) + "px",
    );
    b.textContent = faces[Math.floor(Math.random() * faces.length)];

    b.addEventListener("click", () => {
      b.remove();

      // Alltid räkna popp
      setPops((p) => p + 1);

      // Skumma kommentarer
      if (done.balloons) {
        if (Math.random() < 0.5)
          showToast("Ballongen: “Du får inget mer här.”");
        else showToast("Ballongen: “Poppa vidare om du måste.”");
        return;
      }

      // Före “biljett låser in”
      showToast("Pop.");

      // Biljett när du poppat nog (bara en gång)
      // (Vi kan inte läsa senaste pops direkt här pga state-async,
      // så vi hanterar utdelning i useEffect nedan.)
    });

    b.addEventListener("animationend", () => {
      b.remove();
      if (Math.random() < 0.18)
        showToast("En ballong lämnade utan att säga hej då.");
    });

    area.appendChild(b);
  };

  const start = () => {
    window.clearInterval(timerRef.current);
    timerRef.current = window.setInterval(() => {
      if (running) spawn();
    }, 520);
    for (let i = 0; i < 6; i++) spawn();
  };

  useEffect(() => {
    start();
    return () => window.clearInterval(timerRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running]);

  useEffect(() => {
    if (!done.balloons && pops >= POPS_REQUIRED) {
      markDone("balloons");
      addTickets(1);
      emitConfetti(70);
      showToast(`+1 biljett • ballonger (${POPS_REQUIRED} popp)`);
      showToast("Ballongfältet: “Okej. Du har bevisat… något.”");
    }
  }, [pops, done.balloons, markDone, addTickets, showToast]);

  return (
    <div className="boothWrap">
      <div className="hint">
        Poppa ballonger. Det är frivilligt men ändå obligatoriskt.
        <br />
        {done.balloons ? (
          <>
            Status: <strong>uttömt</strong> (men ballonger finns kvar).
          </>
        ) : (
          <>
            Mål: <strong>{POPS_REQUIRED}</strong> popp för <strong>1</strong>{" "}
            biljett. Nu: <strong>{pops}</strong>.
          </>
        )}
      </div>

      <div className="row">
        <button
          className="btn"
          onClick={() => {
            setRunning(true);
            showToast("Ballongfältet vaknar.");
          }}
        >
          Plantera ballonger
        </button>

        <button
          className="btn"
          onClick={() => {
            setRunning((r) => !r);
            showToast(
              running ? "Existensen pausad." : "Existensen återupptas.",
            );
          }}
        >
          Pausa existensen
        </button>
      </div>

      <div ref={areaRef} className="balloonArea" />
    </div>
  );
}
