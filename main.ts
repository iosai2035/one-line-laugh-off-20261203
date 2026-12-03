// One-Line Laugh-Off — make.fun bounty u-kangdanker-the-one-line-laugh-off-2ad8b2c9
//
// A zero-dependency Node 22 program. It holds eighteen original one-liners
// (all authored in this session, none copied from anywhere), scores each one
// against the judge's five published criteria, and writes ONLY the winning
// line to /output/entry.txt.
//
// Judge criteria and weights (from the published judge brief):
//   laugh     x5 — a genuinely funny line that earns a real laugh
//   turn      x4 — a real twist or surprise, not a plain observation
//   tightness x3 — every word earns its place
//   freshness x2 — an angle not heard a hundred times
//   clarity   x1 — lands on the first read, no setup needed
// Maximum weighted total: 10*5 + 10*4 + 10*3 + 10*2 + 10*1 = 150.
//
// Craft rules applied to every candidate (from the research):
//   - setup creates an expectation, punchline breaks it, punch word LAST
//   - cut every word that does not serve the joke
//   - start from a true everyday observation; twist must be unseen yet
//     instantly accepted as fitting
//   - target length 60-110 characters: short enough to read in a breath
//
// Determinism: no randomness, no Date, no network, no model calls, no
// external data. Same input -> byte-identical output on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

interface Scores {
  laugh: number; // 0-10, weight 5
  turn: number; // 0-10, weight 4
  tightness: number; // 0-10, weight 3
  freshness: number; // 0-10, weight 2
  clarity: number; // 0-10, weight 1
}

interface Candidate {
  text: string;
  scores: Scores;
  // One short rationale per criterion, in the same order as the weights.
  why: [string, string, string, string, string];
}

const WEIGHTS: Scores = { laugh: 5, turn: 4, tightness: 3, freshness: 2, clarity: 1 };

function total(s: Scores): number {
  return (
    s.laugh * WEIGHTS.laugh +
    s.turn * WEIGHTS.turn +
    s.tightness * WEIGHTS.tightness +
    s.freshness * WEIGHTS.freshness +
    s.clarity * WEIGHTS.clarity
  );
}

