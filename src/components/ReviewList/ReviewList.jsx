import { useState, useMemo } from 'react';
import GlassCard from '../GlassCard/GlassCard';
import './ReviewList.css';

export default function ReviewList({ questionHistory }) {
  const [wrongOpen, setWrongOpen] = useState(true);
  const [correctOpen, setCorrectOpen] = useState(true);

  const { wrongQuestions, correctQuestions } = useMemo(() => {
    const wrong = [];
    const correct = [];

    for (const item of questionHistory) {
      if (item.status === 'correct') {
        correct.push(item);
      } else {
        wrong.push(item);
      }
    }

    return { wrongQuestions: wrong, correctQuestions: correct };
  }, [questionHistory]);

  return (
    <div className="review-sections" aria-label="Question Review">
      {/* Wrong Questions (shown first) */}
      <section className="review-section">
        <button
          className="review-section-header"
          onClick={() => setWrongOpen((prev) => !prev)}
          aria-expanded={wrongOpen}
          aria-controls="wrong-questions-list"
          type="button"
        >
          <div className="review-section-title">
            <span aria-hidden="true">❌</span>
            <span>Wrong & Timed Out</span>
            <span className="review-section-count">{wrongQuestions.length}</span>
          </div>
          <span className={`review-section-toggle ${wrongOpen ? 'open' : ''}`} aria-hidden="true">
            ▼
          </span>
        </button>

        <div
          id="wrong-questions-list"
          className={`review-list ${wrongOpen ? '' : 'collapsed'}`}
          role="list"
        >
          {wrongQuestions.length === 0 ? (
            <GlassCard className="review-item">
              <p className="review-item-question" style={{ color: 'var(--text-muted)', textAlign: 'center' }}>
                🎉 No wrong answers — perfect!
              </p>
            </GlassCard>
          ) : (
            wrongQuestions.map((item, idx) => (
              <ReviewItem key={`wrong-${idx}`} item={item} />
            ))
          )}
        </div>
      </section>

      {/* Correct Questions */}
      <section className="review-section">
        <button
          className="review-section-header"
          onClick={() => setCorrectOpen((prev) => !prev)}
          aria-expanded={correctOpen}
          aria-controls="correct-questions-list"
          type="button"
        >
          <div className="review-section-title">
            <span aria-hidden="true">✅</span>
            <span>Correct Answers</span>
            <span className="review-section-count">{correctQuestions.length}</span>
          </div>
          <span className={`review-section-toggle ${correctOpen ? 'open' : ''}`} aria-hidden="true">
            ▼
          </span>
        </button>

        <div
          id="correct-questions-list"
          className={`review-list ${correctOpen ? '' : 'collapsed'}`}
          role="list"
        >
          {correctQuestions.length === 0 ? (
            <GlassCard className="review-item">
              <p className="review-item-question" style={{ color: 'var(--text-muted)', textAlign: 'center' }}>
                No correct answers yet.
              </p>
            </GlassCard>
          ) : (
            correctQuestions.map((item, idx) => (
              <ReviewItem key={`correct-${idx}`} item={item} />
            ))
          )}
        </div>
      </section>
    </div>
  );
}

function ReviewItem({ item }) {
  const formatValue = (val) => {
    if (val === null || val === undefined) return '—';
    return typeof val === 'number' ? val.toLocaleString() : String(val);
  };

  return (
    <GlassCard className="review-item" role="listitem">
      <div className="review-item-question">{item.question}</div>
      <div className="review-item-answers">
        {item.status !== 'correct' && (
          <div className="review-item-answer">
            <span className="review-item-answer-label">Your Answer:</span>
            <span className={`review-item-answer-value ${item.status}`}>
              {item.status === 'timeout' ? 'Timed Out' : formatValue(item.userAnswer)}
            </span>
          </div>
        )}
        <div className="review-item-answer">
          <span className="review-item-answer-label">Correct Answer:</span>
          <span className="review-item-answer-value correct">
            {formatValue(item.correctAnswer)}
          </span>
        </div>
        <span className={`review-item-status ${item.status}`}>
          {item.status === 'correct' ? '✓ Correct' : item.status === 'timeout' ? '⏰ Timeout' : '✗ Wrong'}
        </span>
      </div>
    </GlassCard>
  );
}
