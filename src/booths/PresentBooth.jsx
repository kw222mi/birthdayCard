import { useMemo, useState } from "react";

export default function PresentBooth({ showToast }) {
  const [isShaking, setIsShaking] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [items, setItems] = useState([]);
  const [popAnim, setPopAnim] = useState(false);

  const weirdItems = useMemo(
    () => [
      "🥔 En symbolisk potatis",
      "🍊 En apelsin med tveksam aura",
      "🦆 En mycket liten badanka",
      "🫖 En ensam tepåse",
      "🧾 Ett kvitto utan sammanhang",
      "✉️ Ett milt formulerat hot",
      "🧦 En ensam strumpa utan framtid",
      "🔋 Ett nästan laddat batteri",
      "🪨 En sten som känns personlig",
      "📎 Tre gem utan berättelse",
      "🧈 Något som kan vara smör. Ingen vet.",
      "🎟 En biljettliknande lapp som inte gäller till något",
    ],
    [],
  );

  const shakeBox = () => {
    setIsShaking(true);
    window.setTimeout(() => setIsShaking(false), 420);
  };

  const onWrongClick = () => {
    const next = attempts + 1;
    setAttempts(next);
    shakeBox();

    const lines = [
      "Presenten: “Nej.”",
      "Presenten: “Inte så.”",
      "Presenten: “Du måste respektera ceremonin.”",
      "Presenten: “Snöret. Det är alltid snöret.”",
      "Presenten: “Du klickar mycket för att vara någon utan present.”",
    ];

    showToast(lines[Math.min(lines.length - 1, next - 1)]);
  };

  const triggerPop = () => {
    setPopAnim(false);
    requestAnimationFrame(() => {
      setPopAnim(true);
      window.setTimeout(() => setPopAnim(false), 350);
    });
  };

  const onRibbonClick = (e) => {
    e.stopPropagation();

    if (!isOpen) {
      setIsOpen(true);
      showToast("Presenten öppnas motvilligt.");
    }

    triggerPop();

    const nextItem = weirdItems[Math.floor(Math.random() * weirdItems.length)];

    setItems((prev) => [nextItem, ...prev].slice(0, 8));

    const reactions = [
      "Presenten hostade upp något märkligt.",
      "Det där kan omöjligt räknas som innehåll.",
      "Presenten verkar ha låg kvalitetskontroll.",
      "Något föll ut. Ingen tog ansvar.",
      "Det blev... ytterligare ett föremål.",
    ];

    showToast(reactions[Math.floor(Math.random() * reactions.length)]);
  };

  return (
    <div className="boothWrap">
      <div className="hint">
        Presenten innehåller inget användbart. Försök ändå.
        <br />
        Tips som inte är en instruktion: <strong>snöret</strong> är misstänkt
        viktigt.
      </div>

      <div
        className={`giftBox ${isOpen ? "open" : ""} ${isShaking ? "shake" : ""} ${popAnim ? "pop" : ""}`}
        onClick={onWrongClick}
        role="button"
        tabIndex={0}
        title="Det här känns inte rätt."
      >
        <div className="lid" />
        <div className="tag">ÖPPNA EJ / KANSKE</div>

        <div className="ribbonV giftRibbon" onClick={onRibbonClick} />
        <div className="ribbonH giftRibbon" onClick={onRibbonClick} />
      </div>

      <div className={`weirdLoot ${isOpen ? "show" : ""}`}>
        <div className="weirdLootTitle">INNEHÅLL / TVEKSAMT MATERIAL</div>

        {items.length === 0 ? (
          <div className="tiny">Än så länge: bara stämning.</div>
        ) : (
          <ul className="lootList">
            {items.map((item, index) => (
              <li key={`${item}-${index}`}>{item}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
