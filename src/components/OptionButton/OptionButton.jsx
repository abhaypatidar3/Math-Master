import { memo } from 'react';
import './OptionButton.css';

const PREFIXES = ['A', 'B', 'C', 'D'];

/**
 * OptionButton — Single MCQ option
 * States: 'default', 'correct', 'wrong', 'reveal-correct', 'timeout-reveal'
 */
function OptionButton({ text, index, onClick, state = 'default', disabled = false }) {
  const stateClass = state !== 'default' ? state : '';

  return (
    <button
      className={`option-btn ${stateClass}`}
      onClick={() => !disabled && onClick(index)}
      disabled={disabled}
      type="button"
      aria-label={`Option ${PREFIXES[index]}: ${text}`}
    >
      <span className="option-btn-inner">
        <span className="option-btn-prefix">{PREFIXES[index]}</span>
        <span>{typeof text === 'number' ? text.toLocaleString() : text}</span>
      </span>
    </button>
  );
}

export default memo(OptionButton);
