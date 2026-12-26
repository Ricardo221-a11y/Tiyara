// CHANGE YOUR WORDS HERE
export const herName = "Tiyara";        // her name or nickname
export const myName = "your man";       // your name
export const whatsapp = "263773875594"; // your number e.g. "263771234567" (no + sign)

type Photo = { file: string; note: string };
export type Page = { title: string; text: string[]; photos?: Photo[]; video?: boolean; button: string };

export const pages: Page[] = [
  {
    title: `Hi ${herName}`,
    text: ["I made you something small.", "Please go through it to the end, handiti?"],
    photos: [{ file: "smile.jpg", note: "this smile, my weakness" }],
    button: "Open it",
  },
  {
    title: "Im sorry",
    text: [
      "I know things haven't been okay between us these past few days.",
      "We've been misunderstanding each other and I know I've hurt you. I'm sorry for my part, truly.",
      "I haven't been able to do some things for you, and it has been eating me too. I should have talked to you properly about it.",
    ],
    photos: [{ file: "night.jpg", note: "I miss us being okay" }],
    button: "Keep reading",
  },
  {
    title: "You are my strength",
    text: [
      "Don't think I don't see it. I notice everything.",
      "The patience, the small things, the way you stay. You are building me into the man I'm slowly becoming, and I appreciate you.",
    ],
    photos: [{ file: "drink.jpg", note: "my favourite view" }, { file: "car.jpg", note: "me and my person" }],
    button: "There's more",
  },
  {
    title: "Us",
    text: ["The love we've been sharing is real. I don't want one rough patch to make us forget days like these."],
    photos: [{ file: "garden.jpg", note: "good times" }, { file: "trees.jpg", note: "my safe place" }],
    video: true,
    button: "One more thing",
  },
  {
    title: "Bear with me",
    text: [
      "I'm going through a phase and I'm working to get back in the game.",
      "I won't promise you things I can't do yet. What I can promise is to be honest with you, to listen, to talk instead of going quiet, and to keep pushing.",
      "I just need you to understand me as I find my feet. Tinokwanisa. We can do this and be a good couple.",
    ],
    button: "I have a question",
  },
];