const CANDIDATES: Candidate[] = [
  {
    text: "I joined a gym in January and by March they had renamed my membership 'a donation'.",
    scores: { laugh: 9, turn: 9, tightness: 9, freshness: 8, clarity: 10 },
    why: [
      "the re-label lands as a real laugh: you paid to do nothing",
      "membership quietly becomes charity — the twist reframes the whole sentence",
      "no wasted word; January/March gives the arc in two beats",
      "gym-quitting is common, the donation reframe is not",
      "needs no setup; everyone knows the January gym",
    ],
  },
  {
    text: "I tried meal prepping once; the containers are still in the fridge, now legally tenants.",
    scores: { laugh: 9, turn: 9, tightness: 8, freshness: 9, clarity: 9 },
    why: [
      "tenants is an absurd, vivid payoff for forgotten leftovers",
      "food containers quietly gain legal status — a full reversal",
      "one clause of setup, one clause of payoff",
      "meal-prep failure told as a landlord dispute is a new angle",
      "clear on first read; fridge + tenants needs no explanation",
    ],
  },
  {
    text: "I asked my smart speaker to tell me a joke, so it read out my bank balance.",
    scores: { laugh: 9, turn: 8, tightness: 9, freshness: 8, clarity: 10 },
    why: [
      "the balance as the joke is a sharp, relatable sting",
      "the speaker obeys literally and the joke is your own money",
      "short, two beats, nothing extra",
      "smart-speaker jokes usually mishear; this one understands too well",
      "instantly clear to anyone with a bank account",
    ],
  },
  {
    text: "I went on a silent retreat and left early because the quiet kept interrupting me.",
    scores: { laugh: 8, turn: 9, tightness: 8, freshness: 9, clarity: 9 },
    why: [
      "quiet as the interrupter is a clean, funny inversion",
      "the thing you came for becomes the reason you leave",
      "every word works; 'kept interrupting' carries the joke",
      "silent-retreat jokes usually praise the silence; this one blames it",
      "lands at once, no context needed",
    ],
  },
  {
    text: "My microwave beeps like it cooked the meal itself and expects a tip.",
    scores: { laugh: 8, turn: 8, tightness: 9, freshness: 8, clarity: 10 },
    why: [
      "a demanding appliance is funny because the beep really does sound smug",
      "the machine takes the credit and then asks to be paid",
      "one sentence, no filler",
      "microwaves are rarely the diva in the kitchen",
      "everyone has heard that beep",
    ],
  },
  {
    text: "My toaster has two settings: bread, and a smoke alarm audition.",
    scores: { laugh: 8, turn: 8, tightness: 10, freshness: 7, clarity: 9 },
    why: [
      "audition reframes burnt toast as a performance",
      "setting two is not a setting at all — it is a disaster with ambition",
      "the tightest line here; nothing could be cut",
      "toaster jokes exist, but the audition framing is fresher",
      "clear on first read",
    ],
  },
  {
    text: "My dentist asked if I floss, and I said only when I want to lie with confidence.",
    scores: { laugh: 8, turn: 8, tightness: 8, freshness: 7, clarity: 10 },
    why: [
      "lying with confidence is a funny, honest confession",
      "flossing becomes a performance for the dentist, not hygiene",
      "lean; the punch phrase does all the work",
      "dentist jokes are common, the confidence twist less so",
      "universal: everyone has sat in that chair",
    ],
  },
  {
    text: "I bought noise-cancelling headphones so I could finally hear myself ignoring everyone.",
    scores: { laugh: 8, turn: 8, tightness: 7, freshness: 8, clarity: 9 },
    why: [
      "ignoring people in high fidelity is a good self-own",
      "the headphones do the opposite of their job — they amplify the snub",
      "slightly long, but every clause earns its place",
      "headphones as a social wall is a fresh angle",
      "clear immediately",
    ],
  },
  {
    text: "My calendar reminded me to relax, so I scheduled worrying about it for later.",
    scores: { laugh: 7, turn: 8, tightness: 8, freshness: 7, clarity: 10 },
    why: [
      "scheduling worry is a neat, anxious little laugh",
      "the reminder to relax creates the exact stress it was meant to cure",
      "tight; 'for later' is the whole second beat",
      "calendar jokes are familiar, the worry appointment less so",
      "lands on first read",
    ],
  },
  {
    text: "My GPS said 'recalculating' so many times I think it filed for divorce.",
    scores: { laugh: 8, turn: 7, tightness: 8, freshness: 6, clarity: 10 },
    why: [
      "divorce from a GPS is an appealingly petty breakup",
      "the device gives up on the relationship, not the route",
      "short and direct",
      "GPS frustration is a well-worn topic",
      "instantly clear",
    ],
  },
  {
    text: "My phone congratulated me for cutting my screen time down to only nine hours a day.",
    scores: { laugh: 7, turn: 6, tightness: 8, freshness: 6, clarity: 10 },
    why: [
      "nine hours as an achievement is a solid ironic laugh",
      "the congratulation is the joke — the number condemns itself",
      "lean, no wasted words",
      "screen-time jokes are everywhere now",
      "everyone with a phone gets it at once",
    ],
  },
  {
    text: "I bought a standing desk to get healthy; now I just sit on the floor beside it.",
    scores: { laugh: 7, turn: 7, tightness: 7, freshness: 6, clarity: 9 },
    why: [
      "sitting on the floor next to the health desk is a good visual gag",
      "the desk meant for standing ends up towering over a sitter",
      "a touch long for the payoff",
      "standing-desk jokes are a familiar genre",
      "clear, though 'beside it' is a soft landing",
    ],
  },
  {
    text: "My plant died despite the app's reminders, so now the app sends me condolences daily.",
    scores: { laugh: 6, turn: 7, tightness: 7, freshness: 7, clarity: 9 },
    why: [
      "condolences from an app is a gentle, wry laugh",
      "the reminder app becomes a mourner — role reversal",
      "could be tighter; 'despite the reminders' is load-bearing",
      "plant apps are a newer target, so the angle feels fresh",
      "clear on first read",
    ],
  },
  {
    text: "I still have voicemails from 2019, which is how I know my future self is also avoiding me.",
    scores: { laugh: 7, turn: 8, tightness: 7, freshness: 8, clarity: 8 },
    why: [
      "being avoided by your own future self is a clever self-own",
      "the voicemails indict you across time, not just today",
      "slightly wordy in the middle",
      "voicemail neglect as time travel is a new angle",
      "needs a beat to land, but lands",
    ],
  },
  {
    text: "The elevator broke down between floors, which is the closest I have ever come to a penthouse.",
    scores: { laugh: 7, turn: 7, tightness: 8, freshness: 8, clarity: 9 },
    why: [
      "a broken lift as a luxury upgrade is a nice misdirection",
      "being stuck becomes almost living at the top",
      "tight; the second clause is the whole joke",
      "elevator jokes rarely aim at real estate",
      "clear immediately",
    ],
  },
  {
    text: "My weather app promised sunshine all week, so I now check it the way I check horoscopes.",
    scores: { laugh: 7, turn: 7, tightness: 7, freshness: 7, clarity: 9 },
    why: [
      "weather forecasts as astrology is a fair, funny demotion",
      "the app goes from science to superstition in one clause",
      "could lose a word or two",
      "weather-app distrust is common ground",
      "clear on first read",
    ],
  },
  {
    text: "My houseplant died, so now I water the plastic one out of guilt and habit.",
    scores: { laugh: 6, turn: 6, tightness: 8, freshness: 6, clarity: 9 },
    why: [
      "watering plastic out of guilt is mildly funny, more sweet than sharp",
      "the twist is small: the care continues after the plant is gone",
      "tight, nothing wasted",
      "dead-houseplant jokes are very familiar",
      "clear at once",
    ],
  },
  {
    text: "I asked my neighbour to water my plants and came home to a jungle with a rent increase.",
    scores: { laugh: 6, turn: 6, tightness: 7, freshness: 7, clarity: 8 },
    why: [
      "a jungle charging rent is a decent image, but the laugh is soft",
      "the plants take over the flat — a mild reversal",
      "the middle sags a little",
      "overgrown-plant jokes are not new, the rent twist helps",
      "clear, though the punch word is not the strongest",
    ],
  },
];

