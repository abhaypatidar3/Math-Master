/**
 * useTimer Hook
 * High-resolution countdown timer using performance.now() to prevent drift.
 * Fires onTimeout exactly once when time expires.
 * Supports reset, pause, and urgency CSS class for last 3 seconds.
 */

import { useState, useRef, useCallback, useEffect } from 'react';

export function useTimer(durationSeconds, onTimeout) {
  const [timeLeft, setTimeLeft] = useState(durationSeconds);
  const [isRunning, setIsRunning] = useState(false);

  const intervalRef = useRef(null);
  const startTimeRef = useRef(null);
  const durationMsRef = useRef(durationSeconds * 1000);
  const onTimeoutRef = useRef(onTimeout);
  const hasTimedOutRef = useRef(false);

  /* Keep callback ref fresh */
  useEffect(() => {
    onTimeoutRef.current = onTimeout;
  }, [onTimeout]);

  /* Update duration ref when durationSeconds changes */
  useEffect(() => {
    durationMsRef.current = durationSeconds * 1000;
  }, [durationSeconds]);

  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const startTimer = useCallback(() => {
    clearTimer();
    hasTimedOutRef.current = false;
    startTimeRef.current = performance.now();
    setIsRunning(true);
    setTimeLeft(durationMsRef.current / 1000);

    intervalRef.current = setInterval(() => {
      const elapsed = performance.now() - startTimeRef.current;
      const remaining = Math.max(0, durationMsRef.current - elapsed);
      const remainingSeconds = Math.ceil(remaining / 1000);

      setTimeLeft(remainingSeconds);

      if (remaining <= 0 && !hasTimedOutRef.current) {
        hasTimedOutRef.current = true;
        clearTimer();
        setIsRunning(false);
        setTimeLeft(0);
        if (onTimeoutRef.current) {
          onTimeoutRef.current();
        }
      }
    }, 100); /* 100ms tick for smooth updates without perf impact */
  }, [clearTimer]);

  const resetTimer = useCallback(() => {
    clearTimer();
    hasTimedOutRef.current = false;
    startTimeRef.current = performance.now();
    setTimeLeft(Math.ceil(durationMsRef.current / 1000));
    setIsRunning(true);

    intervalRef.current = setInterval(() => {
      const elapsed = performance.now() - startTimeRef.current;
      const remaining = Math.max(0, durationMsRef.current - elapsed);
      const remainingSeconds = Math.ceil(remaining / 1000);

      setTimeLeft(remainingSeconds);

      if (remaining <= 0 && !hasTimedOutRef.current) {
        hasTimedOutRef.current = true;
        clearTimer();
        setIsRunning(false);
        setTimeLeft(0);
        if (onTimeoutRef.current) {
          onTimeoutRef.current();
        }
      }
    }, 100);
  }, [clearTimer]);

  const pauseTimer = useCallback(() => {
    clearTimer();
    setIsRunning(false);
  }, [clearTimer]);

  /* Cleanup on unmount */
  useEffect(() => {
    return () => clearTimer();
  }, [clearTimer]);

  const isUrgent = timeLeft <= 3 && timeLeft > 0 && isRunning;

  return {
    timeLeft,
    isRunning,
    isUrgent,
    startTimer,
    resetTimer,
    pauseTimer,
    totalDuration: durationSeconds,
  };
}
