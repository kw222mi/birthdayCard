import BalloonsBooth from "../booths/BalloonsBooth.jsx";
import ConfettiBooth from "../booths/ConfettiBooth.jsx";
import ScratchBooth from "../booths/ScratchBooth.jsx";
import PresentBooth from "../booths/PresentBooth.jsx";
import WheelBooth from "../booths/WheelBooth.jsx";
import QuizBooth from "../booths/QuizBooth.jsx";
import ForbiddenBooth from "../booths/ForbiddenBooth.jsx";
import FinalBooth from "../booths/FinalBooth.jsx";
import DuckBooth from "../booths/DuckBooth.jsx";

export const BOOTHS = [
  {
    key: "balloons",
    icon: "🎈",
    name: "Ballongfältet",
    desc: "Poppa. Eller kontemplera.",
    component: BalloonsBooth,
  },
  {
    key: "duck",
    icon: "🦆",
    name: "Den misstänksamma ankan",
    desc: "Den ser dig. Den dömer dig.",
    component: DuckBooth,
  },
  {
    key: "confetti",
    icon: "🎉",
    name: "Konfettikanon",
    desc: "Gör för mycket.",
    component: ConfettiBooth,
  },
  {
    key: "scratch",
    icon: "🪙",
    name: "Skraplotten",
    desc: "Skrapa fram något oklart.",
    component: ScratchBooth,
  },
  {
    key: "present",
    icon: "🎁",
    name: "Presentboden",
    desc: "Öppna den. Den minns.",
    component: PresentBooth,
  },
  {
    key: "wheel",
    icon: "🎡",
    name: "Lyckohjulet",
    desc: "Påstår sig vara rättvist.",
    component: WheelBooth,
  },
  {
    key: "quiz",
    icon: "🧩",
    name: "Quiz-oraklet",
    desc: "Vägrar ansvar.",
    component: QuizBooth,
  },
  {
    key: "forbidden",
    icon: "🚫",
    name: "Förbjudna knappen",
    desc: "Tryck inte. (Du kommer.)",
    component: ForbiddenBooth,
  },
  {
    key: "final",
    icon: "🕯️",
    name: "Finaltältet",
    desc: "Här finns gratulationen.",
    component: FinalBooth,
  },
];
