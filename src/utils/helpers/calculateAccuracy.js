/**
 * Calculate accuracy percentage from correct answers and total attempts.
 *
 * @param {number} correct - Number of correct answers
 * @param {number} total - Total number of questions attempted
 * @returns {number} Accuracy as a percentage (0-100), rounded to 1 decimal
 */
export function calculateAccuracy(correct, total) {
  if (total === 0) return 0;
  return Math.round((correct / total) * 1000) / 10;
}

/**
 * Calculate average time spent per question.
 *
 * @param {number} totalTimeMs - Total time spent in milliseconds
 * @param {number} questionCount - Number of questions attempted
 * @returns {number} Average time in seconds, rounded to 1 decimal
 */
export function calculateAvgTime(totalTimeMs, questionCount) {
  if (questionCount === 0) return 0;
  return Math.round((totalTimeMs / questionCount / 1000) * 10) / 10;
}

/**
 * Format a duration in milliseconds to a human-readable string.
 *
 * @param {number} ms - Duration in milliseconds
 * @returns {string} Formatted duration like "2m 35s" or "45s"
 */
export function formatDuration(ms) {
  if (ms < 0) ms = 0;
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  if (minutes === 0) {
    return `${seconds}s`;
  }
  return `${minutes}m ${seconds}s`;
}
