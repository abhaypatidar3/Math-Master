import { memo, useMemo } from 'react';
import './Timer.css';

const RADIUS = 42;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const SIZE = 100;

function Timer({ timeLeft, totalDuration, isUrgent }) {
  const progress = useMemo(() => {
    if (totalDuration <= 0) return 0;
    return Math.max(0, Math.min(1, timeLeft / totalDuration));
  }, [timeLeft, totalDuration]);

  const dashOffset = useMemo(
    () => CIRCUMFERENCE * (1 - progress),
    [progress]
  );

  const colorClass = useMemo(() => {
    if (timeLeft <= 3) return 'urgent';
    if (timeLeft <= 5) return 'warning';
    return 'normal';
  }, [timeLeft]);

  return (
    <div className="timer-container" role="timer" aria-label={`${timeLeft} seconds remaining`}>
      <svg
        className="timer-svg"
        width={SIZE}
        height={SIZE}
        viewBox={`0 0 ${SIZE} ${SIZE}`}
      >
        <circle
          className="timer-track"
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
        />
        <circle
          className={`timer-progress ${colorClass}`}
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={dashOffset}
        />
      </svg>

      <div className="timer-text-container">
        <span className={`timer-value ${colorClass}`}>
          {timeLeft}
        </span>
        <span className="timer-label">sec</span>
      </div>
    </div>
  );
}

export default memo(Timer);
