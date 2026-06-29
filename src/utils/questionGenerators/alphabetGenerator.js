/**
 * Alphabet Positioning Question Generator
 * Generates two question types:
 *   - Direct:  "What is the position of M?" → answer: 13
 *   - Reverse: "Which alphabet is at position 18?" → answer: "R"
 *
 * Always uses the complete English alphabet (A–Z, positions 1–26).
 * Distractors are nearby positions / adjacent letters so questions stay challenging.
 * Follows the same pool-builder interface as squareGenerator, cubeGenerator, etc.
 */

import { shuffleArray } from '../helpers/shuffleArray';
import { letterToPosition, positionToLetter, getAlphabet } from '../alphabetUtils';

let questionIdCounter = 0;

/* ── Distractor generators ─────────────────────────────────────────────── */

/**
 * Generate 3 believable numeric distractors for a position answer.
 * Uses nearby positions (±1, ±2, ±3) clamped to [1, 26].
 */
function generatePositionDistractors(correctPosition) {
  const candidates = new Set();
  const offsets = [-3, -2, -1, 1, 2, 3, -4, 4];

  for (const offset of offsets) {
    const candidate = correctPosition + offset;
    if (candidate >= 1 && candidate <= 26 && candidate !== correctPosition) {
      candidates.add(candidate);
    }
  }

  /* Fallback: scan outward if still short */
  for (let d = 1; candidates.size < 6 && d <= 26; d++) {
    for (const sign of [1, -1]) {
      const c = correctPosition + sign * d;
      if (c >= 1 && c <= 26 && c !== correctPosition) candidates.add(c);
    }
  }

  return shuffleArray([...candidates]).slice(0, 3);
}

/**
 * Generate 3 believable letter distractors for a letter answer.
 * Uses adjacent letters in the alphabet.
 */
function generateLetterDistractors(correctPosition) {
  const candidates = new Set();
  const offsets = [-3, -2, -1, 1, 2, 3, -4, 4];

  for (const offset of offsets) {
    const pos = correctPosition + offset;
    if (pos >= 1 && pos <= 26) {
      candidates.add(positionToLetter(pos));
    }
  }

  /* Fallback */
  for (let d = 1; candidates.size < 6 && d <= 26; d++) {
    for (const sign of [1, -1]) {
      const pos = correctPosition + sign * d;
      if (pos >= 1 && pos <= 26) candidates.add(positionToLetter(pos));
    }
  }

  return shuffleArray([...candidates]).slice(0, 3);
}

/* ── Question creators ─────────────────────────────────────────────────── */

/**
 * Create a Direct question: "What is the position of X?"
 * Correct answer is a number (position).
 */
function createDirectQuestion(letter) {
  questionIdCounter++;
  const position = letterToPosition(letter);
  const distractors = generatePositionDistractors(position);

  const options = shuffleArray([position, ...distractors]);
  const correctIndex = options.indexOf(position);

  return {
    id: `ab-${questionIdCounter}`,
    type: 'alphabet',
    direction: 'direct',
    questionText: `What is the position of ${letter}?`,
    correctAnswer: position,
    options,
    correctIndex,
    metadata: { letter, position },
  };
}

/**
 * Create a Reverse question: "Which alphabet is at position N?"
 * Correct answer is a letter (string).
 */
function createReverseQuestion(position) {
  questionIdCounter++;
  const letter = positionToLetter(position);
  const distractors = generateLetterDistractors(position);

  const options = shuffleArray([letter, ...distractors]);
  const correctIndex = options.indexOf(letter);

  return {
    id: `ab-${questionIdCounter}`,
    type: 'alphabet',
    direction: 'reverse',
    questionText: `Which alphabet is at position ${position}?`,
    correctAnswer: letter,
    options,
    correctIndex,
    metadata: { letter, position },
  };
}

/* ── Pool builder ──────────────────────────────────────────────────────── */

/**
 * Build the full pool of all possible alphabet questions.
 * Each letter generates exactly 2 questions: one direct, one reverse.
 * Total pool size: 52 question-generating functions.
 *
 * Follows the same interface as buildSquarePool, buildCubePool, etc.
 * (No rangeStart/rangeEnd — always the full A–Z alphabet.)
 *
 * @returns {Array} Shuffled array of question-generating functions
 */
export function buildAlphabetPool() {
  const alphabet = getAlphabet();
  const pool = [];

  for (let i = 0; i < alphabet.length; i++) {
    const letter = alphabet[i];
    const position = i + 1;

    /* Direct: What is the position of [letter]? */
    pool.push(() => createDirectQuestion(letter));

    /* Reverse: Which alphabet is at position [position]? */
    pool.push(() => createReverseQuestion(position));
  }

  return shuffleArray(pool);
}
