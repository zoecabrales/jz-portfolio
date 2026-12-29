import devoReading from "../../assets/DR3.jpg";
import devoHome from "../../assets/DR6.jpg";
import devoBook from "../../assets/DR8.jpg";
import devoCard from "../../assets/DR10.jpg";
import caishenOverview from "../../assets/CS1.jpg";
import caishenSettings from "../../assets/CS3.jpg";
import campWide from "../../assets/AC1.jpg";
import campWorkshop from "../../assets/AC3.jpg";
import campSkate from "../../assets/AC4.jpg";

// These screenshots have dark rounded corners at the bottom; this cuts them off.
const NO_CORNERS = { aspectRatio: "1800 / 866" };

/**
 * The projects on the home page, in order, each with its page at
 * /projects/<slug>. Every claim here comes from the project's own code or
 * README, so check there before changing one.
 * `phone` is a second picture shown over the cover.
 */
const caseStudies = [
  {
    slug: "devo-reflect",
    title: "Devo Reflect",
    summary:
      "A daily devotional app for reading the Bible, journaling and praying, built to keep working when the connection drops.",
    highlights: ["Reads offline", "Web, iPhone and iPad", "240+ unit tests"],
    facts: {
      Role: "Design and development, solo",
      Started: "February 2026",
      Status: "Live",
      Stack: "React Native, Expo, TypeScript, Firebase, Vercel",
    },
    view: "https://devo-reflect.vercel.app/",
    source: "https://github.com/zoecabrales/devo-reflect",
    cover: {
      src: devoReading,
      width: 2000,
      height: 1277,
      alt: "Matthew 1 open in the Devo Reflect reader on a laptop, with highlighted verses",
    },
    phone: {
      src: devoHome,
      width: 920,
      height: 2000,
      alt: "Devo Reflect home screen on a phone, with the verse of the day",
    },
    problem:
      "Reading, journaling and prayer usually live in separate places: a Bible app, a notebook, a group chat. I wanted one app that keeps them together, and that still opens when there is no signal.",
    built: [
      "A reader for all 66 books, with highlights, underlines, bookmarks and text size settings",
      "A journal, prayer list, reading plans and memory verses, saved to each person’s account",
      "Verse cards to share as images, and connections who can see the verses you share",
      "Daily verse reminders through web push notifications",
    ],
    decisions: [
      {
        title: "Download the Bible one book at a time",
        text: "All five built-in translations come to about 20 MB, too much for a first visit. Each book is its own file, kept on the device once it has been read, and the chosen translation downloads quietly after sign-in. Search, the journal and prayers still need a connection.",
      },
      {
        title: "Never let a slow server hold up the text",
        text: "Opening a chapter also loads your bookmarks from the server. The text is already on the device, so the app waits at most 2.5 seconds for them and then shows the chapter without them.",
      },
      {
        title: "Make every release check itself",
        text: "An offline app can leave people stuck on an old copy. Each build stamps a new version so browsers fetch the update, and the build stops if any book file is missing.",
      },
    ],
    result:
      "It is live on the web, and the same code builds the iPhone and iPad app. Every push runs type checks, linting, unit tests, database rule tests and a browser test that signs in, reads a chapter and reads it again offline.",
    gallery: [
      {
        src: devoBook,
        width: 2000,
        height: 1859,
        alt: "Background on the book of Matthew: author, date, setting and key passages",
        caption: "Background for each book opens over the chapter",
      },
      {
        src: devoCard,
        width: 2000,
        height: 2000,
        alt: "1 Corinthians 13:9 as a dark square image with a personal note",
        caption: "A verse card, ready to share",
      },
    ],
  },
  {
    slug: "caishen-budget",
    title: "Caishen Budget",
    summary:
      "A budgeting app organised around paydays and due dates, where two people can share bills without sharing everything.",
    highlights: ["Private by default", "12-month forecast", "130+ unit tests"],
    facts: {
      Role: "Design and development, solo",
      Started: "November 2026",
      Status: "Early access",
      Stack: "React Native Web, Expo, TypeScript, Zustand, Firebase, Vercel",
    },
    view: "https://caishen-budget.vercel.app/",
    source: null,
    cover: {
      src: caishenOverview,
      width: 1800,
      height: 896,
      style: NO_CORNERS,
      alt: "Caishen overview with income, amounts to pay and an income and spending chart",
    },
    problem:
      "Couples who split bills need to see what is due and who has paid. Most don’t need to see each other’s whole budget. Caishen keeps each person’s money private and lets them share only the parts they choose.",
    built: [
      "Bills split by payday, with part payments and overdue items",
      "Budgets by category, with a daily allowance for the rest of the month",
      "Debts, credit cards and income, with a forecast of the months ahead",
      "Sharing between two people, with due-date reminders",
    ],
    decisions: [
      {
        title: "Share a summary, not the budget",
        text: "A partner’s app never opens your budget. Your own app writes a separate summary of only the parts you approved, down to a single bill or debt. Anything you leave out never leaves your account.",
      },
      {
        title: "Let the owner have the last word on payments",
        text: "A partner can press “I paid this” on a shared bill, but that only sends a claim. The bill changes once its owner confirms, so nobody can edit someone else’s records.",
      },
      {
        title: "Explain the numbers where they appear",
        text: "Totals like “left over” raise questions. Each card has a small help button that says in plain words what it shows and how it is worked out, and the guide can be turned off.",
      },
    ],
    result:
      "It is in early access on the web, with layouts for phones, tablets and computers. Unit tests, database rule tests and browser tests cover sign-in, payments, debts and offline use.",
    gallery: [
      {
        src: caishenSettings,
        width: 1800,
        height: 896,
        style: NO_CORNERS,
        alt: "Caishen settings: connections, what you share, dark mode, currency and guide",
        caption: "Settings put sharing first, next to who you are connected to",
      },
    ],
  },
  {
    slug: "agent-camp",
    title: "Agent Camp",
    summary:
      "A 3D campsite that shows at a glance which of my AI coding sessions are working and which are waiting for me.",
    highlights: ["Real-time 3D", "Private by design", "React Three Fiber"],
    facts: {
      Role: "Design and development, solo",
      Started: "December 2026",
      Status: "Live demo",
      Stack: "React, TypeScript, Three.js, React Three Fiber, Zustand, Vite",
    },
    view: "https://agent-camp.vercel.app/",
    source: null,
    cover: {
      src: campWide,
      width: 2000,
      height: 1250,
      alt: "A 3D island campsite with animals at a workshop, campfire, pond and skate park",
    },
    problem:
      "I use AI coding sessions as assistants, often several at once. A list of terminal windows doesn’t show which one is busy and which one needs an answer. I wanted to see it in one look.",
    built: [
      "A 3D scene where each session is an animal, and its spot shows its status",
      "A workshop for working sessions, a campfire for ones with helpers, and a cabin for ones waiting for me",
      "Pastimes for idle animals, from chess to a half-pipe",
      "A side list with the same information as text",
    ],
    decisions: [
      {
        title: "Keep the real data on my computer",
        text: "The live view runs only on my machine. The public site is a separate build that can’t read sessions. It shows sample animals, or a trimmed feed with codenames and no session titles or messages.",
      },
      {
        title: "Respect reduced motion",
        text: "For people who ask their system for less motion, the camp runs at a third of the speed, nobody bounces, and the camera moves straight to its place.",
      },
    ],
    result:
      "The demo is public and runs in the browser. I use the private version while I work.",
    gallery: [
      {
        src: campWorkshop,
        width: 1600,
        height: 1000,
        alt: "Animals at workshop benches and around the campfire",
        caption: "Working sessions at the benches, helpers at the campfire",
      },
      {
        src: campSkate,
        width: 1600,
        height: 1000,
        alt: "An animal skating a half-pipe beside the pond",
        caption: "Idle sessions find something to do",
      },
    ],
  },
];

export default caseStudies;
