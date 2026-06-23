/**
 * Intelligent Distractor Generator
 * Generates 3 believable wrong answers for MCQ questions.
 * Uses nearby values, common calculation mistakes, digit swaps,
 * and off-by-one errors to make distractors challenging.
 */

import { shuffleArray } from './shuffleArray';

/**
 * Generate a set of unique candidate values near the correct answer.
 * Filters out duplicates, negatives, zeros (when inappropriate), and the correct answer.
 */
function filterCandidates(candidates, correctAnswer) {
  const unique = new Set();
  return candidates.filter((val) => {
    const rounded = Math.round(val);
    if (rounded <= 0 || rounded === correctAnswer || unique.has(rounded)) {
      return false;
    }
    unique.add(rounded);
    return true;
  }).map((val) => Math.round(val));
}

/**
 * If we don't have enough distractors, generate random nearby values.
 */
function fillDistractors(distractors, correctAnswer, count) {
  const result = [...distractors];
  const used = new Set(result);
  used.add(correctAnswer);
  let attempt = 0;
  const maxAttempts = 100;

  while (result.length < count && attempt < maxAttempts) {
    attempt++;
    const offset = Math.floor(Math.random() * Math.max(20, Math.floor(correctAnswer * 0.2))) + 1;
    const sign = Math.random() < 0.5 ? 1 : -1;
    const candidate = correctAnswer + sign * offset;
    if (candidate > 0 && !used.has(candidate)) {
      result.push(candidate);
      used.add(candidate);
    }
  }

  return result.slice(0, count);
}

/**
 * Swap two random adjacent digits in a number.
 */
function digitSwap(num) {
  const str = String(num);
  if (str.length < 2) return num + 1;
  const idx = Math.floor(Math.random() * (str.length - 1));
  const arr = str.split('');
  [arr[idx], arr[idx + 1]] = [arr[idx + 1], arr[idx]];
  const result = parseInt(arr.join(''), 10);
  return result === num ? num + 10 : result;
}

/**
 * Generate distractors for square questions.
 * Uses: nearby squares, ±1/±2 base offsets, digit transpositions, common mistakes.
 */
export function generateSquareDistractors(correctAnswer, base) {
  const candidates = [];

  /* Nearby squares: (base±1)², (base±2)² */
  for (let d = -2; d <= 2; d++) {
    if (d === 0) continue;
    const nearBase = base + d;
    if (nearBase > 0) {
      candidates.push(nearBase * nearBase);
    }
  }

  /* Common mistakes: base × (base±1), base × (base+2) */
  candidates.push(base * (base + 1));
  candidates.push(base * (base - 1));
  candidates.push(base * (base + 2));

  /* Digit transposition */
  candidates.push(digitSwap(correctAnswer));

  /* Off by small amounts */
  candidates.push(correctAnswer + 1);
  candidates.push(correctAnswer - 1);
  candidates.push(correctAnswer + 10);
  candidates.push(correctAnswer - 10);

  /* ± base itself */
  candidates.push(correctAnswer + base);
  candidates.push(correctAnswer - base);

  const filtered = filterCandidates(candidates, correctAnswer);
  return fillDistractors(shuffleArray(filtered), correctAnswer, 3);
}

/**
 * Generate distractors for cube questions.
 * Uses: neighboring cubes, square-cube confusion, off-by-one powers.
 */
export function generateCubeDistractors(correctAnswer, base) {
  const candidates = [];

  /* Nearby cubes: (base±1)³ */
  for (let d = -2; d <= 2; d++) {
    if (d === 0) continue;
    const nearBase = base + d;
    if (nearBase > 0) {
      candidates.push(nearBase * nearBase * nearBase);
    }
  }

  /* Square-cube confusion: base² instead of base³ */
  candidates.push(base * base);

  /* Common mistakes: base² × (base±1) */
  candidates.push(base * base * (base + 1));
  candidates.push(base * base * (base - 1));

  /* Digit transposition */
  candidates.push(digitSwap(correctAnswer));

  /* Off by small amounts */
  candidates.push(correctAnswer + 1);
  candidates.push(correctAnswer - 1);
  candidates.push(correctAnswer + base);
  candidates.push(correctAnswer - base);

  const filtered = filterCandidates(candidates, correctAnswer);
  return fillDistractors(shuffleArray(filtered), correctAnswer, 3);
}

/**
 * Generate distractors for factorial questions.
 * Uses: adjacent factorials, partial multiplication errors, ×(n±1) mistakes.
 */
export function generateFactorialDistractors(correctAnswer, n) {
  const candidates = [];

  /* Adjacent factorials */
  if (n > 1) {
    let prevFactorial = 1;
    for (let i = 2; i < n; i++) prevFactorial *= i;
    candidates.push(prevFactorial);
  }
  candidates.push(correctAnswer * (n + 1));

  /* Multiply/divide by nearby numbers */
  candidates.push(correctAnswer * n);
  if (n > 1) candidates.push(Math.floor(correctAnswer / n));
  if (n > 2) candidates.push(correctAnswer * (n - 1));

  /* Off by one in multiplication chain */
  candidates.push(correctAnswer + n);
  candidates.push(correctAnswer - n);
  candidates.push(correctAnswer + 1);
  candidates.push(correctAnswer - 1);

  /* Digit transposition */
  if (correctAnswer > 99) {
    candidates.push(digitSwap(correctAnswer));
  }

  /* Double a factor error */
  candidates.push(correctAnswer * 2);
  if (correctAnswer > 2) candidates.push(Math.floor(correctAnswer / 2));

  const filtered = filterCandidates(candidates, correctAnswer);
  return fillDistractors(shuffleArray(filtered), correctAnswer, 3);
}

/**
 * Generate distractors for multiplication/division table questions.
 * Uses: ±1 multiplication errors, adjacent table entries, digit swaps.
 */
export function generateTableDistractors(correctAnswer, a, b) {
  const candidates = [];

  /* ±1 on first factor */
  candidates.push((a + 1) * b);
  candidates.push((a - 1) * b);

  /* ±1 on second factor */
  candidates.push(a * (b + 1));
  candidates.push(a * (b - 1));

  /* ±2 on factors */
  candidates.push((a + 2) * b);
  candidates.push((a - 2) * b);

  /* Off-by-one on both */
  candidates.push((a + 1) * (b - 1));
  candidates.push((a - 1) * (b + 1));

  /* Small absolute offsets */
  candidates.push(correctAnswer + 1);
  candidates.push(correctAnswer - 1);
  candidates.push(correctAnswer + b);
  candidates.push(correctAnswer - b);

  /* Digit swap for larger numbers */
  if (correctAnswer > 20) {
    candidates.push(digitSwap(correctAnswer));
  }

  const filtered = filterCandidates(candidates, correctAnswer);
  return fillDistractors(shuffleArray(filtered), correctAnswer, 3);
}
