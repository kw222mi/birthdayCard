import { useState } from "react";
import { useTickets } from "../state/TicketsContext.jsx";
import { emitConfetti } from "../effects/useConfetti";

export default function FinalBooth({ showToast }) {
  const { tickets, goal } = useTickets();
  const [stage, setStage] = useState("idle");
  // idle | checking | open

  const ready = tickets >= goal;

  const startCeremony = () => {
    if (!ready) {
      showToast("Finalen: “Inte än.”");
      return;
    }

    if (stage !== "idle") return;

    setStage("checking");
    showToast("Klockan ringer genom hela tivolit.");

    window.setTimeout(() => {
      showToast("Biljetter räknas...");
    }, 400);

    window.setTimeout(() => {
      showToast("Stämning kontrolleras...");
    }, 1200);

    window.setTimeout(() => {
      showToast("Ankan har inga invändningar.");
    }, 2000);

    window.setTimeout(() => {
      setStage("open");
      emitConfetti(240);
      showToast("Slutceremonin börjar.");
    }, 2900);
  };

  return (
    <div className="boothWrap">
      <div className="hint">
        Finaltältet öppnar bara när tivolit anser att du har gått igenom
        tillräckligt mycket.
      </div>

      {!ready ? (
        <div className="finalLocked">
          <strong>FINALTÄLTET ÄR STÄNGT.</strong>
          <br />
          Tivolit kräver exakt <strong>{goal}</strong> biljetter.
          <br />
          Just nu: <strong>{tickets}</strong> / <strong>{goal}</strong>
          <br />
          <span className="tiny">
            Inga genvägar. Inga mutor. Inga känsloargument.
          </span>
        </div>
      ) : (
        <>
          {stage === "idle" && (
            <div className="finalLocked">
              <strong>Du är godkänd för slutceremonin.</strong>
              <br />
              Det känns oklart varför, men ingen protesterade.
              <br />
              <span className="tiny">Ring i klockan för att öppna tältet.</span>
              <div className="row" style={{ marginTop: 12 }}>
                <button className="btn ok" onClick={startCeremony}>
                  🔔 Ring i klockan
                </button>
              </div>
            </div>
          )}

          {stage === "checking" && (
            <div className="finalLocked">
              <strong>Verifiering pågår…</strong>
              <br />
              Tivolit arbetar igenom ett antal tveksamma rutiner.
              <br />
              <span className="tiny">
                Stå still. Eller stå märkligt. Båda fungerar.
              </span>
            </div>
          )}

          {stage === "open" && (
            <>
              <div className="row">
                <button className="btn" onClick={() => emitConfetti(200)}>
                  Extra konfetti
                </button>
              </div>

              <div className="finalOpen show">
                <h3>🎊 OFFICIELL GRATULATION FRÅN MYSTISKA TIVOLIT 🎊</h3>

                <p>
                  Fredrik, du tog dig igenom ballonger, lotter, orakel,
                  förbjudna knappar och undermåliga presenter.
                  <br />
                  Det var förvirrande. Det var onödigt. Det var helt rätt.
                </p>

                <p>
                  Och nu när dammet lagt sig vill tivolit, mot bättre vetande,
                  framföra följande:
                </p>

                <p>
                  <strong>Grattis på 37-årsdagen!</strong>
                  <br />
                  Du är märklig på helt rätt sätt.
                  <br />
                  Må ditt 37:e år innehålla lite fest, lite mysterium och precis
                  lagom många konstiga överraskningar.
                </p>

                <div className="sig">
                  / Tivolit / Ankan / Ingen från presentboden / En slumpad Therese
                </div>
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}
