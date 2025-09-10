import type { Content } from "../types/contentType";

export const getNextId = (content: Record<number, Content | null>): number => {
  const keys = Object.keys(content).map(Number);
  const maxId = keys.length ? Math.max(...keys) : 0;

  for (let i = 1; i <= maxId; i++) {
    if (content[i] === null || !(i in content)) {
      return i;
    }
  }
  return maxId + 1;
};
