import sheets from "./category-portraits.json";
import { DEFAULT_QUIZ_SETTINGS } from "./quiz";

export type CategorySubject = {
  prompt: string;
  sheet: string;
  row: number;
  captions: string[];
};

const subjectPhrases: Record<string, string> = {
  City: "which city you belong in",
  Vacation: "where you should go on holiday",
  "Dream home": "what your dream home looks like",
  Career: "which career suits you",
  Hairstyle: "which hairstyle you should try",
  Aesthetic: "which aesthetic fits you",
  Weather: "what kind of weather you are",
  "Friend group role": "your role in the friend group",
  "Party role": "who you are at a party",
  Decade: "which decade you belong in",
  Room: "which room is your happy place",
  "Group chat role": "who you are in the group chat",
  "Road-trip role": "your role on a road trip",
};

const categories = sheets.flatMap(({ sheet, categories }) =>
  categories.map(({ topic, basis, outcomes }, row) => {
    const noun = /^(US |TV |Hogwarts)/.test(topic)
      ? topic
      : topic.toLowerCase();
    return {
      subject: {
        prompt:
          subjectPhrases[topic] ?? `which ${noun} matches your personality`,
        sheet,
        row,
        captions: outcomes.slice(0, 2).map(({ name }) => name),
      },
      basis,
    };
  }),
);

export const categoryBank = {
  subjects: categories.map(({ subject }) => subject),
  bases: [
    ...new Set([
      DEFAULT_QUIZ_SETTINGS.basis,
      ...categories.map(({ basis }) => basis),
    ]),
  ],
};
