/**
 * Cube Question Generator
 * Generates direct ("What is 9³?") and reverse ("729 is cube of which number?") questions.
 * Strictly respects the configured range.
 */

import { shuffleArray } from '../helpers/shuffleArray';
import { generateCubeDistractors } from '../helpers/distractorGenerator';

let questionIdCounter = 0;

/**
 * Build the full pool of all possible cube questions for the given range.
 *
 * @param {number} rangeStart - Start of range (inclusive)
 * @param {number} rangeEnd - End of range (inclusive)
 * @returns {Array} Shuffled array of question-generating functions
 */
export function buildCubePool(rangeStart, rangeEnd) {
  const pool = [];

  for (let base = rangeStart; base <= rangeEnd; base++) {
    const answer = base * base * base;

    pool.push(() => createCubeQuestion(base, answer, 'direct'));
    pool.push(() => createCubeQuestion(base, answer, 'reverse'));
  }

  return shuffleArray(pool);
}

/**
 * Create a single cube question object.
 */
function createCubeQuestion(base, answer, direction) {
  questionIdCounter++;

  const correctAnswer = direction === 'direct' ? answer : base;
  const distractors = generateCubeDistractors(correctAnswer, base);

  const options = shuffleArray([correctAnswer, ...distractors]);
  const correctIndex = options.indexOf(correctAnswer);

  return {
    id: `cb-${questionIdCounter}`,
    type: 'cubes',
    direction,
    questionText:
      direction === 'direct'
        ? `What is ${base}³ ?`
        : `${answer} is the cube of which number?`,
    correctAnswer,
    options,
    correctIndex,
    metadata: { base, answer },
  };
}
