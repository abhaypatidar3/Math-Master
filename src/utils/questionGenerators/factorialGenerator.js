/**
 * Factorial Question Generator
 * Generates direct ("What is 7!?") and reverse ("5040 is factorial of which number?") questions.
 * Strictly respects the configured range — reverse questions ONLY use factorial values
 * from numbers inside the selected range.
 */

import { shuffleArray } from '../helpers/shuffleArray';
import { generateFactorialDistractors } from '../helpers/distractorGenerator';

let questionIdCounter = 0;

/**
 * Compute factorial of n.
 */
function factorial(n) {
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

/**
 * Build the full pool of all possible factorial questions for the given range.
 *
 * @param {number} rangeStart - Start of range (inclusive)
 * @param {number} rangeEnd - End of range (inclusive)
 * @returns {Array} Shuffled array of question-generating functions
 */
export function buildFactorialPool(rangeStart, rangeEnd) {
  const pool = [];

  for (let n = rangeStart; n <= rangeEnd; n++) {
    const answer = factorial(n);

    pool.push(() => createFactorialQuestion(n, answer, 'direct'));
    pool.push(() => createFactorialQuestion(n, answer, 'reverse'));
  }

  return shuffleArray(pool);
}

/**
 * Create a single factorial question object.
 */
function createFactorialQuestion(n, answer, direction) {
  questionIdCounter++;

  const correctAnswer = direction === 'direct' ? answer : n;
  const distractors = generateFactorialDistractors(correctAnswer, n);

  const options = shuffleArray([correctAnswer, ...distractors]);
  const correctIndex = options.indexOf(correctAnswer);

  return {
    id: `fc-${questionIdCounter}`,
    type: 'factorials',
    direction,
    questionText:
      direction === 'direct'
        ? `What is ${n}! ?`
        : `${answer.toLocaleString()} is the factorial of which number?`,
    correctAnswer,
    options,
    correctIndex,
    metadata: { n, answer },
  };
}
