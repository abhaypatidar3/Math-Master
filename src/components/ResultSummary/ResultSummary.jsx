import { useMemo } from 'react';
import GlassCard from '../GlassCard/GlassCard';
import './ResultSummary.css';

export default function ResultSummary({
  score,
  totalAttempted,
  correctCount,
  wrongCount,
  timeoutCount,
  accuracy,
  avgTimePerQuestion,
  sessionDuration,
}) {
  const scoreColorClass = useMemo(() => {
    if (score > 0) return 'positive';
    if (score < 0) return 'negative';
    return 'neutral';
  }, [score]);

  const stats = useMemo(
    () => [
      {
        icon: '🏆',
        value: score > 0 ? `+${score}` : String(score),
        label: 'Final Score',
        colorClass: scoreColorClass,
        isScore: true,
      },
      {
        icon: '📝',
        value: String(totalAttempted),
        label: 'Total Attempted',
        colorClass: 'info',
      },
      {
        icon: '✅',
        value: String(correctCount),
        label: 'Correct',
        colorClass: 'positive',
      },
      {
        icon: '❌',
        value: String(wrongCount),
        label: 'Wrong',
        colorClass: 'negative',
      },
      {
        icon: '⏰',
        value: String(timeoutCount),
        label: 'Timeout',
        colorClass: 'timeout-color',
      },
      {
        icon: '🎯',
        value: `${accuracy}%`,
        label: 'Accuracy',
        colorClass: accuracy >= 70 ? 'positive' : accuracy >= 40 ? 'warn' : 'negative',
      },
      {
        icon: '⚡',
        value: `${avgTimePerQuestion}s`,
        label: 'Avg Time / Question',
        colorClass: 'info',
      },
      {
        icon: '🕐',
        value: sessionDuration,
        label: 'Session Duration',
        colorClass: 'neutral',
      },
    ],
    [score, totalAttempted, correctCount, wrongCount, timeoutCount, accuracy, avgTimePerQuestion, sessionDuration, scoreColorClass]
  );

  return (
    <section className="result-summary" aria-label="Test Results Summary">
      {stats.map((stat) => (
        <GlassCard
          key={stat.label}
          className={`result-stat-card${stat.isScore ? ' score-card' : ''}`}
          hoverable
        >
          <div className="result-stat-icon" aria-hidden="true">
            {stat.icon}
          </div>
          <div className={`result-stat-value ${stat.colorClass}`}>
            {stat.value}
          </div>
          <div className="result-stat-label">{stat.label}</div>
        </GlassCard>
      ))}
    </section>
  );
}
