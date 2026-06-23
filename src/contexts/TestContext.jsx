/**
 * TestContext — Central state management for the test engine.
 * Uses Context API with useReducer for predictable state transitions.
 * All actions wrapped in useCallback, derived values in useMemo.
 */

import { createContext, useContext, useReducer, useCallback, useMemo } from 'react';
import { calculateAccuracy, calculateAvgTime, formatDuration } from '../utils/helpers/calculateAccuracy';

const TestContext = createContext(null);

/* --- Initial State --- */
const initialState = {
  testConfig: null,
  currentQuestion: null,
  score: 0,
  questionHistory: [],
  correctCount: 0,
  wrongCount: 0,
  timeoutCount: 0,
  sessionStartTime: null,
  sessionEndTime: null,
  isTestActive: false,
  questionIndex: 0,
  questionStartTime: null,
};

/* --- Action Types --- */
const ACTIONS = {
  START_TEST: 'START_TEST',
  SET_QUESTION: 'SET_QUESTION',
  SUBMIT_ANSWER: 'SUBMIT_ANSWER',
  HANDLE_TIMEOUT: 'HANDLE_TIMEOUT',
  FINISH_TEST: 'FINISH_TEST',
  RESET_TEST: 'RESET_TEST',
};

/* --- Reducer --- */
function testReducer(state, action) {
  switch (action.type) {
    case ACTIONS.START_TEST:
      return {
        ...initialState,
        testConfig: action.payload.config,
        isTestActive: true,
        sessionStartTime: Date.now(),
        questionStartTime: Date.now(),
      };

    case ACTIONS.SET_QUESTION:
      return {
        ...state,
        currentQuestion: action.payload.question,
        questionIndex: state.questionIndex + 1,
        questionStartTime: Date.now(),
      };

    case ACTIONS.SUBMIT_ANSWER: {
      const { selectedIndex, question } = action.payload;
      const isCorrect = selectedIndex === question.correctIndex;
      const timeTaken = Date.now() - state.questionStartTime;

      const historyEntry = {
        question: question.questionText,
        questionType: question.type,
        userAnswer: question.options[selectedIndex],
        correctAnswer: question.correctAnswer,
        status: isCorrect ? 'correct' : 'wrong',
        timeTaken,
        options: question.options,
        selectedIndex,
        correctIndex: question.correctIndex,
      };

      return {
        ...state,
        score: isCorrect ? state.score + 1 : state.score - 1,
        correctCount: isCorrect ? state.correctCount + 1 : state.correctCount,
        wrongCount: isCorrect ? state.wrongCount : state.wrongCount + 1,
        questionHistory: [...state.questionHistory, historyEntry],
      };
    }

    case ACTIONS.HANDLE_TIMEOUT: {
      const { question } = action.payload;
      const timeTaken = Date.now() - state.questionStartTime;

      const historyEntry = {
        question: question.questionText,
        questionType: question.type,
        userAnswer: null,
        correctAnswer: question.correctAnswer,
        status: 'timeout',
        timeTaken,
        options: question.options,
        selectedIndex: -1,
        correctIndex: question.correctIndex,
      };

      return {
        ...state,
        score: state.score - 1,
        timeoutCount: state.timeoutCount + 1,
        questionHistory: [...state.questionHistory, historyEntry],
      };
    }

    case ACTIONS.FINISH_TEST:
      return {
        ...state,
        isTestActive: false,
        sessionEndTime: Date.now(),
      };

    case ACTIONS.RESET_TEST:
      return { ...initialState };

    default:
      return state;
  }
}

/* --- Provider --- */
export function TestProvider({ children }) {
  const [state, dispatch] = useReducer(testReducer, initialState);

  const startTest = useCallback((config) => {
    dispatch({ type: ACTIONS.START_TEST, payload: { config } });
  }, []);

  const setQuestion = useCallback((question) => {
    dispatch({ type: ACTIONS.SET_QUESTION, payload: { question } });
  }, []);

  const submitAnswer = useCallback((selectedIndex, question) => {
    dispatch({ type: ACTIONS.SUBMIT_ANSWER, payload: { selectedIndex, question } });
  }, []);

  const handleTimeout = useCallback((question) => {
    dispatch({ type: ACTIONS.HANDLE_TIMEOUT, payload: { question } });
  }, []);

  const finishTest = useCallback(() => {
    dispatch({ type: ACTIONS.FINISH_TEST });
  }, []);

  const resetTest = useCallback(() => {
    dispatch({ type: ACTIONS.RESET_TEST });
  }, []);

  /* --- Derived Values --- */
  const totalAttempted = useMemo(
    () => state.questionHistory.length,
    [state.questionHistory.length]
  );

  const accuracy = useMemo(
    () => calculateAccuracy(state.correctCount, totalAttempted),
    [state.correctCount, totalAttempted]
  );

  const totalTimeSpent = useMemo(
    () => state.questionHistory.reduce((sum, q) => sum + q.timeTaken, 0),
    [state.questionHistory]
  );

  const avgTimePerQuestion = useMemo(
    () => calculateAvgTime(totalTimeSpent, totalAttempted),
    [totalTimeSpent, totalAttempted]
  );

  const sessionDuration = useMemo(() => {
    if (!state.sessionStartTime) return '0s';
    const endTime = state.sessionEndTime || Date.now();
    return formatDuration(endTime - state.sessionStartTime);
  }, [state.sessionStartTime, state.sessionEndTime]);

  const sessionDurationMs = useMemo(() => {
    if (!state.sessionStartTime) return 0;
    const endTime = state.sessionEndTime || Date.now();
    return endTime - state.sessionStartTime;
  }, [state.sessionStartTime, state.sessionEndTime]);

  const value = useMemo(
    () => ({
      ...state,
      totalAttempted,
      accuracy,
      avgTimePerQuestion,
      sessionDuration,
      sessionDurationMs,
      startTest,
      setQuestion,
      submitAnswer,
      handleTimeout,
      finishTest,
      resetTest,
    }),
    [
      state,
      totalAttempted,
      accuracy,
      avgTimePerQuestion,
      sessionDuration,
      sessionDurationMs,
      startTest,
      setQuestion,
      submitAnswer,
      handleTimeout,
      finishTest,
      resetTest,
    ]
  );

  return (
    <TestContext.Provider value={value}>
      {children}
    </TestContext.Provider>
  );
}

/* --- Hook --- */
export function useTest() {
  const context = useContext(TestContext);
  if (!context) {
    throw new Error('useTest must be used within a TestProvider');
  }
  return context;
}

export default TestContext;
