import { useEffect, useRef, useState } from "react";
import { useTickets } from "../state/TicketsContext.jsx";

export default function ScratchBooth({ showToast }) {
  const { done, markDone, addTickets } = useTickets();

  const canvasRef = useRef(null);
  const cardRef = useRef(null);

  const [down, setDown] = useState(false);
  const [progress, setProgress] = useState(0); // 0..1
  const lastMeasureRef = useRef(0);

  // Justera dessa:
  const COMPLETE_AT = 0.85; // 85% skrapat = klart
  const SAMPLE_STEP = 8; // var 8:e pixel (lägre = mer exakt, dyrare)
  const MEASURE_EVERY_MS = 180; // mät max ~5-6 ggr/sek

  const fit = () => {
    const c = canvasRef.current;
    const card = cardRef.current;
    if (!c || !card) return;

    const rect = card.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;

    c.width = Math.floor(rect.width * dpr);
    c.height = Math.floor(rect.height * dpr);

    const ctx = c.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // “silver-yta”
    ctx.fillStyle = "rgba(255,255,255,0.22)";
    ctx.fillRect(0, 0, rect.width, rect.height);

    // text på ytan
    ctx.fillStyle = "rgba(0,0,0,0.45)";
    ctx.font = "700 18px system-ui";
    ctx.fillText("SKRAPA HÄR (om du vågar)", 18, 34);
    ctx.font = "13px system-ui";
    ctx.fillText("Du behöver inte skrapa 100%. Tivolit är rimligt.", 18, 56);

    setProgress(0);
  };

  useEffect(() => {
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const scratchAt = (clientX, clientY) => {
    const c = canvasRef.current;
    if (!c) return;

    const rect = c.getBoundingClientRect();
    const ctx = c.getContext("2d");

    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(clientX - rect.left, clientY - rect.top, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = "source-over";
  };

  const estimateClearedRatio = () => {
    const c = canvasRef.current;
    if (!c) return 0;

    const ctx = c.getContext("2d");
    // Notera: c.width/c.height är i device pixels
    const { width, height } = c;
    const img = ctx.getImageData(0, 0, width, height).data;

    let cleared = 0;
    let total = 0;

    // Sampla ett glesare rutnät för att inte bli tungt
    for (let y = 0; y < height; y += SAMPLE_STEP) {
      for (let x = 0; x < width; x += SAMPLE_STEP) {
        total++;
        const idx = (y * width + x) * 4;
        const alpha = img[idx + 3]; // 0..255
        if (alpha < 20) cleared++; // “tillräckligt transparent”
      }
    }

    return total === 0 ? 0 : cleared / total;
  };

  const maybeMeasureProgress = () => {
    const now = Date.now();
    if (now - lastMeasureRef.current < MEASURE_EVERY_MS) return;
    lastMeasureRef.current = now;

    const ratio = estimateClearedRatio();
    setProgress(ratio);

    if (!done.scratch && ratio >= COMPLETE_AT) {
      markDone("scratch");
      addTickets(1);
      showToast("+1 biljett • skraplott");
      showToast("Du skrapade nästan allt. Tivolit accepterar det.");
    }
  };

  const onMove = (clientX, clientY) => {
    if (!down) return;
    if (done.scratch) return; // efter klar: slipp mätning/gnugg
    scratchAt(clientX, clientY);
    maybeMeasureProgress();
  };

  return (
    <div className="boothWrap">
      <div className="hint">
        Skrapa fram sanningen. Du behöver bara komma upp i{" "}
        <strong>{Math.round(COMPLETE_AT * 100)}%</strong>.
        <br />
        Status: <strong>{Math.round(progress * 100)}%</strong>
      </div>

      <div className="scratchCard" ref={cardRef}>
        <div className="scratchUnder">
          <div>
            <div className="big">
              DU VINNER: <span style={{ opacity: 0.9 }}>en biljett</span>
            </div>
            <div className="small">
              …när tivolit tycker att du skrapat “tillräckligt”.
            </div>
          </div>
        </div>

        <canvas
          ref={canvasRef}
          className="scratchCanvas"
          onMouseDown={(e) => {
            setDown(true);
            e.preventDefault();
          }}
          onMouseUp={() => setDown(false)}
          onMouseLeave={() => setDown(false)}
          onMouseMove={(e) => onMove(e.clientX, e.clientY)}
          onTouchStart={(e) => {
            setDown(true);
            e.preventDefault();
          }}
          onTouchEnd={() => setDown(false)}
          onTouchMove={(e) => {
            if (!down) return;
            const t = e.touches[0];
            onMove(t.clientX, t.clientY);
          }}
        />
      </div>

      <div className="tiny">
        
      </div>
    </div>
  );
}
