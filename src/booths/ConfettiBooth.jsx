import { useState } from "react";
import { useTickets } from "../state/TicketsContext.jsx";
import { emitConfetti } from "../effects/useConfetti";

export default function ConfettiBooth({ showToast }) {
  const { done, markDone, addTickets } = useTickets();
  const [shots, setShots] = useState(0);

  const fire = () => {
    setShots((s) => s + 1);
    emitConfetti(140);
    showToast("Konfetti uppstår. Universum suckar.");
  };

  const claim = () => {
    if (done.confetti)
      return showToast("Du har redan fått konfetti-biljetten.");
    if (shots < 2) return showToast("Kanon: “Mer drama.”");
    markDone("confetti");
    addTickets(1);
    emitConfetti(160);
    showToast("+1 biljett • konfetti-kanon");
  };

  return (
    <div className="boothWrap">
      <div className="hint">
        Konfettikanonen ljuger aldrig. Den gör bara för mycket.
      </div>
      <div className="row">
        <button className="btn" onClick={fire}>
          Avfyra 🎉
        </button>
        <button className="btn ok" onClick={claim}>
          Begär biljett
        </button>
      </div>
      <div className="hint">Skjut ett par gånger. Sen… förhandla.</div>
    </div>
  );
}
