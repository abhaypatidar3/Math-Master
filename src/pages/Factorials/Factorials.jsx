import { useState, useCallback } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useTest } from '../../contexts/TestContext';
import GlassCard from '../../components/GlassCard/GlassCard';
import './Factorials.css';
import '../Squares/Squares.css';

export default function Factorials() {
  const navigate = useNavigate();
  const { startTest } = useTest();

  const [rangeStart, setRangeStart] = useState(1);
  const [rangeEnd, setRangeEnd] = useState(10);
  const [timer, setTimer] = useState(10);
  const [errors, setErrors] = useState({});

  const validate = useCallback(() => {
    const newErrors = {};
    if (rangeStart < 1) newErrors.rangeStart = 'Must be at least 1';
    if (rangeEnd < rangeStart) newErrors.rangeEnd = 'Must be ≥ Range Start';
    if (rangeEnd > 20) newErrors.rangeEnd = 'Must be ≤ 20';
    if (timer <= 0) newErrors.timer = 'Must be greater than 0';
    if (timer > 300) newErrors.timer = 'Must be ≤ 300 seconds';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [rangeStart, rangeEnd, timer]);

  const handleStart = useCallback(() => {
    if (!validate()) return;
    startTest({
      feature: 'factorials',
      rangeStart: Number(rangeStart),
      rangeEnd: Number(rangeEnd),
      timer: Number(timer),
    });
    navigate('/test');
  }, [validate, startTest, rangeStart, rangeEnd, timer, navigate]);

  return (
    <div className="config-page container">
      <header className="config-page-header">
        <span className="config-page-icon" aria-hidden="true">!</span>
        <h1 className="config-page-title text-gradient">Factorials Practice</h1>
        <p className="config-page-subtitle">Master factorial calculations</p>
      </header>

      <GlassCard className="config-card" tint="blush">
        <div className="config-form" role="form" aria-label="Factorials Configuration">
          <div className="config-field">
            <label className="config-label" htmlFor="fc-range-start">Range</label>
            <div className="config-input-row">
              <div>
                <input
                  id="fc-range-start"
                  type="number"
                  className={`glass-input ${errors.rangeStart ? 'error' : ''}`}
                  value={rangeStart}
                  onChange={(e) => setRangeStart(Number(e.target.value))}
                  placeholder="Start"
                  min="1"
                  aria-label="Range start"
                />
                {errors.rangeStart && <span className="config-error">{errors.rangeStart}</span>}
              </div>
              <div>
                <input
                  id="fc-range-end"
                  type="number"
                  className={`glass-input ${errors.rangeEnd ? 'error' : ''}`}
                  value={rangeEnd}
                  onChange={(e) => setRangeEnd(Number(e.target.value))}
                  placeholder="End"
                  min="1"
                  aria-label="Range end"
                />
                {errors.rangeEnd && <span className="config-error">{errors.rangeEnd}</span>}
              </div>
            </div>
          </div>

          <div className="config-field">
            <label className="config-label" htmlFor="fc-timer">Timer (seconds)</label>
            <input
              id="fc-timer"
              type="number"
              className={`glass-input ${errors.timer ? 'error' : ''}`}
              value={timer}
              onChange={(e) => setTimer(Number(e.target.value))}
              placeholder="Seconds per question"
              min="1"
              aria-label="Timer in seconds"
            />
            {errors.timer && <span className="config-error">{errors.timer}</span>}
          </div>

          <button
            className="glass-btn glass-btn-primary config-start-btn"
            onClick={handleStart}
            type="button"
            aria-label="Start factorials test"
          >
            Start Practice →
          </button>
        </div>
      </GlassCard>

      <Link to="/" className="config-back-btn">← Back to Home</Link>
    </div>
  );
}
