import FH1 from "../../assets/FH1.png";
import FH2 from "../../assets/FH2.png";
import FH3 from "../../assets/FH3.png";
import FH4 from "../../assets/FH4.png";
import FH5 from "../../assets/FH5.png";
import FH6 from "../../assets/FH6.png";
import WM1 from "../../assets/WM1.jpg";
import WM2 from "../../assets/WM2.jpg";
import WM3 from "../../assets/WM3.jpg";
import WM4 from "../../assets/WM4.jpg";
import WM5 from "../../assets/WM5.jpg";

const MobileCardData = [
  {
    title: "FocusHub",
    category: "Mobile app",
    cover: FH2,
    text: "A productivity mobile app designed to help users stay focused and manage their time effectively. Features include task tracking, focus timer, and productivity analytics.",
    view: null,
    source: null,
    tools: "Tools Used: React Native, Expo, Firebase, Redux",
    screenshots: [FH1, FH2, FH3, FH4, FH5, FH6],
  },
  {
    title: "Word Master",
    category: "Mobile game",
    cover: WM3,
    text: "A React Native mobile game inspired by Wordle with multiple difficulty levels, timer-based gameplay, and statistics tracking. Features include word hints, interactive keyboard, and persistent game stats.",
    view: "https://github.com/zoecabrales/WordleClone/releases/tag/v1.0.3",
    source: "https://github.com/zoecabrales/WordleClone",
    tools: "Tools Used: React Native, Expo, TypeScript, AsyncStorage",
    screenshots: [WM1, WM2, WM3, WM4, WM5],
  },
];

export default MobileCardData;
