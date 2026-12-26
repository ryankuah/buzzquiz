import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { paletteFromImage } from "../src/lib/palette";
import { parseQuiz, type Quiz, type TypefaceId } from "../src/lib/quiz";
import { questionTemplatePlan } from "../src/lib/templates";

type SourceCell = {
  file: string;
  columns: number;
  rows: number;
  cell: number;
};

type Archetype = "curious" | "bold" | "warm" | "driven";

type FeaturedSpec = {
  slug: string;
  id: string;
  shortTitle: string;
  tagline: string;
  subject: string;
  basis: string;
  title: string;
  description: string;
  typeface: TypefaceId;
  previewSheet: string;
  previewRow: number;
  scene: SourceCell;
  decorations: [SourceCell, SourceCell, SourceCell, SourceCell];
  results: Array<{
    id: Archetype;
    title: string;
    description: string;
    portrait: SourceCell;
    profile: {
      headline: string;
      traits: [string, string, string];
      paragraphs: [string, string];
    };
  }>;
  questions: Array<{
    text: string;
    hero: SourceCell | null;
    answers: Array<{
      text: string;
      resultId: Archetype;
      secondaryResultId: Archetype | null;
      personalityNote: string;
      picture: SourceCell;
    }>;
  }>;
};

const grid4 = (file: string, cell: number): SourceCell => ({
  file,
  columns: 4,
  rows: 4,
  cell,
});
const scene2 = (file: string, cell: number): SourceCell => ({
  file,
  columns: 2,
  rows: 2,
  cell,
});
const studio = (cell: number): SourceCell => ({
  file: "public/art/quiz-illustrations-v1.webp",
  columns: 4,
  rows: 5,
  cell,
});

