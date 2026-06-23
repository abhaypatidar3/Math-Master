import { memo, useMemo } from 'react';
import './QuestionCard.css';

const TYPE_LABELS = {
  squares: 'Squares',
  cubes: 'Cubes',
  factorials: 'Factorials',
  tables: 'Tables',
};

function QuestionCard({ question, questionIndex, score }) {
  const scoreClass = useMemo(() => {
    if (score > 0) return 'positive';
    if (score < 0) return 'negative';
    return 'zero';
  }, [score]);

  if (!question) return null;

  return (
    <div className="question-card" key={question.id}>
      <div className="question-card-header">
        <span className="question-number">
          Question #{questionIndex}
        </span>
        <div className="question-score">
          <span className="question-score-label">Score:</span>
          <span className={`question-score-value ${scoreClass}`}>
            {score > 0 ? `+${score}` : score}
          </span>
        </div>
      </div>

      <span className="question-type-badge">
        {TYPE_LABELS[question.type] || question.type}
      </span>

      <h2 className="question-text">{question.questionText}</h2>
    </div>
  );
}

export default memo(QuestionCard);
