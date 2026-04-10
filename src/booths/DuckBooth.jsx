import { useEffect, useRef, useState } from "react";
import { useTickets } from "../state/TicketsContext.jsx";
import { emitConfetti } from "../effects/useConfetti";

export default function DuckBooth({ showToast }) {
  const { done, markDone, addTickets } = useTickets();
  const [clicks, setClicks] = useState(0);
const duckRef = useRef(null);
const duckEmojiRef = useRef(null);

useEffect(() => {
 const el = duckEmojiRef.current;
  if (!el) return;

  const onMove = (e) => {
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const dx = Math.max(-1, Math.min(1, (e.clientX - cx) / 220));
el.style.transform = `rotate(${dx * 10}deg) translateY(${Math.abs(dx) * -2}px)`;  };

  window.addEventListener("mousemove", onMove);
  return () => window.removeEventListener("mousemove", onMove);
}, []);

    

const lines = [
  "Ankan: “…”",
  "Ankan: “Du igen.”",
  "Ankan: “Det här säger mer om dig än om mig.”",
  "Ankan: “Fortsätt. Jag tittar inte ens.”",
  "Ankan: “Du tror det finns ett mål här.”",
  "Ankan: “Intressant strategi.”",
  "Ankan: “Det här var testet.”",
  "Ankan: “Du klarade det. Tyvärr.”",
];

  const onDuckClick = () => {
    setClicks((c) => c + 1);

    const next = clicks + 1;
    const msg = lines[Math.min(lines.length - 1, Math.floor(next / 2))];
    showToast(msg);

    // Biljett efter 10 klick (bara en gång)
    if (next >= 10 && !done.duck) {
      markDone("duck");
      addTickets(1);
      emitConfetti(80);
      showToast("+1 biljett • ankan (motvilligt)");
    } else if (next >= 10 && done.duck) {
      showToast("Ankan: “Du har redan fått din… ersättning.”");
    }
  };

  return (
    <div className="boothWrap">
      <div className="hint">
        Det här är en anka. Den har inga instruktioner. Den har däremot åsikter.
      </div>

      <div
        ref={duckRef}
        onClick={onDuckClick}
        onMouseEnter={() => showToast("Ankan märkte dig.")}
        role="button"
        tabIndex={0}
        className="q"
        style={{
          cursor: "pointer",
          userSelect: "none",
          textAlign: "center",
          padding: 18,
        }}
        title="Klicka om du vågar."
      >
        <div
          ref={duckEmojiRef}
          style={{ fontSize: 42, lineHeight: 1, display: "inline-block" }}
        >
          🦆
        </div>
        <div className="tiny" style={{ marginTop: 6 }}>
          Klick: <strong>{clicks}</strong> / 10
        </div>
      </div>

      <div className="hint">
        Tips (som inte är en instruktion): ankan belönar ihärdighet, inte
        värdighet.
      </div>
    </div>
  );
}
