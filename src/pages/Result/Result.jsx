import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTest } from '../../contexts/TestContext';
import ResultSummary from '../../components/ResultSummary/ResultSummary';
import ReviewList from '../../components/ReviewList/ReviewList';
import './Result.css';

export default function Result() {
  const navigate = useNavigate();
  const {
    score,
    totalAttempted,
    correctCount,
    wrongCount,
    timeoutCount,
    accuracy,
    avgTimePerQuestion,
    sessionDuration,
    questionHistory,
    testConfig,
    resetTest,
  } = useTest();

  /* Determine header emoji based on performance */
  const headerEmoji = useMemo(() => {
    if (totalAttempted === 0) return '📊';
    if (accuracy >= 90) return '🏆';
    if (accuracy >= 70) return '🌟';
    if (accuracy >= 50) return '💪';
    return '📈';
  }, [accuracy, totalAttempted]);

  const headerMessage = useMemo(() => {
    if (totalAttempted === 0) return 'No questions attempted';
    if (accuracy >= 90) return 'Outstanding Performance!';
    if (accuracy >= 70) return 'Great Job!';
    if (accuracy >= 50) return 'Good Effort!';
    return 'Keep Practicing!';
  }, [accuracy, totalAttempted]);

  /* If no test data, show message */
  if (!testConfig && totalAttempted === 0) {
    return (
      <div className="result-page container">
        <div className="result-no-data">
          <p>No test data available.</p>
          <button
            className="glass-btn glass-btn-primary result-action-btn"
            onClick={() => navigate('/')}
            type="button"
            style={{ marginTop: 'var(--space-4)' }}
          >
            Go to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="result-page container page-transition">
      {/* Floating Home Button — mobile only, fixed top-left */}
      <button
        className="result-float-home"
        onClick={() => { resetTest(); navigate('/'); }}
        type="button"
        aria-label="Go to home"
        title="Home"
      >
        🏠
      </button>

      {/* Header */}
      <header className="result-header">
        <span className="result-header-icon" aria-hidden="true">
          {headerEmoji}
        </span>
        <h1 className="result-header-title text-gradient">{headerMessage}</h1>
        <p className="result-header-subtitle">
          Here's how you performed in this session
        </p>
      </header>

      {/* Stats Summary */}
      <ResultSummary
        score={score}
        totalAttempted={totalAttempted}
        correctCount={correctCount}
        wrongCount={wrongCount}
        timeoutCount={timeoutCount}
        accuracy={accuracy}
        avgTimePerQuestion={avgTimePerQuestion}
        sessionDuration={sessionDuration}
      />

      {/* Action Buttons */}
      <div className="result-actions">
        <button
          className="glass-btn glass-btn-primary result-action-btn"
          onClick={() => {
            resetTest();
            navigate(-1);
          }}
          type="button"
          aria-label="Practice again"
        >
          Practice Again
        </button>
        <button
          className="glass-btn result-action-btn"
          onClick={() => {
            resetTest();
            navigate('/');
          }}
          type="button"
          aria-label="Go to home"
        >
          Home
        </button>
      </div>

      {/* Question Review */}
      {questionHistory.length > 0 && (
        <section aria-label="Question Review">
          <h2 className="result-review-title text-gradient">Question Review</h2>
          <ReviewList questionHistory={questionHistory} />
        </section>
      )}
    </div>
  );
}
