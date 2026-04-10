import { useMemo, useState } from "react";
import { BOOTHS } from "./data/booths";
import HUD from "./components/HUD.jsx";
import Map from "./components/Map.jsx";
import Modal from "./components/Modal.jsx";
import Toast from "./components/Toast.jsx";
import LogPanel from "./components/LogPanel.jsx";
import ConfettiCanvas from "./effects/ConfettiCanvas.jsx";
import { useToast } from "./state/useToast.js";
import { useTickets } from "./state/TicketsContext.jsx";


export default function App() {
  const { toast, showToast } = useToast();
  const { markDone, done, addTickets } = useTickets();
  

  const [activeKey, setActiveKey] = useState(null);
  const active = useMemo(
    () => BOOTHS.find((b) => b.key === activeKey),
    [activeKey],
  );

  // “hemlig stjärna” 7 klick => +3 biljetter (bara en gång)
  const [eggClicks, setEggClicks] = useState(0);

  const onEggClick = () => {
    const next = eggClicks + 1;
    setEggClicks(next);

    if (next < 7) {
      showToast(`✦ (${next}/7) Den här är verkligen inte viktig.`);
      return;
    }

    if (!done.egg) {
      markDone("egg");
      addTickets(3);
      showToast("+3 biljetter • easter egg");
    } else {
      showToast("Stjärnan: “Vi har redan gjort det här.”");
    }
  };

  const BoothComponent = active?.component;

  return (
    <>
      <ConfettiCanvas />
     
      <div
        className={`eggStar ${done.egg ? "found" : ""}`}
        onClick={onEggClick}
        title="Inte viktig."
      >
        ✦
      </div>

      <div className="wrap">
        <header className="header">
          <div className="title">
            <h1>🎪 Mystiska Tivolit</h1>
            <p>
              Samla biljetter genom att göra saker som kanske inte leder
              någonstans.
            </p>
          </div>
          <HUD onOpenFinal={() => setActiveKey("final")} />
        </header>

        <div className="grid">
          <section className="card">
            <h2>🗺️ Tivolikarta</h2>
            <p>Det finns ingen instruktion. Det är hela poängen.</p>
            <Map booths={BOOTHS} onOpen={(key) => setActiveKey(key)} />
            <div className="hint">
              Tips som inte är en instruktion: det finns en detalj i bakgrunden.
            </div>
          </section>

          <aside className="card">
            <LogPanel showToast={showToast} />
          </aside>
        </div>
      </div>

      <Modal
        open={!!active}
        title={active ? `${active.icon} ${active.name}` : ""}
        onClose={() => setActiveKey(null)}
      >
        {BoothComponent ? <BoothComponent showToast={showToast} /> : null}
      </Modal>

      <Toast text={toast} />
    </>
  );
}