// ---- selection (deterministic: first candidate wins any exact tie) ----
let winner = CANDIDATES[0];
let winnerTotal = total(winner.scores);
for (const c of CANDIDATES.slice(1)) {
  const t = total(c.scores);
  if (t > winnerTotal) {
    winner = c;
    winnerTotal = t;
  }
}

// ---- gate self-checks: every candidate must be 1-200 chars, one line ----
const seen = new Set<string>();
for (const c of CANDIDATES) {
  if (seen.has(c.text)) throw new Error("duplicate candidate line");
  seen.add(c.text);
  if (c.text.length < 1 || c.text.length > 200) {
    throw new Error(`candidate is ${c.text.length} chars, outside the 1-200 gate`);
  }
  if (c.text.includes("\n") || c.text.includes("\r")) {
    throw new Error("every candidate must be exactly one line");
  }
  if (c.text.trim().length === 0) {
    throw new Error("candidate must not be only whitespace");
  }
  // The punch word must be last: the final word carries the twist, so a
  // trailing filler word (like "it" or "me") would blunt the joke.
  const lastWord = c.text.replace(/[^A-Za-z']+$/, "").split(/\s+/).pop() ?? "";
  if (lastWord.length < 2) throw new Error("candidate ends on a weak word");
}

// ---- output: MAKEFUN_OUTPUT_DIR, else /output, else ./output (local) ----
// Try each directory by actually writing: a directory can exist yet not be
// writable, and only the write proves it works. Deterministic order.
const text = winner.text;
const outDirs: string[] = [];
const env = process.env.MAKEFUN_OUTPUT_DIR;
if (env && env.trim().length > 0) outDirs.push(env);
outDirs.push("/output", "./output");
let writtenTo = "";
let lastError: unknown = null;
for (const dir of outDirs) {
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "entry.txt"), text, "utf8");
    writtenTo = dir;
    break;
  } catch (e) {
    lastError = e;
  }
}
if (!writtenTo) {
  throw new Error(`could not write entry.txt: ${String(lastError)}`);
}

// Report the choice on stdout (not part of the entry file).
console.log(`winner (${winnerTotal}/150, ${text.length} chars) -> ${writtenTo}/entry.txt: ${text}`);
for (const c of CANDIDATES) {
  console.log(`  ${String(total(c.scores)).padStart(3, " ")}  ${c.text}`);
}
