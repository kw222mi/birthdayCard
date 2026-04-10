import { useMemo, useState } from "react";
import { useTickets } from "../state/TicketsContext.jsx";
import { emitConfetti } from "../effects/useConfetti";

export default function QuizBooth({ showToast }) {
  const { done, markDone, addTickets } = useTickets();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);

  const questions = useMemo(
    () => [
      {
        q: "Hur känns dagens aura?",
        a: [
          "Som en flanellskjorta",
          "Som en hiss som tvekar",
          "Som en tårtspade med agenda",
        ],
      },
      {
        q: "Välj ett mysterium:",
        a: [
          "Var tar sockan vägen",
          "Vem stänger av lamporna",
          "Varför blinkar wifi-ikonen",
        ],
      },
      {
        q: "Vad vill du egentligen ha?",
        a: ["En gratulation", "En anledning", "En biljett (tyst)"],
      },
    ],
    [],
  );

  const choose = (idx) => {
    const next = [...answers];
    next[step] = idx;
    setAnswers(next);
    showToast("Oraklet nickar.");
    if (step < questions.length - 1) setStep(step + 1);
  };

  const finished = step >= questions.length - 1 && answers.length >= 3;

  const result = () => {
    const a0 = answers[0] ?? 0;
    const a1 = answers[1] ?? 0;
    const a2 = answers[2] ?? 0;

    const vibe = ["flanellmystik", "hiss-öde", "tårt-konspiration"][a0];
    const mystery = ["sockportalen", "ljusgänget", "wifi-sfinxen"][a1];
    const desire = ["grattis", "förklaring", "biljett"][a2];

    return { vibe, mystery, desire };
  };

  const grantTicket = () => {
    if (done.quiz) return showToast("Oraklet: “Jag har redan betalat dig.”");
    markDone("quiz");
    addTickets(1);
    emitConfetti(60);
    showToast("+1 biljett • quiz-orakel");
  };

  const current = questions[step];
  const r = finished ? result() : null;

  return (
    <div className="boothWrap">
      <div className="hint">
        Oraklet ställer frågor som låter viktiga men bara vill bli klickat på.
      </div>

      {!finished ? (
        <div className="q">
          <div className="question">{current.q}</div>
          <div className="choices">
            {current.a.map((txt, idx) => (
              <div key={txt} className="choice" onClick={() => choose(idx)}>
                {txt}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="q">
          <div className="question">Oraklets dom</div>
          <div style={{ color: "rgba(255,255,255,0.85)", lineHeight: 1.55 }}>
            Du utstrålar <strong>{r.vibe}</strong> och är förföljd av{" "}
            <strong>{r.mystery}</strong>.<br />
            Du söker <strong>{r.desire}</strong> men du kommer få… något annat
            först.
          </div>
          <div className="tiny" style={{ marginTop: 6 }}>
            Oraklet vill bli lämnad i fred nu.
          </div>

          <div className="row" style={{ marginTop: 10 }}>
            <button className="btn ok" onClick={grantTicket}>
              Ta emot biljett
            </button>
            <button
              className="btn"
              onClick={() => {
                setStep(0);
                setAnswers([]);
                showToast("Oraklet glömde allt.");
              }}
            >
              Gör om (onödigt)
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
