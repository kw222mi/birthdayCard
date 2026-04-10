import { useRef, useState } from "react";
import { useTickets } from "../state/TicketsContext.jsx";

export default function WheelBooth({ showToast }) {
  const { done, markDone, addTickets } = useTickets();
  const wheelRef = useRef(null);

  const prizes = [
    "Du vinner: en gåtfull tystnad.",
    "Du vinner: ett imaginärt gosedjur.",
    "Du vinner: en enda klapp på axeln från universum.",
    "Du vinner: en viskning utan avsändare.",
    "Du vinner: … du vinner ingenting men det känns ändå dyrt.",
    "Du vinner: ett kvitto på något som aldrig köptes.",
    "Du vinner: en känsla av att det här borde ha gått bättre.",
    "Du vinner: ett diplom i tveksam tur.",
  ];

  const [spinning, setSpinning] = useState(false);
  const [last, setLast] = useState(null);

  const spin = () => {
    if (spinning) return;
    setSpinning(true);

    const turns = 6 + Math.floor(Math.random() * 5);
    const deg = turns * 360 + Math.floor(Math.random() * 360);

    if (wheelRef.current)
      wheelRef.current.style.transform = `rotate(${deg}deg)`;

    showToast("Hjulet snurrar som om det hade en hemlig agenda.");

    window.setTimeout(() => {
      setSpinning(false);
      setLast(prizes[Math.floor(Math.random() * prizes.length)]);
    }, 1500);
  };

 const claim = () => {
   if (!last) {
     showToast("Hjulet: “Du måste snurra först.”");
     return;
   }

   if (done.wheel) {
     showToast("Hjulet: “Vi är klara här.”");
     return;
   }

   addTickets(1);
   markDone("wheel");

   showToast("+1 biljett • lyckohjul");
 };


  return (
    <div className="boothWrap">
      <div className="hint">
        Lyckohjulet är inte lyckligt. Men det snurrar ändå.
      </div>

      <div className="wheelStage">
        <div style={{ display: "grid", gap: 6 }}>
          <div className="pointer" />
          <div ref={wheelRef} className="wheel" />
        </div>

        <div style={{ display: "grid", gap: 10 }}>
          <button className="btn" onClick={spin}>
            Snurra
          </button>
          <button className="btn ok" onClick={claim}>
            Ta emot domen
          </button>
          <div className="hint">Resultat: {last ? last : "(inget än)"}</div>
        </div>
      </div>
    </div>
  );
}
