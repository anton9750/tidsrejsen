export const MAX_POINTS_PER_ROUND = 100;

/** Year quiz: 100 points for the exact year, minus one point per year of difference, never below 0. */
export function calculatePoints(guess: number, correctYear: number): number {
  const yearsOff = Math.abs(guess - correctYear);
  return Math.max(MAX_POINTS_PER_ROUND - yearsOff, 0);
}
