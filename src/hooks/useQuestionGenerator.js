/**
 * useQuestionGenerator Hook
 * Implements the shuffled pool approach for infinite question generation.
 * Exhausts all questions in pool before reshuffling.
 * For hybrid mode: maintains separate pools per category with round-robin selection.
 */

import { useRef, useCallback, useMemo } from 'react';
import { buildSquarePool } from '../utils/questionGenerators/squareGenerator';
import { buildCubePool } from '../utils/questionGenerators/cubeGenerator';
import { buildFactorialPool } from '../utils/questionGenerators/factorialGenerator';
import { buildTablePool } from '../utils/questionGenerators/tableGenerator';
import { buildAlphabetPool } from '../utils/questionGenerators/alphabetGenerator';

const poolBuilders = {
  squares: buildSquarePool,
  cubes: buildCubePool,
  factorials: buildFactorialPool,
  tables: buildTablePool,
  alphabet: buildAlphabetPool,
};

export function useQuestionGenerator(testConfig) {
  /* Refs for mutable pool state — avoids re-renders on pool changes */
  const poolRef = useRef(null);
  const poolIndexRef = useRef(0);

  /* Hybrid-specific refs */
  const hybridPoolsRef = useRef(null);
  const hybridFeatureOrderRef = useRef([]);
  const roundRobinIndexRef = useRef(0);

  /* Memoize config identity to detect changes */
  const configKey = useMemo(() => {
    if (!testConfig) return null;
    return JSON.stringify(testConfig);
  }, [testConfig]);

  /**
   * Initialize or rebuild pools based on the test configuration.
   */
  const initPools = useCallback(() => {
    if (!testConfig) return;

    if (testConfig.feature === 'hybrid' && testConfig.selectedFeatures) {
      /* Hybrid mode: build separate pools per feature */
      const pools = {};
      const featureOrder = [];

      for (const fc of testConfig.selectedFeatures) {
        const builder = poolBuilders[fc.feature];
        if (builder) {
          /* Alphabet has no numeric range — call builder with no args */
          const pool = fc.feature === 'alphabet'
            ? builder()
            : builder(fc.rangeStart, fc.rangeEnd);

          pools[fc.feature] = {
            pool,
            index: 0,
            rangeStart: fc.rangeStart,
            rangeEnd: fc.rangeEnd,
          };
          featureOrder.push(fc.feature);
        }
      }

      hybridPoolsRef.current = pools;
      hybridFeatureOrderRef.current = featureOrder;
      roundRobinIndexRef.current = 0;
    } else {
      /* Single feature mode */
      const builder = poolBuilders[testConfig.feature];
      if (builder) {
        /* Alphabet has no numeric range */
        const pool = testConfig.feature === 'alphabet'
          ? builder()
          : builder(testConfig.rangeStart, testConfig.rangeEnd);
        poolRef.current = pool;
        poolIndexRef.current = 0;
      }
    }
  }, [configKey]); // eslint-disable-line react-hooks/exhaustive-deps

  /**
   * Get the next question from the pool.
   * Automatically reshuffles when pool is exhausted (infinite).
   */
  const getNextQuestion = useCallback(() => {
    if (!testConfig) return null;

    if (testConfig.feature === 'hybrid' && hybridPoolsRef.current) {
      return getNextHybridQuestion();
    }

    return getNextSingleQuestion();
  }, [configKey]); // eslint-disable-line react-hooks/exhaustive-deps

  /**
   * Get next question from a single-feature pool.
   */
  function getNextSingleQuestion() {
    /* If pool doesn't exist or is exhausted, rebuild */
    if (!poolRef.current || poolIndexRef.current >= poolRef.current.length) {
      const builder = poolBuilders[testConfig.feature];
      /* Alphabet has no numeric range */
      poolRef.current = testConfig.feature === 'alphabet'
        ? builder()
        : builder(testConfig.rangeStart, testConfig.rangeEnd);
      poolIndexRef.current = 0;
    }

    const questionFn = poolRef.current[poolIndexRef.current];
    poolIndexRef.current++;
    return questionFn();
  }

  /**
   * Get next question from hybrid pools using round-robin.
   */
  function getNextHybridQuestion() {
    const featureOrder = hybridFeatureOrderRef.current;
    const pools = hybridPoolsRef.current;

    if (!featureOrder.length || !pools) return null;

    const featureKey = featureOrder[roundRobinIndexRef.current % featureOrder.length];
    const poolData = pools[featureKey];

    /* If this category's pool is exhausted, rebuild it */
    if (poolData.index >= poolData.pool.length) {
      const builder = poolBuilders[featureKey];
      /* Alphabet has no numeric range */
      poolData.pool = featureKey === 'alphabet'
        ? builder()
        : builder(poolData.rangeStart, poolData.rangeEnd);
      poolData.index = 0;
    }

    const questionFn = poolData.pool[poolData.index];
    poolData.index++;
    roundRobinIndexRef.current++;

    return questionFn();
  }

  /**
   * Reset all pools (for restarting a test).
   */
  const resetPools = useCallback(() => {
    poolRef.current = null;
    poolIndexRef.current = 0;
    hybridPoolsRef.current = null;
    hybridFeatureOrderRef.current = [];
    roundRobinIndexRef.current = 0;
  }, []);

  return {
    initPools,
    getNextQuestion,
    resetPools,
  };
}
