// Prompts from Roomful's Read the Room deck. The other 19 votes are
// illustrative, not responses from a live room or from site visitors.
export const players = 20;
export const rounds = [
  {
    prompt: "Whoever books the holiday house gets first choice of bedroom.",
    agree: 12,
  },
  { prompt: "Hot chips need vinegar.", agree: 8 },
  { prompt: "The middle seat on a plane deserves both armrests.", agree: 16 },
  {
    prompt: "You can leave a party without saying goodbye to anyone.",
    agree: 6,
  },
  { prompt: "The first pancake is a snack for the cook.", agree: 18 },
];

// Same scoring rule as forecast() in Roomful. Include the reader's vote.
export function resultFor(round: number, agrees: boolean, prediction: number) {
  const agree = rounds[round].agree + Number(agrees);
  const percent = (agree * 100) / players;
  const points = Math.max(
    0,
    Math.round(100 - 2 * Math.abs(prediction - percent)),
  );
  return { agree, percent, points };
}
