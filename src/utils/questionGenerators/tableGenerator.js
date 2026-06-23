/**
 * Table (Multiplication/Division) Question Generator
 * Generates direct ("17 × 8 = ?") and reverse ("136 ÷ 8 = ?") questions.
 * 
 * RANGE RULES:
 * - First number comes from [rangeStart, rangeEnd]
 * - Second number (multiplication partner) is ALWAYS from 2 to 10
 * - Reverse questions: answer ÷ partner = first number (partner from 2–10)
 */

import { shuffleArray } from '../helpers/shuffleArray';
import { generateTableDistractors } from '../helpers/distractorGenerator';

let questionIdCounter = 0;

/**
 * Build the full pool of all possible table questions for the given range.
 * For each number in range × each partner (2–10) = 2 questions (direct + reverse).
 *
 * @param {number} rangeStart - Start of range (inclusive)
 * @param {number} rangeEnd - End of range (inclusive)
 * @returns {Array} Shuffled array of question-generating functions
 */
export function buildTablePool(rangeStart, rangeEnd) {
  const pool = [];

  for (let a = rangeStart; a <= rangeEnd; a++) {
    for (let b = 2; b <= 10; b++) {
      const product = a * b;

      /* Direct: a × b = ? */
      pool.push(() => createTableQuestion(a, b, product, 'direct'));

      /* Reverse: product ÷ b = ? */
      pool.push(() => createTableQuestion(a, b, product, 'reverse'));
    }
  }

  return shuffleArray(pool);
}

/**
 * Create a single table question object.
 */
function createTableQuestion(a, b, product, direction) {
  questionIdCounter++;

  const correctAnswer = direction === 'direct' ? product : a;
  const distractors = generateTableDistractors(
    correctAnswer,
    direction === 'direct' ? a : product,
    b
  );

  const options = shuffleArray([correctAnswer, ...distractors]);
  const correctIndex = options.indexOf(correctAnswer);

  return {
    id: `tb-${questionIdCounter}`,
    type: 'tables',
    direction,
    questionText:
      direction === 'direct'
        ? `${a} × ${b} = ?`
        : `${product} ÷ ${b} = ?`,
    correctAnswer,
    options,
    correctIndex,
    metadata: { a, b, product },
  };
}
