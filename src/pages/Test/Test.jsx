import { useState, useCallback, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTest } from '../../contexts/TestContext';
import { useTimer } from '../../hooks/useTimer';
import { useQuestionGenerator } from '../../hooks/useQuestionGenerator';
import QuestionCard from '../../components/QuestionCard/QuestionCard';
import Timer from '../../components/Timer/Timer';
import OptionButton from '../../components/OptionButton/OptionButton';
import './Test.css';

/**
 * Test Page — the infinite quiz engine.
 * Shows: Question, Timer, Score, 4 Options, Finish Button.
 * Does NOT show: accuracy, correct/wrong/timeout counts.
 */
export default function Test() {
  const navigate = useNavigate();
  const {
    testConfig,
    currentQuestion,
    score,
    questionIndex,
    setQuestion,
    submitAnswer,
    handleTimeout: contextHandleTimeout,
    finishTest,
  } = useTest();

  const { initPools, getNextQuestion } = useQuestionGenerator(testConfig);

  const [optionStates, setOptionStates] = useState([
    'default', 'default', 'default', 'default',
  ]);
  // isAnswered state drives UI re-render (disabled buttons)
  const [isAnswered, setIsAnswered] = useState(false);

  // Refs for callback closures (avoid stale state inside timer/setTimeout)
  const isAnsweredRef = useRef(false);
  const currentQuestionRef = useRef(null);
  const transitionTimeoutRef = useRef(null);
  const hasInitializedRef = useRef(false);

  // Keep currentQuestionRef in sync
  useEffect(() => {
    currentQuestionRef.current = currentQuestion;
  }, [currentQuestion]);

  /* ── loadNextQuestion (defined before useTimer so resetTimer is in scope) ── */
  const loadNextQuestionRef = useRef(null);

  /* Handle timeout from timer — uses refs to avoid stale closures */
  const onTimeout = useCallback(() => {
    if (isAnsweredRef.current || !currentQuestionRef.current) return;
    isAnsweredRef.current = true;
    setIsAnswered(true);

    const q = currentQuestionRef.current;

    /* Mark correct answer with timeout styling */
    const newStates = ['default', 'default', 'default', 'default'];
    newStates[q.correctIndex] = 'timeout-reveal';
    setOptionStates(newStates);

    contextHandleTimeout(q);

    /* Transition to next question after 1000ms */
    transitionTimeoutRef.current = setTimeout(() => {
      loadNextQuestionRef.current?.();
    }, 1000);
  }, [contextHandleTimeout]);

  const { timeLeft, isUrgent, resetTimer } = useTimer(
    testConfig?.timer || 10,
    onTimeout
  );

  /* ── Load next question ── */
  const loadNextQuestion = useCallback(() => {
    const nextQ = getNextQuestion();
    if (nextQ) {
      isAnsweredRef.current = false;
      setIsAnswered(false);
      setOptionStates(['default', 'default', 'default', 'default']);
      setQuestion(nextQ);
      // resetTimer is called by the useEffect watching currentQuestion
    }
  }, [getNextQuestion, setQuestion]);

  // Keep the ref up to date so onTimeout can call the latest version
  useEffect(() => {
    loadNextQuestionRef.current = loadNextQuestion;
  }, [loadNextQuestion]);

  /* ── Start timer whenever a new question is displayed ── */
  useEffect(() => {
    if (!currentQuestion) return;
    resetTimer();
  }, [currentQuestion]); // eslint-disable-line react-hooks/exhaustive-deps
  // NOTE: resetTimer is stable (wrapped in useCallback with no deps that change)

  /* ── Initialize test on mount ── */
  useEffect(() => {
    if (!testConfig || hasInitializedRef.current) return;
    hasInitializedRef.current = true;
    initPools();

    const firstQuestion = getNextQuestion();
    if (firstQuestion) {
      isAnsweredRef.current = false;
      setIsAnswered(false);
      setQuestion(firstQuestion);
      // Timer will start via the currentQuestion useEffect above
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  /* ── Block browser back button while on Test page ── */
  useEffect(() => {
    // Push a duplicate entry so there's always something to pop back to
    window.history.pushState(null, '', window.location.href);

    const handlePopState = () => {
      // Re-push every time the user tries to go back
      window.history.pushState(null, '', window.location.href);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  /* ── Redirect if no test config ── */
  useEffect(() => {
    if (!testConfig) {
      navigate('/', { replace: true });
    }
  }, [testConfig, navigate]);

  /* ── Cleanup on unmount ── */
  useEffect(() => {
    return () => {
      if (transitionTimeoutRef.current) {
        clearTimeout(transitionTimeoutRef.current);
      }
    };
  }, []);

  /* ── Handle answer selection ── */
  const handleAnswer = useCallback((selectedIndex) => {
    if (isAnsweredRef.current || !currentQuestionRef.current) return;
    isAnsweredRef.current = true;
    setIsAnswered(true);

    const q = currentQuestionRef.current;
    const isCorrect = selectedIndex === q.correctIndex;
    submitAnswer(selectedIndex, q);

    /* Set option states */
    const newStates = ['default', 'default', 'default', 'default'];
    if (isCorrect) {
      newStates[selectedIndex] = 'correct';
    } else {
      newStates[selectedIndex] = 'wrong';
      newStates[q.correctIndex] = 'reveal-correct';
    }
    setOptionStates(newStates);

    /* Transition delay: 800ms correct, 1000ms wrong */
    const delay = isCorrect ? 800 : 1000;
    transitionTimeoutRef.current = setTimeout(() => {
      loadNextQuestionRef.current?.();
    }, delay);
  }, [submitAnswer]);

  /* ── Handle finish ── */
  const handleFinish = useCallback(() => {
    if (transitionTimeoutRef.current) {
      clearTimeout(transitionTimeoutRef.current);
    }
    finishTest();
    navigate('/result');
  }, [finishTest, navigate]);

  /* ── Loading state ── */
  if (!testConfig || !currentQuestion) {
    return (
      <div className="test-page">
        <div className="test-loading">
          <div className="test-loading-spinner" />
          <span>Preparing your test...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="test-page">
      <div className="test-container">
        {/* Header: Timer */}
        <div className="test-header">
          <Timer
            timeLeft={timeLeft}
            totalDuration={testConfig.timer}
            isUrgent={isUrgent}
          />
        </div>

        {/* Question + Options */}
        <div>
          <QuestionCard
            question={currentQuestion}
            questionIndex={questionIndex}
            score={score}
          />

          <div className="test-options" role="group" aria-label="Answer options">
            {currentQuestion.options.map((option, index) => (
              <OptionButton
                key={`${currentQuestion.id}-${index}`}
                text={option}
                index={index}
                onClick={handleAnswer}
                state={optionStates[index]}
                disabled={isAnswered}
              />
            ))}
          </div>
        </div>

        {/* Finish Button */}
        <div className="test-finish-wrapper">
          <button
            className="glass-btn glass-btn-danger test-finish-btn"
            onClick={handleFinish}
            type="button"
            aria-label="Finish test and see results"
          >
            Finish Test
          </button>
        </div>
      </div>
    </div>
  );
}
