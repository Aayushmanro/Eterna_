export const randBetween = (min: number, max: number) =>
  Math.random() * (max - min) + min;

export const pickOne = <T>(items: T[]): T =>
  items[Math.floor(Math.random() * items.length)];
