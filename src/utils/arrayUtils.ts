export const getRandomArray = (length: number, max: number) =>
  Array.from({ length }, () => Math.floor(Math.random() * max));

export const getIncrementalArray = (length: number) =>
  Array.from({ length }, (_, i) => i + 1);
