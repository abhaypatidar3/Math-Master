/**
 * Hybrid Question Generator
 * Combines multiple features (squares, cubes, factorials, tables) with equal distribution.
 * Uses round-robin selection across separate per-category shuffled pools.
 * 
 * Each selected feature independently respects its own configured range.
 */

import { buildSquarePool } from './squareGenerator';
import { buildCubePool } from './cubeGenerator';
import { buildFactorialPool } from './factorialGenerator';
import { buildTablePool } from './tableGenerator';

const poolBuilders = {
  squares: buildSquarePool,
  cubes: buildCubePool,
  factorials: buildFactorialPool,
  tables: buildTablePool,
};

/**
 * Build hybrid pools — one per selected feature.
 * Returns an object with feature keys mapping to their shuffled pools.
 *
 * @param {Array} selectedFeatures - Array of { feature, rangeStart, rangeEnd }
 * @returns {Object} { featureKey: questionPool[] }
 */
export function buildHybridPools(selectedFeatures) {
  const pools = {};

  for (const config of selectedFeatures) {
    const builder = poolBuilders[config.feature];
    if (builder) {
      pools[config.feature] = {
        pool: builder(config.rangeStart, config.rangeEnd),
        index: 0,
      };
    }
  }

  return pools;
}

/**
 * Get the next question from hybrid pools using round-robin.
 * When a pool is exhausted, it is rebuilt and reshuffled.
 *
 * @param {Object} pools - The pools object from buildHybridPools
 * @param {Array} featureOrder - Array of feature keys in selection order
 * @param {number} roundRobinIndex - Current round-robin counter
 * @returns {{ question: Object, pools: Object, nextRoundRobinIndex: number }}
 */
export function getNextHybridQuestion(pools, featureOrder, roundRobinIndex) {
  const featureKey = featureOrder[roundRobinIndex % featureOrder.length];
  const poolData = pools[featureKey];

  /* If pool is exhausted, rebuild */
  if (poolData.index >= poolData.pool.length) {
    const builder = poolBuilders[featureKey];
    /* Re-derive the range from the original config */
    poolData.pool = builder(poolData.rangeStart, poolData.rangeEnd);
    poolData.index = 0;
  }

  const questionFn = poolData.pool[poolData.index];
  poolData.index++;

  return {
    question: questionFn(),
    nextRoundRobinIndex: roundRobinIndex + 1,
  };
}
