/**
 * Fisher-Yates (Knuth) Shuffle Algorithm
 * Produces an unbiased random permutation of the array.
 * Returns a new shuffled array — does not mutate the original.
 *
 * @param {Array} array - The array to shuffle
 * @returns {Array} A new shuffled array
 */
export function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}
