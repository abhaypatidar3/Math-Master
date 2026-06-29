/**
 * Alphabet Utility Functions
 * Provides reusable conversions between letters and their 1-based positions.
 * Always operates on the full English alphabet: A (1) → Z (26).
 */

/** Full alphabet array for indexed access. */
const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

/**
 * Convert a letter to its 1-based position in the alphabet.
 * @param {string} letter - A single uppercase letter (A–Z)
 * @returns {number} Position (1–26)
 */
export function letterToPosition(letter) {
  return letter.toUpperCase().charCodeAt(0) - 64;
}

/**
 * Convert a 1-based position to its corresponding uppercase letter.
 * @param {number} position - A number from 1 to 26
 * @returns {string} Uppercase letter (A–Z)
 */
export function positionToLetter(position) {
  return ALPHABET[position - 1];
}

/**
 * Returns the full alphabet array (A–Z).
 * @returns {string[]}
 */
export function getAlphabet() {
  return ALPHABET;
}