const specs: FeaturedSpec[] = [
  {
    slug: "pasta-problem",
    id: "11111111-4000-4000-8000-000000000001",
    shortTitle: "Pasta shape × problem solving",
    tagline: "What your mild workplace chaos reveals",
    subject: "which pasta shape matches your personality",
    basis: "how you tackle a problem",
    title:
      "Which pasta shape matches your personality, based on how you tackle a problem?",
    description:
      "Five minor emergencies. One painfully accurate carbohydrate verdict.",
    typeface: "techy",
    previewSheet: "pantry",
    previewRow: 0,
    scene: scene2("assets/scene-bank/home.webp", 3),
    decorations: [
      grid4("assets/decoration-bank/bakery.webp", 0),
      grid4("assets/decoration-bank/bakery.webp", 1),
      grid4("assets/decoration-bank/bakery.webp", 2),
      grid4("assets/decoration-bank/bakery.webp", 3),
    ],
    results: [
      {
        id: "bold",
        title: "Farfalle",
        description:
          "Dramatic bow-tie energy. You skip the instructions, invent two extra steps purely for flair, and somehow pull it off right before anyone notices you were winging it.",
        portrait: grid4("public/art/category-portraits/v1/pantry.webp", 0),
        profile: {
          headline: "Skipped the manual. Still wants applause.",
          traits: ["Main-character flair", "Improviser", "Mildly chaotic"],
          paragraphs: [
            "You treat a simple fix like an opening night. Why follow a boring three-step checklist when you can improvise a theatrical workaround at 90% speed?",
            "Classic Farfalle: slightly impractical, occasionally undercooked in the middle, and still the first shape everyone points to on the menu.",
          ],
        },
      },
      {
        id: "curious",
        title: "Fusilli",
        description:
          "Certified spiral brain. You said you'd take a quick five-minute look and emerged an hour later with four side quests, three edge cases, and a suspiciously good theory.",
        portrait: grid4("public/art/category-portraits/v1/pantry.webp", 1),
        profile: {
          headline: "Has never taken a straight line in their life.",
          traits: ["Spiral brain", "Deep-dive addict", "Oddly thorough"],
          paragraphs: [
            "You physically cannot fix something without understanding why it broke in 2019 first. Your detours annoy everyone right up until one of them saves the day.",
            "Pure Fusilli: twisted, impossible to hurry, and weirdly unmatched at hanging onto every tiny detail everyone else drops.",
          ],
        },
      },
      {
        id: "driven",
        title: "Penne",
        description:
          "All structure, zero fluff. You think you're pretty relaxed, which is hilarious to anyone who has watched you colour-code a 15-minute errand and quietly time everyone.",
        portrait: grid4("public/art/category-portraits/v1/pantry.webp", 2),
        profile: {
          headline: "Thinks they're chill. Owns three label makers.",
          traits: ["Aggressive planner", "No fluff", "Secretly judging"],
          paragraphs: [
            "You spot an inefficient system from across the room and have to sit on your hands not to reorganise it. If there isn't a checklist yet, there will be in ninety seconds.",
            "Unmistakably Penne: clean edges, built for maximum efficiency, and genuinely offended by sloppy execution.",
          ],
        },
      },
      {
        id: "warm",
        title: "Conchiglie",
        description:
          "Literally a tiny scoop holding the whole mess together. You say 'no worries!' at least six times a day while quietly carrying three people's half-finished tasks.",
        portrait: grid4("public/art/category-portraits/v1/pantry.webp", 3),
        profile: {
          headline: "Says 'no worries' while having many worries.",
          traits: ["Quietly carrying", "Diplomacy pro", "Secretly tired"],
          paragraphs: [
            "You notice who is drowning before they say a word and smoothly patch the gap without making a scene. Then you insist it was nothing when it was definitely something.",
            "Total Conchiglie: warm, dependable, and constantly catching all the extra sauce everyone else spills.",
          ],
        },
      },
    ],
    questions: [
      {
        text: "A chaotic group project lands in your lap. Opening move?",
        hero: studio(5),
        answers: [
          {
            text: "Sketch a wild draft before anyone agrees",
            resultId: "bold",
            secondaryResultId: null,
            personalityNote:
              "Jumps straight into making something flashy before the requirements even exist.",
            picture: grid4(
              "assets/question-bank/behaviour/working-together.webp",
              0,
            ),
          },
          {
            text: "Build a colour-coded task board immediately",
            resultId: "driven",
            secondaryResultId: null,
            personalityNote:
              "Starts assigning owners and deadlines before anyone finishes their coffee.",
            picture: grid4(
              "assets/question-bank/behaviour/working-together.webp",
              1,
            ),
          },
          {
            text: "Set a timer and overthink the schedule",
            resultId: "curious",
            secondaryResultId: null,
            personalityNote:
              "Turns time-boxing into a minor philosophical investigation.",
            picture: grid4(
              "assets/question-bank/behaviour/working-together.webp",
              2,
            ),
          },
          {
            text: "Quietly hand everyone the notes they forgot",
            resultId: "warm",
            secondaryResultId: null,
            personalityNote:
              "Prepared backup folders for adults who definitely should have brought their own.",
            picture: grid4(
              "assets/question-bank/behaviour/working-together.webp",
              3,
            ),
          },
        ],
      },
      {
        text: "Your desk looks like a crime scene. What gets fixed first?",
        hero: null,
        answers: [
          {
            text: "Untangle and coil every single loose cable",
            resultId: "curious",
            secondaryResultId: "driven",
            personalityNote:
              "Cannot concentrate while a single charging cord is misbehaving.",
            picture: grid4(
              "assets/question-bank/behaviour/digital-routines.webp",
              8,
            ),
          },
          {
            text: "Shove the pile aside to clear one notebook spot",
            resultId: "bold",
            secondaryResultId: "warm",
            personalityNote:
              "Creates a tiny peaceful island inside an active disaster zone.",
            picture: grid4(
              "assets/question-bank/behaviour/digital-routines.webp",
              11,
            ),
          },
        ],
      },
      {
        text: "Everyone is completely stuck. What do you grab?",
        hero: null,
        answers: [
          {
            text: "Index cards to brutally rank every option",
            resultId: "driven",
            secondaryResultId: null,
            personalityNote:
              "Immediately introduces a scoring rubric to a casual brainstorm.",
            picture: grid4(
              "assets/question-bank/behaviour/working-together.webp",
              8,
            ),
          },
          {
            text: "The whiteboard marker—stand back",
            resultId: "bold",
            secondaryResultId: null,
            personalityNote:
              "Claims the front of the room with zero plan and total confidence.",
            picture: grid4(
              "assets/question-bank/behaviour/working-together.webp",
              9,
            ),
          },
          {
            text: "Cardboard and tape for a scrappy prototype",
            resultId: "warm",
            secondaryResultId: null,
            personalityNote:
              "Gives everyone something real to react to so the awkward silence ends.",
            picture: grid4(
              "assets/question-bank/behaviour/working-together.webp",
              10,
            ),
          },
          {
            text: "A thick reference book for a 40-minute detour",
            resultId: "curious",
            secondaryResultId: null,
            personalityNote:
              "Disappears into background reading right when a quick decision was requested.",
            picture: grid4(
              "assets/question-bank/behaviour/working-together.webp",
              11,
            ),
          },
        ],
      },
      {
        text: "One hour to prepare before a big deadline. Your play?",
        hero: studio(3),
        answers: [
          {
            text: "Draw an unnecessarily pretty mind map",
            resultId: "curious",
            secondaryResultId: "warm",
            personalityNote:
              "Spends twelve critical minutes picking the nicest pen colour for the diagram.",
            picture: grid4(
              "assets/question-bank/behaviour/working-together.webp",
              5,
            ),
          },
          {
            text: "Speed-run practice puzzles till it clicks",
            resultId: "bold",
            secondaryResultId: "driven",
            personalityNote:
              "Pure adrenaline trial-and-error under a ticking clock.",
            picture: grid4(
              "assets/question-bank/behaviour/working-together.webp",
              7,
            ),
          },
        ],
      },
      {
        text: "A friend ropes you into fixing up an old room. Your job?",
        hero: null,
        answers: [
          {
            text: "Sand one shelf for two hours in peaceful silence",
            resultId: "warm",
            secondaryResultId: null,
            personalityNote:
              "Happily takes the repetitive thankless job so nobody else has to.",
            picture: grid4(
              "assets/question-bank/behaviour/daily-choices.webp",
              12,
            ),
          },
          {
            text: "Agonise over four identical off-white paint swatches",
            resultId: "curious",
            secondaryResultId: null,
            personalityNote:
              "Swears 'Warm Alabaster' and 'Cloud Linen' have completely different vibes.",
            picture: grid4(
              "assets/question-bank/behaviour/daily-choices.webp",
              13,
            ),
          },
          {
            text: "Swap the door handle without reading the manual",
            resultId: "bold",
            secondaryResultId: null,
            personalityNote:
              "Ends up with two mysterious leftover screws and calls it a win.",
            picture: grid4(
              "assets/question-bank/behaviour/daily-choices.webp",
              14,
            ),
          },
          {
            text: "Measure the curtains twice and trust nobody else",
            resultId: "driven",
            secondaryResultId: null,
            personalityNote:
              "Quietly re-measures after someone else already did it.",
            picture: grid4(
              "assets/question-bank/behaviour/daily-choices.webp",
              15,
            ),
          },
        ],
      },
    ],
  },
  {
    slug: "urban-bird",
    id: "11111111-4000-4000-8000-000000000002",
    shortTitle: "Urban bird × group-chat energy",
    tagline: "Pigeon, Crow, Cockatoo, or Mallard?",
    subject: "which urban bird matches your personality",
    basis: "your group-chat energy",
    title:
      "Which urban bird matches your personality, based on your group-chat energy?",
    description:
      "Your friends already know which city bird you are. Time to admit it.",
    typeface: "rounded",
    previewSheet: "wildlife",
    previewRow: 2,
    scene: scene2("assets/scene-bank/city-travel.webp", 3),
    decorations: [
      grid4("assets/decoration-bank/outdoors.webp", 4),
      grid4("assets/decoration-bank/outdoors.webp", 5),
      grid4("assets/decoration-bank/outdoors.webp", 6),
      grid4("assets/decoration-bank/outdoors.webp", 7),
    ],
    results: [
      {
        id: "warm",
        title: "Pigeon",
        description:
          "Thrives on mild chaos and lukewarm carbs. Unbothered, slightly feral, and guaranteed to show up ten minutes early if somebody mentions free snacks.",
        portrait: grid4("public/art/category-portraits/v1/wildlife.webp", 8),
        profile: {
          headline: "Unbothered, loyal, and motivated by carbs.",
          traits: ["Mildly feral", "Zero ego", "Always down"],
          paragraphs: [
            "You can adapt to any group, any venue, and any questionable last-minute change of plans. You don't need luxury—just good company and a plate of chips.",
            "Iconic Pigeon energy: underestimated by strangers, weirdly resilient, and somehow the reason the whole flock still hangs out.",
          ],
        },
      },
      {
        id: "curious",
        title: "Crow",
        description:
          "Suspiciously observant and capable of holding a petty grudge from 2022. You lurk in the chat for three days, then drop one unhinged meme that nails the whole situation.",
        portrait: grid4("public/art/category-portraits/v1/wildlife.webp", 9),
        profile: {
          headline: "Remembers everything. Collects weird trivia.",
          traits: ["Petty memory", "Lurker sniper", "Shiny-thing brain"],
          paragraphs: [
            "You don't talk the most, which fools people into thinking you aren't tracking every single subplot. If you bring a friend a gift, it's strangely specific and mildly ominous.",
            "Peak Crow behaviour: sharp, selective about who gets your loyalty, and way too smart to fall for bad plans.",
          ],
        },
      },
      {
        id: "bold",
        title: "Cockatoo",
        description:
          "Zero indoor voice and proud of it. You arrive loud, derail a calm evening purely to see what happens, and get completely forgiven because you're entertaining.",
        portrait: grid4("public/art/category-portraits/v1/wildlife.webp", 10),
        profile: {
          headline: "Zero indoor voice. Maximum entertainment.",
          traits: ["Loud entrance", "Chaos gremlin", "Oddly charming"],
          paragraphs: [
            "You have never once sent a single text when six rapid-fire messages in all caps would do. Subtlety feels like a wasted opportunity.",
            "Undeniably a Cockatoo: bright, chaotic, mildly destructive to a quiet room, and impossible to stay mad at.",
          ],
        },
      },
      {
        id: "driven",
        title: "Mallard",
        description:
          "Looks serenely put-together on the surface while paddling furiously underneath. You've already checked the parking situation, booked the table, and made a poll.",
        portrait: grid4("public/art/category-portraits/v1/wildlife.webp", 11),
        profile: {
          headline: "Calm face. Paddling furiously underneath.",
          traits: ["Poll creator", "Secretly stressed", "Logistics boss"],
          paragraphs: [
            "Without you, the group chat would still be saying 'sometime next week?' in November. You act breezy about plans that took you forty minutes to coordinate.",
            "Pure Mallard: gliding smoothly across the pond while silently doing all the operational heavy lifting.",
          ],
        },
      },
    ],
    questions: [
      {
        text: "You join a chaotic group video call. First move?",
        hero: studio(8),
        answers: [
          {
            text: "Shove a pet straight into the webcam",
            resultId: "warm",
            secondaryResultId: null,
            personalityNote:
              "Instantly improves morale by letting an animal hijack the call.",
            picture: grid4(
              "assets/question-bank/behaviour/digital-routines.webp",
              0,
            ),
          },
          {
            text: "Hold up a deeply unhinged doodle",
            resultId: "curious",
            secondaryResultId: null,
            personalityNote:
              "Brings bizarre visual props to a completely normal catch-up.",
            picture: grid4(
              "assets/question-bank/behaviour/digital-routines.webp",
              1,
            ),
          },
          {
            text: "Launch into an unsolicited guitar riff",
            resultId: "bold",
            secondaryResultId: null,
            personalityNote:
              "Turns every muted silence into an impromptu live performance.",
            picture: grid4(
              "assets/question-bank/behaviour/digital-routines.webp",
              2,
            ),
          },
          {
            text: "Raise a mug and steer everyone back on topic",
            resultId: "driven",
            secondaryResultId: null,
            personalityNote:
              "Calmly runs a casual friend call like a crisp stand-up meeting.",
            picture: grid4(
              "assets/question-bank/behaviour/digital-routines.webp",
              3,
            ),
          },
        ],
      },
      {
        text: "You walk into a party where you only know the host.",
        hero: null,
        answers: [
          {
            text: "Wave wildly across the room to lock eyes",
            resultId: "bold",
            secondaryResultId: "warm",
            personalityNote:
              "Announces their arrival at full volume so the awkward part ends fast.",
            picture: grid4(
              "assets/question-bank/behaviour/meeting-new-people.webp",
              0,
            ),
          },
          {
            text: "Hide by the vinyl crate and study the sleeves",
            resultId: "curious",
            secondaryResultId: "driven",
            personalityNote:
              "Uses curated physical media as social camouflage.",
            picture: grid4(
              "assets/question-bank/behaviour/meeting-new-people.webp",
              3,
            ),
          },
        ],
      },
      {
        text: "Your friend lands their dream job. How do you celebrate?",
        hero: null,
        answers: [
          {
            text: "Write a weirdly specific, heartfelt card",
            resultId: "curious",
            secondaryResultId: null,
            personalityNote:
              "References an inside joke from four years ago that makes them tear up.",
            picture: grid4("assets/question-bank/behaviour/friendship.webp", 0),
          },
          {
            text: "Show up with a tray of emergency brownies",
            resultId: "warm",
            secondaryResultId: null,
            personalityNote:
              "Expresses deep affection almost exclusively through baked goods.",
            picture: grid4("assets/question-bank/behaviour/friendship.webp", 1),
          },
          {
            text: "Arrive with an obnoxious amount of balloons",
            resultId: "bold",
            secondaryResultId: null,
            personalityNote:
              "Makes sure the entire street knows a celebration is happening.",
            picture: grid4("assets/question-bank/behaviour/friendship.webp", 2),
          },
          {
            text: "Direct everyone into formation for the group photo",
            resultId: "driven",
            secondaryResultId: null,
            personalityNote:
              "Refuses to let a milestone pass without properly lit documentation.",
            picture: grid4("assets/question-bank/behaviour/friendship.webp", 3),
          },
        ],
      },
      {
        text: "Game night is at yours in twenty minutes. Priority one?",
        hero: studio(6),
        answers: [
          {
            text: "Wire up the projector like a stadium event",
            resultId: "bold",
            secondaryResultId: "driven",
            personalityNote:
              "Over-engineers the living room AV setup for a casual Tuesday.",
            picture: grid4(
              "assets/question-bank/behaviour/digital-routines.webp",
              15,
            ),
          },
          {
            text: "Put out three massive snack bowls and relax",
            resultId: "curious",
            secondaryResultId: "warm",
            personalityNote:
              "Knows that unlimited crisps solve 95% of hosting stress.",
            picture: grid4(
              "assets/question-bank/behaviour/digital-routines.webp",
              14,
            ),
          },
        ],
      },
      {
        text: "Someone brings an unannounced +1 to dinner. Your reaction?",
        hero: null,
        answers: [
          {
            text: "Set an extra place without breaking stride",
            resultId: "driven",
            secondaryResultId: null,
            personalityNote:
              "Handles sudden headcount changes like a seasoned restaurant manager.",
            picture: grid4("assets/question-bank/behaviour/hosting.webp", 0),
          },
          {
            text: "Slice the loaf slightly thinner so nobody notices",
            resultId: "warm",
            secondaryResultId: null,
            personalityNote:
              "Quietly performs portion-control diplomacy behind the scenes.",
            picture: grid4("assets/question-bank/behaviour/hosting.webp", 1),
          },
          {
            text: "Rearrange the whole table layout mid-chat",
            resultId: "curious",
            secondaryResultId: null,
            personalityNote:
              "Treats an extra guest as a fascinating spatial-optimisation problem.",
            picture: grid4("assets/question-bank/behaviour/hosting.webp", 2),
          },
          {
            text: "Drag over a wobbly stool and yell 'squeeze in!'",
            resultId: "bold",
            secondaryResultId: null,
            personalityNote:
              "Turns minor logistical chaos into instant chaotic hospitality.",
            picture: grid4("assets/question-bank/behaviour/hosting.webp", 3),
          },
        ],
      },
    ],
  },
  {
    slug: "coffee-order",
    id: "11111111-4000-4000-8000-000000000003",
    shortTitle: "Coffee order × café habits",
    tagline: "What your pastry impulse-buy gives away",
    subject: "which coffee order matches your personality",
    basis: "your café habits",
    title:
      "Which coffee order matches your personality, based on your café habits?",
    description:
      "Pick a seat, a brewer, and the pastry you swore you weren't getting.",
    typeface: "storybook",
    previewSheet: "cafe",
    previewRow: 1,
    scene: scene2("assets/scene-bank/cafes.webp", 0),
    decorations: [
      grid4("assets/decoration-bank/coffee-shop.webp", 0),
      grid4("assets/decoration-bank/coffee-shop.webp", 1),
      grid4("assets/decoration-bank/coffee-shop.webp", 2),
      grid4("assets/decoration-bank/coffee-shop.webp", 3),
    ],
    results: [
      {
        id: "driven",
        title: "Espresso",
        description:
          "Sends three-word emails with zero exclamation marks and genuinely thinks that's warm. You know what you want, you're already moving, and small talk costs valuable minutes.",
        portrait: grid4("public/art/category-portraits/v1/cafe.webp", 4),
        profile: {
          headline: "No exclamation marks. Refuses to elaborate.",
          traits: ["Zero small talk", "High voltage", "Weirdly respected"],
          paragraphs: [
            "You walk up to the counter already knowing your order and quietly die inside behind anyone who asks 'what's good here?'. Efficiency is your love language.",
            "Pure Espresso: concentrated, slightly intimidating before 9am, and somehow the person everyone calls when things actually matter.",
          ],
        },
      },
      {
        id: "warm",
        title: "Cappuccino",
        description:
          "The friend who says 'let's catch up soon!' and actually sends a calendar invite with three time options. Warm, dependable, and quietly keeping everyone's mood afloat.",
        portrait: grid4("public/art/category-portraits/v1/cafe.webp", 5),
        profile: {
          headline: "Actually follows through on 'let's catch up'.",
          traits: ["Cosy energy", "Reliable friend", "Secretly structured"],
          paragraphs: [
            "You remember everyone's drink order, save the good booth, and somehow turn a 20-minute coffee run into a two-hour therapy session.",
            "Total Cappuccino: balanced, comforting, and classic for a reason—even if you occasionally get cinnamon on your nose.",
          ],
        },
      },
      {
        id: "bold",
        title: "Iced latte",
        description:
          "Ordering iced coffee in sideways rain purely as a lifestyle choice. You are chronically six minutes late, holding a full cup, and somehow still the fun one.",
        portrait: grid4("public/art/category-portraits/v1/cafe.webp", 6),
        profile: {
          headline: "Six minutes late, holding an iced coffee.",
          traits: ["Weather-proof", "Impulse buyer", "Fun trouble"],
          paragraphs: [
            "You swore you were only stopping in for a quick caffeine hit, then left with a full meal and a new acquaintance. Restraint is for other people.",
            "Classic Iced Latte: loud ice rattle, questionable timing, and an undeniable boost to any room you walk into.",
          ],
        },
      },
      {
        id: "curious",
        title: "Pour-over",
        description:
          "Owns a kitchen scale specifically for beans and will politely correct someone's water temperature. You think you're low-key; your friends think you run a small lab.",
        portrait: grid4("public/art/category-portraits/v1/cafe.webp", 7),
        profile: {
          headline: "Has strong opinions about water temperature.",
          traits: ["Quietly picky", "Taste snob", "Niche researcher"],
          paragraphs: [
            "You read the origin notes on the bag and notice when a café changes milk brands. You're not pretentious—you just deeply respect the craft, okay?",
            "Unmistakably Pour-Over: patient, hyper-specific, and willing to wait eight extra minutes for something 4% better.",
          ],
        },
      },
    ],
    questions: [
      {
        text: "You walk into a busy café solo. Where are you sitting?",
        hero: studio(4),
        answers: [
          {
            text: "Window counter—laptop out, zero eye contact",
            resultId: "driven",
            secondaryResultId: null,
            personalityNote:
              "Treats a cosy neighbourhood café like a focused solo cockpit.",
            picture: grid4(
              "assets/question-bank/food-travel/13-cafe-counter.webp",
              12,
            ),
          },
          {
            text: "The velvet booth, saving room for friends",
            resultId: "warm",
            secondaryResultId: null,
            personalityNote:
              "Claims the softest real estate in the building for comfort and company.",
            picture: grid4(
              "assets/question-bank/food-travel/13-cafe-counter.webp",
              13,
            ),
          },
          {
            text: "Pavement table for prime people-watching",
            resultId: "bold",
            secondaryResultId: null,
            personalityNote:
              "Needs a front-row seat to sidewalk drama regardless of temperature.",
            picture: grid4(
              "assets/question-bank/food-travel/13-cafe-counter.webp",
              14,
            ),
          },
          {
            text: "Long communal table to eavesdrop subtly",
            resultId: "curious",
            secondaryResultId: null,
            personalityNote:
              "Pretends to read while absorbing three neighbouring conversations.",
            picture: grid4(
              "assets/question-bank/food-travel/13-cafe-counter.webp",
              15,
            ),
          },
        ],
      },
      {
        text: "Brewing coffee at home on a slow Sunday. Pick your weapon.",
        hero: null,
        answers: [
          {
            text: "Stovetop moka pot—loud, dramatic, chaotic",
            resultId: "bold",
            secondaryResultId: "warm",
            personalityNote:
              "Prefers kitchen gear that hisses violently to announce breakfast.",
            picture: grid4(
              "assets/question-bank/food-travel/13-cafe-counter.webp",
              0,
            ),
          },
          {
            text: "Glass siphon that looks like a chemistry lab",
            resultId: "curious",
            secondaryResultId: "driven",
            personalityNote:
              "Will happily wash six delicate glass parts for one elite cup.",
            picture: grid4(
              "assets/question-bank/food-travel/13-cafe-counter.webp",
              2,
            ),
          },
        ],
      },
      {
        text: "You swore you'd 'just get coffee.' Which cake breaks you?",
        hero: null,
        answers: [
          {
            text: "Carrot cake—it basically counts as a vegetable",
            resultId: "warm",
            secondaryResultId: null,
            personalityNote:
              "Expert at wholesome self-deception around morning frosting.",
            picture: grid4(
              "assets/question-bank/food-travel/13-cafe-counter.webp",
              4,
            ),
          },
          {
            text: "Black Forest cake at 10am with zero shame",
            resultId: "bold",
            secondaryResultId: null,
            personalityNote:
              "Refuses to let arbitrary clock rules police chocolate intake.",
            picture: grid4(
              "assets/question-bank/food-travel/13-cafe-counter.webp",
              5,
            ),
          },
          {
            text: "Basque cheesecake—the burnt top is the point",
            resultId: "curious",
            secondaryResultId: null,
            personalityNote:
              "Immediately gravitates to whichever dessert sounds most artisanal.",
            picture: grid4(
              "assets/question-bank/food-travel/13-cafe-counter.webp",
              6,
            ),
          },
          {
            text: "Lemon drizzle—clean, sharp, no messy frosting",
            resultId: "driven",
            secondaryResultId: null,
            personalityNote:
              "Picks the pastry with the best flavour-to-napkin ratio.",
            picture: grid4(
              "assets/question-bank/food-travel/13-cafe-counter.webp",
              7,
            ),
          },
        ],
      },
      {
        text: "Impulse bakery grab while waiting for your name?",
        hero: studio(10),
        answers: [
          {
            text: "Cardamom knot—instantly feels European",
            resultId: "curious",
            secondaryResultId: "warm",
            personalityNote:
              "One bite away from buying a linen apron and moving to Stockholm.",
            picture: grid4("assets/question-bank/personality/brunch.webp", 3),
          },
          {
            text: "Kouign-amann—pure caramelised butter chaos",
            resultId: "bold",
            secondaryResultId: "driven",
            personalityNote:
              "Goes straight for the crunchiest, highest-stakes pastry on the tray.",
            picture: grid4("assets/question-bank/personality/brunch.webp", 0),
          },
        ],
      },
      {
        text: "You stayed past noon. What's the café lunch order?",
        hero: null,
        answers: [
          {
            text: "Spinach quiche—fork-only, back to work",
            resultId: "driven",
            secondaryResultId: null,
            personalityNote:
              "Evaluates lunch strictly on whether one hand stays free for typing.",
            picture: grid4(
              "assets/question-bank/food-travel/13-cafe-counter.webp",
              8,
            ),
          },
          {
            text: "Croque monsieur drowning in browned cheese",
            resultId: "bold",
            secondaryResultId: null,
            personalityNote:
              "Commits fully to a post-lunch nap and regrets nothing.",
            picture: grid4(
              "assets/question-bank/food-travel/13-cafe-counter.webp",
              9,
            ),
          },
          {
            text: "Stuffed jacket potato for maximum comfort",
            resultId: "warm",
            secondaryResultId: null,
            personalityNote:
              "Wants lunch to feel like a warm blanket with chives on top.",
            picture: grid4(
              "assets/question-bank/food-travel/13-cafe-counter.webp",
              10,
            ),
          },
          {
            text: "Tomato galette I'll definitely photograph first",
            resultId: "curious",
            secondaryResultId: null,
            personalityNote:
              "Nobody is allowed to touch the table until the overhead shot is done.",
            picture: grid4(
              "assets/question-bank/food-travel/13-cafe-counter.webp",
              11,
            ),
          },
        ],
      },
    ],
  },
  {
    slug: "city-saturday",
    id: "11111111-4000-4000-8000-000000000004",
    shortTitle: "City × your ideal Saturday",
    tagline: "Relocation advice from your day off",
    subject: "which city you belong in",
    basis: "your ideal Saturday",
    title: "Which city you belong in, based on your ideal Saturday?",
    description:
      "Tell us how you spend a free Saturday and we'll judge your postcode.",
    typeface: "elegant",
    previewSheet: "destinations",
    previewRow: 0,
    scene: scene2("assets/scene-bank/coasts.webp", 3),
    decorations: [
      grid4("assets/decoration-bank/travel.webp", 4),
      grid4("assets/decoration-bank/travel.webp", 5),
      grid4("assets/decoration-bank/travel.webp", 6),
      grid4("assets/decoration-bank/travel.webp", 7),
    ],
    results: [
      {
        id: "curious",
        title: "Paris",
        description:
          "Romanticises buying a loaf of bread like it's an indie film. You have deeply specific opinions about lighting, bookstores, and why everyone else's itinerary is too rushed.",
        portrait: grid4(
          "public/art/category-portraits/v1/destinations.webp",
          0,
        ),
        profile: {
          headline: "Romanticises errands like an arthouse film.",
          traits: ["Bookshop drifter", "Quietly snobby", "Aesthetic radar"],
          paragraphs: [
            "You can turn a twenty-minute walk into a two-hour detour because a doorway looked interesting. Honestly, your taste is great—you just know it a little too well.",
            "Pure Paris: unhurried, slightly judgy about bad coffee, and happiest when a Saturday has zero spreadsheet energy.",
          ],
        },
      },
      {
        id: "bold",
        title: "Sydney",
        description:
          "Already finished a 7am walk before anyone else woke up and will casually mention it twice before lunch. Sun-powered, upbeat, and aggressively outdoorsy on weekends.",
        portrait: grid4(
          "public/art/category-portraits/v1/destinations.webp",
          1,
        ),
        profile: {
          headline: "Did a 7am walk and will mention it twice.",
          traits: ["Sun-powered", "Too energetic", "Main-character vibes"],
          paragraphs: [
            "Your idea of 'taking it easy' still involves twelve thousand steps, fresh flowers, and spontaneous plans by noon. Rain feels like a personal insult.",
            "Peak Sydney: bright, bold, effortlessly social, and somehow always carrying a tote bag that looks curated.",
          ],
        },
      },
      {
        id: "warm",
        title: "London",
        description:
          "Complains about the weather as a bonding ritual, then happily lingers in a cosy spot for four straight hours anyway. Dry humour, elite loyalty, undefeated rainy-day game.",
        portrait: grid4(
          "public/art/category-portraits/v1/destinations.webp",
          2,
        ),
        profile: {
          headline: "Elite rainy-day game. Mildly sarcastic.",
          traits: ["Dry humour", "Cosy loyalist", "Zero rush"],
          paragraphs: [
            "A sudden downpour doesn't ruin your Saturday—it validates your whole aesthetic. You're the friend who turns cancelled plans into the best afternoon of the month.",
            "Total London: understated, sharply funny, and permanently one step away from tea, takeaway, and a long chat.",
          ],
        },
      },
      {
        id: "driven",
        title: "New York City",
        description:
          "Walks at six kilometres an hour on a day off and gets visibly annoyed behind slow tourists. You call a four-stop Saturday with two errands and brunch 'doing nothing.'",
        portrait: grid4(
          "public/art/category-portraits/v1/destinations.webp",
          3,
        ),
        profile: {
          headline: "Walks too fast on a relaxing day off.",
          traits: ["Speed walker", "Booked & busy", "High standards"],
          paragraphs: [
            "Even your rest days have pacing, momentum, and a suspiciously optimised route. You love spontaneity—as long as it's efficient and worth leaving the apartment for.",
            "Unmistakably New York: sharp, restless, secretly ambitious about leisure, and allergic to wasting a good Saturday.",
          ],
        },
      },
    ],
    questions: [
      {
        text: "Saturday has zero alarms. What actually gets you moving?",
        hero: studio(2),
        answers: [
          {
            text: "Hand-brewing coffee like a slow-living reel",
            resultId: "curious",
            secondaryResultId: null,
            personalityNote:
              "Refuses to start the weekend without a slightly theatrical beverage ritual.",
            picture: grid4(
              "assets/question-bank/behaviour/weekend-together.webp",
              4,
            ),
          },
          {
            text: "Reading the paper for ninety unhurried minutes",
            resultId: "warm",
            secondaryResultId: null,
            personalityNote:
              "Treats Saturday morning inertia as a protected human right.",
            picture: grid4(
              "assets/question-bank/behaviour/weekend-together.webp",
              5,
            ),
          },
          {
            text: "Rolling out a yoga mat so I can brag by 9am",
            resultId: "bold",
            secondaryResultId: null,
            personalityNote:
              "Needs an early wellness win to feel superior for the next twelve hours.",
            picture: grid4(
              "assets/question-bank/behaviour/weekend-together.webp",
              6,
            ),
          },
          {
            text: "Firing up the waffle iron for a full spread",
            resultId: "driven",
            secondaryResultId: null,
            personalityNote:
              "Turns weekend breakfast into an ambitious production with toppings.",
            picture: grid4(
              "assets/question-bank/behaviour/weekend-together.webp",
              7,
            ),
          },
        ],
      },
      {
        text: "Sudden downpour kills your outdoor plans. Now what?",
        hero: null,
        answers: [
          {
            text: "Board games that get weirdly competitive",
            resultId: "bold",
            secondaryResultId: "warm",
            personalityNote:
              "Starts friendly, ends debating a rulebook paragraph at high volume.",
            picture: grid4(
              "assets/question-bank/behaviour/weekend-together.webp",
              0,
            ),
          },
          {
            text: "Curled on the window seat reading till dusk",
            resultId: "curious",
            secondaryResultId: "driven",
            personalityNote:
              "Secretly relieved the rain gave them permission to cancel everything.",
            picture: grid4(
              "assets/question-bank/behaviour/weekend-together.webp",
              3,
            ),
          },
        ],
      },
      {
        text: "Free hour downtown with a friend. Where do you get sidetracked?",
        hero: null,
        answers: [
          {
            text: "Squeezing into a retro photo booth",
            resultId: "bold",
            secondaryResultId: null,
            personalityNote:
              "Cannot walk past a novelty booth without forcing four dramatic poses.",
            picture: grid4(
              "assets/question-bank/behaviour/weekend-together.webp",
              12,
            ),
          },
          {
            text: "Watching a street guitarist for three whole songs",
            resultId: "warm",
            secondaryResultId: null,
            personalityNote:
              "Actually slows down to appreciate a moment everyone else speeds past.",
            picture: grid4(
              "assets/question-bank/behaviour/weekend-together.webp",
              13,
            ),
          },
          {
            text: "Buying way too many flowers at the corner stall",
            resultId: "driven",
            secondaryResultId: null,
            personalityNote:
              "Leaves the house for one errand and returns carrying a full bouquet.",
            picture: grid4(
              "assets/question-bank/behaviour/weekend-together.webp",
              14,
            ),
          },
          {
            text: "Losing forty minutes at a sidewalk book cart",
            resultId: "curious",
            secondaryResultId: null,
            personalityNote:
              "Promises 'just a quick browse' and forgets their friend is standing outside.",
            picture: grid4(
              "assets/question-bank/behaviour/weekend-together.webp",
              15,
            ),
          },
        ],
      },
      {
        text: "Rain hits ten minutes before you walk out the door.",
        hero: studio(9),
        answers: [
          {
            text: "Grab a folding umbrella and complain warmly",
            resultId: "curious",
            secondaryResultId: "warm",
            personalityNote:
              "Prepared for drizzle and fully ready to narrate the misery of wet shoes.",
            picture: grid4(
              "assets/question-bank/food-travel/10-city-break.webp",
              8,
            ),
          },
          {
            text: "Grab a waterproof pack and power-walk anyway",
            resultId: "bold",
            secondaryResultId: "driven",
            personalityNote:
              "Refuses to let weather negotiate with their Saturday schedule.",
            picture: grid4(
              "assets/question-bank/food-travel/10-city-break.webp",
              11,
            ),
          },
        ],
      },
      {
        text: "Plans cancel early. What comes home in your tote bag?",
        hero: null,
        answers: [
          {
            text: "A battered second-hand novel I didn't plan to buy",
            resultId: "curious",
            secondaryResultId: null,
            personalityNote:
              "Already owns fourteen unread books and feels zero hesitation adding a fifteenth.",
            picture: grid4(
              "assets/question-bank/behaviour/weekend-together.webp",
              8,
            ),
          },
          {
            text: "Fresh tulips strictly for main-character energy",
            resultId: "bold",
            secondaryResultId: null,
            personalityNote:
              "Treats brown-paper-wrapped flowers as an essential sidewalk prop.",
            picture: grid4(
              "assets/question-bank/behaviour/weekend-together.webp",
              9,
            ),
          },
          {
            text: "Art supplies for a hobby I'll abandon Tuesday",
            resultId: "driven",
            secondaryResultId: null,
            personalityNote:
              "Buys full-pro starter kits for brand-new interests with reckless optimism.",
            picture: grid4(
              "assets/question-bank/behaviour/weekend-together.webp",
              10,
            ),
          },
          {
            text: "Hot takeaway dinner and zero regrets",
            resultId: "warm",
            secondaryResultId: null,
            personalityNote:
              "Knows peak Saturday luxury is eating noodles out of a carton on the sofa.",
            picture: grid4(
              "assets/question-bank/behaviour/weekend-together.webp",
              11,
            ),
          },
        ],
      },
    ],
  },
  {
    slug: "houseplant-care",
    id: "11111111-4000-4000-8000-000000000005",
    shortTitle: "Houseplant × how you show care",
    tagline: "Low-maintenance Pothos or dramatic Orchid?",
    subject: "which houseplant matches your personality",
    basis: "how you show care",
    title:
      "Which houseplant matches your personality, based on how you show care?",
    description:
      "Five favours for friends. One brutally honest windowsill diagnosis.",
    typeface: "handwritten",
    previewSheet: "natural-world",
    previewRow: 0,
    scene: scene2("assets/scene-bank/home.webp", 2),
    decorations: [
      grid4("assets/decoration-bank/garden.webp", 4),
      grid4("assets/decoration-bank/garden.webp", 5),
      grid4("assets/decoration-bank/garden.webp", 6),
      grid4("assets/decoration-bank/garden.webp", 7),
    ],
    results: [
      {
        id: "bold",
        title: "Monstera",
        description:
          "Takes up half the living room and still expects compliments. Generous, slightly theatrical, and worth every inch of space—even when you make a simple favour into a production.",
        portrait: grid4(
          "public/art/category-portraits/v1/natural-world.webp",
          0,
        ),
        profile: {
          headline: "Takes up half the room. Worth every inch.",
          traits: ["Big gestures", "Slightly dramatic", "Impossible to miss"],
          paragraphs: [
            "You don't do subtle favours. If you're helping a friend, you're bringing flowers, walking the dog, and somehow reorganising their whole afternoon.",
            "Classic Monstera: thriving loudly in the best window, iconic in photos, and genuinely carrying the vibe of the entire room.",
          ],
        },
      },
      {
        id: "driven",
        title: "Cactus",
        description:
          "Acts mildly prickly about feelings, then quietly fixes your friend's broken sink and waters their plants without asking for credit. Tough exterior, fiercely loyal core.",
        portrait: grid4(
          "public/art/category-portraits/v1/natural-world.webp",
          1,
        ),
        profile: {
          headline: "Acts prickly. Secretly fixes everything.",
          traits: ["Acts of service", "Low drama", "Fiercely loyal"],
          paragraphs: [
            "You hate gushy speeches, so you express love through crisp towels, wiped counters, and practical favours nobody asked you to do.",
            "Pure Cactus: needs personal space, refuses to be fussed over, and will outlast everyone else when things get rough.",
          ],
        },
      },
      {
        id: "curious",
        title: "Orchid",
        description:
          "You insist you're super chill and low maintenance. You are not. You care deeply through tiny aesthetic details, and if the vibe drops two degrees you're quietly retreating for a week.",
        portrait: grid4(
          "public/art/category-portraits/v1/natural-world.webp",
          2,
        ),
        profile: {
          headline: "Claims to be chill. Needs exact lighting.",
          traits: ["High standards", "Detail-obsessed", "Secretly sensitive"],
          paragraphs: [
            "You polish the wine glasses, obsess over lamp warmth, and choose gifts with scary precision. You notice everything—which is a blessing and a curse.",
            "Undeniably an Orchid: gorgeous taste, deeply thoughtful, and one harsh overhead fluorescent bulb away from going home early.",
          ],
        },
      },
      {
        id: "warm",
        title: "Pothos",
        description:
          "Thrives on goodwill, mild chaos, and zero recognition. You're the friend who drops off soup, packs everyone's leftovers, and somehow keeps the entire group alive.",
        portrait: grid4(
          "public/art/category-portraits/v1/natural-world.webp",
          3,
        ),
        profile: {
          headline: "Keeps the whole friend group alive.",
          traits: ["Soup dropper", "Unkillable warmth", "Zero ego"],
          paragraphs: [
            "People lean on you constantly because you make caring look effortless. Just remember you're allowed to ask for water too once in a while.",
            "Peak Pothos: easy to love, endlessly forgiving, and quietly trailing into every corner of your friends' lives.",
          ],
        },
      },
    ],
    questions: [
      {
        text: "Your friend had an awful week. What do you actually do?",
        hero: studio(17),
        answers: [
          {
            text: "Drop off a giant pot of soup without making it weird",
            resultId: "warm",
            secondaryResultId: null,
            personalityNote:
              "Quietly delivers comfort food and slips out before it gets awkward.",
            picture: grid4("assets/question-bank/behaviour/friendship.webp", 4),
          },
          {
            text: "Take their dog for an hour so they can collapse",
            resultId: "bold",
            secondaryResultId: null,
            personalityNote:
              "Solves emotional burnout through immediate high-energy action.",
            picture: grid4("assets/question-bank/behaviour/friendship.webp", 5),
          },
          {
            text: "Bring a 1,000-piece puzzle for distraction therapy",
            resultId: "curious",
            secondaryResultId: null,
            personalityNote:
              "Knows nothing quiets a spiral like hunting for edge pieces.",
            picture: grid4("assets/question-bank/behaviour/friendship.webp", 6),
          },
          {
            text: "Quietly water their plants and tackle one chore",
            resultId: "driven",
            secondaryResultId: null,
            personalityNote:
              "Shows affection by silently eliminating nagging household tasks.",
            picture: grid4("assets/question-bank/behaviour/friendship.webp", 7),
          },
        ],
      },
      {
        text: "A friend is moving house. Which job do you claim?",
        hero: null,
        answers: [
          {
            text: "Label every room key like a boutique hotel",
            resultId: "curious",
            secondaryResultId: "driven",
            personalityNote:
              "Brings order and crisp handwriting to moving-day anarchy.",
            picture: grid4(
              "assets/question-bank/behaviour/friendship.webp",
              11,
            ),
          },
          {
            text: "Escort the houseplants in the front seat like VIPs",
            resultId: "bold",
            secondaryResultId: "warm",
            personalityNote:
              "Buckles a ficus into the passenger seat without blinking.",
            picture: grid4(
              "assets/question-bank/behaviour/friendship.webp",
              10,
            ),
          },
        ],
      },
      {
        text: "Dinner at a friend's ends. How do you help clean up?",
        hero: null,
        answers: [
          {
            text: "Stack every plate in one dangerously tall tower",
            resultId: "bold",
            secondaryResultId: null,
            personalityNote:
              "Refuses to make two trips to the kitchen out of pure pride.",
            picture: grid4("assets/question-bank/behaviour/hosting.webp", 8),
          },
          {
            text: "Polish the wine glasses like a Michelin shift",
            resultId: "curious",
            secondaryResultId: null,
            personalityNote:
              "Holds glassware up to the light to inspect for water spots.",
            picture: grid4("assets/question-bank/behaviour/hosting.webp", 9),
          },
          {
            text: "Pack everyone's leftovers into neat containers",
            resultId: "warm",
            secondaryResultId: null,
            personalityNote:
              "Makes sure nobody goes home empty-handed or hungry tomorrow.",
            picture: grid4("assets/question-bank/behaviour/hosting.webp", 10),
          },
          {
            text: "Wipe down the counters before anyone asks",
            resultId: "driven",
            secondaryResultId: null,
            personalityNote:
              "Already has the spray bottle out while people are still sitting.",
            picture: grid4("assets/question-bank/behaviour/hosting.webp", 11),
          },
        ],
      },
      {
        text: "Someone moves in next door. What do you knock with?",
        hero: studio(9),
        answers: [
          {
            text: "A potted plant that quietly tests their survival skills",
            resultId: "curious",
            secondaryResultId: "warm",
            personalityNote:
              "A lovely welcome gift that also acts as a subtle responsibility quiz.",
            picture: grid4(
              "assets/question-bank/behaviour/meeting-new-people.webp",
              8,
            ),
          },
          {
            text: "A homemade pie to establish dominance immediately",
            resultId: "bold",
            secondaryResultId: "driven",
            personalityNote:
              "Sets an intimidatingly high neighbourhood hospitality bar on day one.",
            picture: grid4(
              "assets/question-bank/behaviour/meeting-new-people.webp",
              9,
            ),
          },
        ],
      },
      {
        text: "A guest stays over. What's the one detail you insist on?",
        hero: null,
        answers: [
          {
            text: "Crisply folded towels—hotel standards only",
            resultId: "driven",
            secondaryResultId: null,
            personalityNote:
              "Judges their own spare room like a five-star hospitality inspector.",
            picture: grid4("assets/question-bank/behaviour/hosting.webp", 12),
          },
          {
            text: "A bedside water carafe for 2am hydration",
            resultId: "warm",
            secondaryResultId: null,
            personalityNote:
              "Anticipates middle-of-the-night thirst so guests never have to creep downstairs.",
            picture: grid4("assets/question-bank/behaviour/hosting.webp", 13),
          },
          {
            text: "A warm lamp with immaculate mood lighting",
            resultId: "curious",
            secondaryResultId: null,
            personalityNote:
              "Considers harsh overhead bedroom lighting a minor crime.",
            picture: grid4("assets/question-bank/behaviour/hosting.webp", 14),
          },
          {
            text: "Fresh garden flowers so they feel pampered",
            resultId: "bold",
            secondaryResultId: null,
            personalityNote:
              "Goes slightly overboard to make a friend's overnight stay feel like a retreat.",
            picture: grid4("assets/question-bank/behaviour/hosting.webp", 15),
          },
        ],
      },
    ],
  },
  {
    slug: "breakfast-morning",
    id: "11111111-4000-4000-8000-000000000006",
    shortTitle: "Breakfast × your morning habits",
    tagline: "Flaky Croissant or no-nonsense Fried Egg?",
    subject: "which breakfast food matches your personality",
    basis: "your morning habits",
    title:
      "Which breakfast food matches your personality, based on your morning habits?",
    description:
      "Be honest about who you are before 9am. We'll assign the plate.",
    typeface: "retro",
    previewSheet: "pantry",
    previewRow: 2,
    scene: scene2("assets/scene-bank/cafes.webp", 3),
    decorations: [
      grid4("assets/decoration-bank/coffee-shop.webp", 8),
      grid4("assets/decoration-bank/coffee-shop.webp", 9),
      grid4("assets/decoration-bank/coffee-shop.webp", 10),
      grid4("assets/decoration-bank/coffee-shop.webp", 11),
    ],
    results: [
      {
        id: "curious",
        title: "Croissant",
        description:
          "Delicate, layered, and mildly flaky. You have elite taste in tiny luxuries and leave a trail of crumbs and unfinished side projects everywhere you go.",
        portrait: grid4("public/art/category-portraits/v1/pantry.webp", 8),
        profile: {
          headline: "Layered, fancy, and mildly flaky.",
          traits: ["Little-treat addict", "Softly chaotic", "Elite taste"],
          paragraphs: [
            "You paid too much for a specialty spread and will defend that purchase with passion. Mornings only work when they feel at least 15% indulgent.",
            "Classic Croissant: impressive exterior, soft centre, and guaranteed to make a small mess of a serious occasion.",
          ],
        },
      },
      {
        id: "bold",
        title: "Pancakes",
        description:
          "Cannot do anything halfway. You wake up ten minutes early and somehow turn an ordinary Tuesday into a full production with toppings, music, and zero chill.",
        portrait: grid4("public/art/category-portraits/v1/pantry.webp", 9),
        profile: {
          headline: "Turns Tuesday into a full production.",
          traits: ["Extra toppings", "Big morning energy", "Zero restraint"],
          paragraphs: [
            "Why eat a quiet piece of toast when you could stack three layers of carbs and call it fuel? Your enthusiasm is slightly alarming before 8:30am, yet strangely contagious.",
            "Pure Pancakes: generous, loud, impossible to ignore, and completely unapologetic about wanting dessert for breakfast.",
          ],
        },
      },
      {
        id: "driven",
        title: "Fried egg",
        description:
          "Crispy edges and zero small talk before 9am. Reliable, fast, slightly salty if rushed—you've already mentally finished three tasks while everyone else is still blinking.",
        portrait: grid4("public/art/category-portraits/v1/pantry.webp", 10),
        profile: {
          headline: "Crispy edges. No small talk before 9am.",
          traits: ["Fast starter", "Slightly salty", "Gets it done"],
          paragraphs: [
            "You write an ambitious morning list, judge clunky routines, and prefer food that delivers maximum payoff in under four minutes.",
            "Unmistakably a Fried Egg: sharp, dependable, no fluff—just don't poke the yolk before you've had caffeine.",
          ],
        },
      },
      {
        id: "warm",
        title: "Rice porridge",
        description:
          "Pure, restorative calm. You refuse to be rushed in the morning and are the exact person your friends text first when their day completely unravels.",
        portrait: grid4("public/art/category-portraits/v1/pantry.webp", 11),
        profile: {
          headline: "Refuses to be rushed before 10am.",
          traits: ["Slow starter", "Pure comfort", "Safe harbour"],
          paragraphs: [
            "While everyone else sprints into the morning like they're late for a flight, you steep tea, stare thoughtfully at the wall, and protect your peace.",
            "Total Rice Porridge: soothing, deeply grounding, and somehow ten times more comforting than anything flashy.",
          ],
        },
      },
    ],
    questions: [
      {
        text: "You wake up 15 minutes early by accident. What happens?",
        hero: studio(10),
        answers: [
          {
            text: "Throw the curtains open like a morning person",
            resultId: "bold",
            secondaryResultId: null,
            personalityNote:
              "Aggressively performs sunlight enthusiasm to convince themselves it's real.",
            picture: grid4("assets/question-bank/behaviour/quiet-time.webp", 4),
          },
          {
            text: "Inspect the windowsill herbs like a botanist",
            resultId: "curious",
            secondaryResultId: null,
            personalityNote:
              "Gets completely absorbed checking one tiny basil leaf while running late.",
            picture: grid4("assets/question-bank/behaviour/quiet-time.webp", 5),
          },
          {
            text: "Write an ambitious to-do list I'll half-finish",
            resultId: "driven",
            secondaryResultId: null,
            personalityNote:
              "Feels deeply productive just formatting the morning checklist.",
            picture: grid4("assets/question-bank/behaviour/quiet-time.webp", 6),
          },
          {
            text: "Steep a quiet pot of tea and stare at a wall",
            resultId: "warm",
            secondaryResultId: null,
            personalityNote:
              "Needs twenty uninterrupted minutes for their soul to re-enter their body.",
            picture: grid4("assets/question-bank/behaviour/quiet-time.webp", 7),
          },
        ],
      },
      {
        text: "Hot toast just popped up. Which jar are you opening?",
        hero: null,
        answers: [
          {
            text: "Pistachio butter—yes, I paid too much for it",
            resultId: "curious",
            secondaryResultId: "driven",
            personalityNote:
              "Treats artisanal pantry jars as a completely justified investment.",
            picture: grid4(
              "assets/question-bank/food-travel/11-breakfast-tour.webp",
              14,
            ),
          },
          {
            text: "Tangy lemon curd piled recklessly thick",
            resultId: "bold",
            secondaryResultId: "warm",
            personalityNote:
              "Measures spread portions strictly with their heart, not a knife.",
            picture: grid4(
              "assets/question-bank/food-travel/11-breakfast-tour.webp",
              12,
            ),
          },
        ],
      },
      {
        text: "Four ways to do eggs. Don't overthink it.",
        hero: null,
        answers: [
          {
            text: "Sizzling shakshuka straight out of the skillet",
            resultId: "bold",
            secondaryResultId: null,
            personalityNote: "Wants breakfast to arrive bubbling and dramatic.",
            picture: grid4(
              "assets/question-bank/food-travel/46-weekend-rituals.webp",
              8,
            ),
          },
          {
            text: "A tidy folded herb omelette, zero fuss",
            resultId: "driven",
            secondaryResultId: null,
            personalityNote:
              "Appreciates crisp technique and zero yolk spills on their sleeve.",
            picture: grid4(
              "assets/question-bank/food-travel/46-weekend-rituals.webp",
              9,
            ),
          },
          {
            text: "Eggs Benedict—extra hollandaise, no apologies",
            resultId: "curious",
            secondaryResultId: null,
            personalityNote:
              "Only orders things at brunch they refuse to attempt washing up at home.",
            picture: grid4(
              "assets/question-bank/food-travel/46-weekend-rituals.webp",
              10,
            ),
          },
          {
            text: "Soft-boiled egg with toast soldiers like a kid",
            resultId: "warm",
            secondaryResultId: null,
            personalityNote:
              "Never outgrew cosy nostalgic breakfast rituals and shouldn't have to.",
            picture: grid4(
              "assets/question-bank/food-travel/46-weekend-rituals.webp",
              11,
            ),
          },
        ],
      },
      {
        text: "You get one brunch side. Choose wisely.",
        hero: studio(4),
        answers: [
          {
            text: "Crispy hash brown—non-negotiable carb tax",
            resultId: "curious",
            secondaryResultId: "warm",
            personalityNote:
              "Judges every café on the crunch factor of its potato side.",
            picture: grid4("assets/question-bank/personality/brunch.webp", 4),
          },
          {
            text: "Charred grilled halloumi, obviously",
            resultId: "bold",
            secondaryResultId: "driven",
            personalityNote:
              "Will pay the extra $7 for squeaky grilled cheese every single time.",
            picture: grid4("assets/question-bank/personality/brunch.webp", 5),
          },
        ],
      },
      {
        text: "The waffle iron pops open. What goes on top first?",
        hero: null,
        answers: [
          {
            text: "Warm blueberry compote everywhere",
            resultId: "warm",
            secondaryResultId: null,
            personalityNote:
              "Goes straight for warm, comforting, slightly sticky nostalgia.",
            picture: grid4("assets/question-bank/personality/brunch.webp", 12),
          },
          {
            text: "Whipped mascarpone—fancy for no reason",
            resultId: "curious",
            secondaryResultId: null,
            personalityNote:
              "Upgrades regular whipped cream just to feel something.",
            picture: grid4("assets/question-bank/personality/brunch.webp", 13),
          },
          {
            text: "Caramelised banana turning breakfast into dessert",
            resultId: "bold",
            secondaryResultId: null,
            personalityNote:
              "Zero boundary between brunch and an all-out sundae.",
            picture: grid4("assets/question-bank/personality/brunch.webp", 14),
          },
          {
            text: "Crushed pistachios for maximum crunch",
            resultId: "driven",
            secondaryResultId: null,
            personalityNote:
              "Cares deeply about structural texture balance in every bite.",
            picture: grid4("assets/question-bank/personality/brunch.webp", 15),
          },
        ],
      },
    ],
  },
];

