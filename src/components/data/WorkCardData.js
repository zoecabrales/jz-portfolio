const WorkCardData = [
  {
    cover: require("../../assets/DR1.jpg"),
    screenshots: [
      require("../../assets/DR1.jpg"),
      require("../../assets/DR2.jpg"),
      require("../../assets/DR3.jpg"),
      require("../../assets/DR4.jpg"),
      require("../../assets/DR5.jpg"),
      require("../../assets/DR6.jpg"),
      require("../../assets/DR7.jpg"),
      require("../../assets/DR8.jpg"),
      require("../../assets/DR9.jpg"),
      require("../../assets/DR10.jpg"),
      require("../../assets/DR11.jpg"),
    ],
    category: "Progressive web app",
    title: "Devo Reflect",
    text: "A Christian devotional PWA for reading the Bible, journaling, and growing in faith with others. Read the ASV with highlights and bookmarks, get book and section background, write SOAP journal entries, follow reading plans, memorize verses, track prayers and streaks, share verse cards, and connect with your Brethren to see the verses they share.",
    view: "https://devo-reflect.vercel.app/",
    source: "https://github.com/zoecabrales/devo-reflect",
    tools: "Tools Used: React Native Web, Expo Router, TypeScript, Firebase Auth, Firestore, PWA, Vercel for deployment",
  },
  {
    cover: require("../../assets/CS1.jpg"),
    screenshots: [
      require("../../assets/CS1.jpg"),
      require("../../assets/CS2.jpg"),
      require("../../assets/CS3.jpg"),
      require("../../assets/CS4.jpg"),
    ],
    category: "Web application",
    title: "Caishen Budget",
    text: "A shared budgeting app that keeps bills, income, and payments in sync. Plan monthly payments by payday, track expenses, subscriptions, and installments, compare income vs. spending, share a budget with others, and get due-date reminders through push notifications.",
    view: "https://caishen-budget.vercel.app/",
    source: null,
    tools: "Tools Used: React Native Web, Expo, Firebase Auth, Firestore, Firebase Cloud Messaging, PWA, Vercel for deployment",
  },
  {
    cover: require("../../assets/AC1.jpg"),
    screenshots: [
      require("../../assets/AC1.jpg"),
      require("../../assets/AC2.jpg"),
      require("../../assets/AC3.jpg"),
      require("../../assets/AC4.jpg"),
      require("../../assets/AC5.jpg"),
    ],
    category: "3D web app",
    title: "Agent Camp",
    // Home already has the live Agent Camp demo, so this card is on the Projects page only.
    showOnHome: false,
    text: "A 3D campsite that shows my Claude Code sessions as animals. Working sessions sit at the workshop benches, sessions running subagents gather at the campfire, and ones waiting for me line up at the cabin. Idle animals nap, fish, play chess, shoot arrows, pass a ball, ride the bike path, or skate the half-pipe. The public demo runs on sample animals.",
    view: "https://agent-camp.vercel.app/",
    source: null,
    tools: "Tools Used: React, TypeScript, Three.js, React Three Fiber, Zustand, Vite, Vercel for deployment",
  },
];

export default WorkCardData;
