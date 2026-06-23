/**
 * Square Question Generator
 * Generates direct ("What is 17²?") and reverse ("289 is square of which number?") questions.
 * Strictly respects the configured range — all base values come from [rangeStart, rangeEnd].
 */

import { shuffleArray } from '../helpers/shuffleArray';
import { generateSquareDistractors } from '../helpers/distractorGenerator';

let questionIdCounter = 0;

/**
 * Build the full pool of all possible square questions for the given range.
 * Each value in the range generates exactly 2 questions: one direct, one reverse.
 *
 * @param {number} rangeStart - Start of range (inclusive)
 * @param {number} rangeEnd - End of range (inclusive)
 * @returns {Array} Shuffled array of question-generating functions
 */
export function buildSquarePool(rangeStart, rangeEnd) {
  const pool = [];

  for (let base = rangeStart; base <= rangeEnd; base++) {
    const answer = base * base;

    /* Direct question: What is base²? */
    pool.push(() => createSquareQuestion(base, answer, 'direct'));

    /* Reverse question: answer is the square of which number? */
    pool.push(() => createSquareQuestion(base, answer, 'reverse'));
  }

  return shuffleArray(pool);
}

/**
 * Create a single square question object.
 */
function createSquareQuestion(base, answer, direction) {
  questionIdCounter++;

  const correctAnswer = direction === 'direct' ? answer : base;
  const distractors = generateSquareDistractors(correctAnswer, base);

  const options = shuffleArray([correctAnswer, ...distractors]);
  const correctIndex = options.indexOf(correctAnswer);

  return {
    id: `sq-${questionIdCounter}`,
    type: 'squares',
    direction,
    questionText:
      direction === 'direct'
        ? `What is ${base}² ?`
        : `${answer} is the square of which number?`,
    correctAnswer,
    options,
    correctIndex,
    metadata: { base, answer },
  };
}