const QUESTION_CELL = 384;
const RESULT_CELL = 320;
const OUT_DIR = path.join(process.cwd(), "public/art/featured");
const JSON_OUT = path.join(process.cwd(), "src/lib/featured-quizzes.json");

const fileCache = new Map<string, Promise<Buffer>>();
function loadFile(rel: string) {
  if (!fileCache.has(rel))
    fileCache.set(rel, readFile(path.join(process.cwd(), rel)));
  return fileCache.get(rel)!;
}

async function extractCell(source: SourceCell, targetSize: number) {
  const bytes = await loadFile(source.file);
  const meta = await sharp(bytes).metadata();
  const cellW = Math.floor(meta.width! / source.columns);
  const cellH = Math.floor(meta.height! / source.rows);
  const left = (source.cell % source.columns) * cellW;
  const top = Math.floor(source.cell / source.columns) * cellH;
  return sharp(bytes)
    .extract({ left, top, width: cellW, height: cellH })
    .resize(targetSize, targetSize, {
      fit: "contain",
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png()
    .toBuffer();
}

async function composeWebp(
  columns: number,
  rows: number,
  cellSize: number,
  cells: Array<{ index: number; source: SourceCell }>,
) {
  const layers = await Promise.all(
    cells.map(async ({ index, source }) => ({
      input: await extractCell(source, cellSize),
      left: (index % columns) * cellSize,
      top: Math.floor(index / columns) * cellSize,
    })),
  );
  const width = columns * cellSize;
  const height = rows * cellSize;
  const buffer = await sharp({
    create: {
      width,
      height,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite(layers)
    .webp({ quality: 84, effort: 5 })
    .toBuffer();
  return { buffer, width, height };
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true });
  const templatePlan = questionTemplatePlan(5);
  const generatedAt = "2026-12-25T00:00:00.000Z";
  const output: Array<{
    slug: string;
    shortTitle: string;
    tagline: string;
    previewSheet: string;
    previewRow: number;
    quiz: Quiz;
  }> = [];

  for (const spec of specs) {
    const questionCells: Array<{ index: number; source: SourceCell }> = [];
    spec.questions.forEach((question, row) => {
      if (question.hero)
        questionCells.push({ index: row * 5, source: question.hero });
      question.answers.forEach((answer, col) => {
        questionCells.push({
          index: row * 5 + 1 + col,
          source: answer.picture,
        });
      });
    });
    // Row 5: scene at cell 25, decorations at 26..29.
    questionCells.push({ index: 25, source: spec.scene });
    spec.decorations.forEach((decor, i) => {
      questionCells.push({ index: 26 + i, source: decor });
    });

    const resultCells = spec.results.map((result, index) => ({
      index,
      source: result.portrait,
    }));

    const [questionsAtlas, resultsAtlas, scenePng, cutoutsOnly] =
      await Promise.all([
        composeWebp(5, 6, QUESTION_CELL, questionCells),
        composeWebp(2, 2, RESULT_CELL, resultCells),
        extractCell(spec.scene, QUESTION_CELL),
        composeWebp(
          5,
          5,
          QUESTION_CELL,
          questionCells.filter((c) => c.index < 25),
        ),
      ]);

    const qFile = `${spec.slug}-questions.webp`;
    const rFile = `${spec.slug}-results.webp`;
    await Promise.all([
      writeFile(path.join(OUT_DIR, qFile), questionsAtlas.buffer),
      writeFile(path.join(OUT_DIR, rFile), resultsAtlas.buffer),
    ]);

    const palette = await paletteFromImage(scenePng, cutoutsOnly.buffer);
    const quiz: Quiz = parseQuiz({
      id: spec.id,
      createdAt: generatedAt,
      source: "ai",
      title: spec.title,
      description: spec.description,
      emoji: "Artwork",
      settings: {
        subject: spec.subject,
        basis: spec.basis,
        questionCount: 5,
        tone: "playful",
        layout: "hero-grid",
        theme: "foodie",
      },
      backgroundIndex: 25,
      style: {
        palette,
        typeface: spec.typeface,
        decorations: 4,
      },
      questionArtwork: {
        url: `/art/featured/${qFile}`,
        columns: 5,
        rows: 6,
        width: questionsAtlas.width,
        height: questionsAtlas.height,
        model: "featured-stock-v1",
        generatedAt,
        packed: true,
      },
      resultArtwork: {
        url: `/art/featured/${rFile}`,
        columns: 2,
        rows: 2,
        width: resultsAtlas.width,
        height: resultsAtlas.height,
        model: "featured-stock-v1",
        generatedAt,
        packed: true,
      },
      results: spec.results.map((result) => ({
        id: result.id,
        title: result.title,
        emoji: "Artwork",
        description: result.description,
        profile: result.profile,
      })),
      questions: spec.questions.map((question, qIndex) => ({
        id: `q${qIndex}`,
        text: question.text,
        emoji: "Artwork",
        layout: templatePlan[qIndex].layout,
        answers: question.answers.map((answer, aIndex) => ({
          id: `q${qIndex}a${aIndex}`,
          text: answer.text,
          emoji: "Artwork",
          resultId: answer.resultId,
          secondaryResultId: answer.secondaryResultId,
          personalityNote: answer.personalityNote,
        })),
      })),
    });

    console.log(
      `Built ${spec.slug}: Q=${(questionsAtlas.buffer.length / 1024).toFixed(0)}KB R=${(resultsAtlas.buffer.length / 1024).toFixed(0)}KB palette=${JSON.stringify(palette)}`,
    );
    output.push({
      slug: spec.slug,
      shortTitle: spec.shortTitle,
      tagline: spec.tagline,
      previewSheet: spec.previewSheet,
      previewRow: spec.previewRow,
      quiz,
    });
  }

  await writeFile(JSON_OUT, JSON.stringify(output, null, 2) + "\n");
  console.log(`Wrote ${output.length} featured quizzes to ${JSON_OUT}`);
}

void main();
