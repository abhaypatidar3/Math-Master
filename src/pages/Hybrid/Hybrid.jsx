import { useState, useCallback, useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useTest } from '../../contexts/TestContext';
import GlassCard from '../../components/GlassCard/GlassCard';
import './Hybrid.css';
import '../Squares/Squares.css';

const FEATURE_OPTIONS = [
  { key: 'squares', label: 'Squares', icon: '²', defaultStart: 11, defaultEnd: 30 },
  { key: 'cubes', label: 'Cubes', icon: '³', defaultStart: 1, defaultEnd: 20 },
  { key: 'factorials', label: 'Factorials', icon: '!', defaultStart: 1, defaultEnd: 10 },
  { key: 'tables', label: 'Tables', icon: '×', defaultStart: 2, defaultEnd: 20 },
];

export default function Hybrid() {
  const navigate = useNavigate();
  const { startTest } = useTest();

  const [selected, setSelected] = useState({});
  const [ranges, setRanges] = useState(() => {
    const initial = {};
    for (const f of FEATURE_OPTIONS) {
      initial[f.key] = { start: f.defaultStart, end: f.defaultEnd };
    }
    return initial;
  });
  const [timer, setTimer] = useState(10);
  const [errors, setErrors] = useState({});

  const selectedCount = useMemo(
    () => Object.values(selected).filter(Boolean).length,
    [selected]
  );

  const toggleFeature = useCallback((key) => {
    setSelected((prev) => {
      const newSelected = { ...prev };
      if (newSelected[key]) {
        delete newSelected[key];
      } else {
        /* Enforce max 4 */
        if (Object.values(newSelected).filter(Boolean).length >= 4) return prev;
        newSelected[key] = true;
      }
      return newSelected;
    });
  }, []);

  const updateRange = useCallback((key, field, value) => {
    setRanges((prev) => ({
      ...prev,
      [key]: { ...prev[key], [field]: Number(value) },
    }));
  }, []);

  const validate = useCallback(() => {
    const newErrors = {};

    if (selectedCount < 2) {
      newErrors.selection = 'Select at least 2 features';
    }

    if (timer <= 0) newErrors.timer = 'Must be greater than 0';
    if (timer > 300) newErrors.timer = 'Must be ≤ 300 seconds';

    /* Validate each selected feature's range */
    for (const key of Object.keys(selected)) {
      if (!selected[key]) continue;
      const range = ranges[key];
      if (range.start < 1) {
        newErrors[`${key}_start`] = 'Must be at least 1';
      }
      if (range.end < range.start) {
        newErrors[`${key}_end`] = 'Must be ≥ Start';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [selectedCount, timer, selected, ranges]);

  const handleStart = useCallback(() => {
    if (!validate()) return;

    const selectedFeatures = Object.keys(selected)
      .filter((key) => selected[key])
      .map((key) => ({
        feature: key,
        rangeStart: ranges[key].start,
        rangeEnd: ranges[key].end,
      }));

    startTest({
      feature: 'hybrid',
      selectedFeatures,
      timer: Number(timer),
    });

    navigate('/test');
  }, [validate, selected, ranges, timer, startTest, navigate]);

  return (
    <div className="config-page container">
      <header className="config-page-header">
        <span className="config-page-icon" aria-hidden="true">∞</span>
        <h1 className="config-page-title text-gradient">Hybrid Practice</h1>
        <p className="config-page-subtitle">
          Combine multiple features for a mixed challenge
        </p>
      </header>

      <GlassCard className="config-card" style={{ maxWidth: '560px' }}>
        <div className="config-form" role="form" aria-label="Hybrid Configuration">
          {/* Feature Selection */}
          <div className="config-field">
            <label className="config-label">
              Select Features ({selectedCount}/4)
            </label>
            {errors.selection && (
              <span className="config-error">{errors.selection}</span>
            )}
            <div className="hybrid-features">
              {FEATURE_OPTIONS.map((feature) => (
                <label
                  key={feature.key}
                  className={`hybrid-feature-option ${selected[feature.key] ? 'selected' : ''}`}
                >
                  <input
                    type="checkbox"
                    className="glass-checkbox"
                    checked={!!selected[feature.key]}
                    onChange={() => toggleFeature(feature.key)}
                    aria-label={`Select ${feature.label}`}
                  />
                  <span className="hybrid-feature-label">
                    <span aria-hidden="true">{feature.icon}</span>{' '}
                    {feature.label}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Range configs for selected features */}
          {selectedCount > 0 && (
            <div className="hybrid-range-config">
              {FEATURE_OPTIONS.filter((f) => selected[f.key]).map((feature) => (
                <div key={feature.key} className="hybrid-range-group">
                  <div className="hybrid-range-title">{feature.label} Range</div>
                  <div className="config-input-row">
                    <div>
                      <input
                        type="number"
                        className={`glass-input ${errors[`${feature.key}_start`] ? 'error' : ''}`}
                        value={ranges[feature.key].start}
                        onChange={(e) => updateRange(feature.key, 'start', e.target.value)}
                        placeholder="Start"
                        min="1"
                        aria-label={`${feature.label} range start`}
                      />
                      {errors[`${feature.key}_start`] && (
                        <span className="config-error">{errors[`${feature.key}_start`]}</span>
                      )}
                    </div>
                    <div>
                      <input
                        type="number"
                        className={`glass-input ${errors[`${feature.key}_end`] ? 'error' : ''}`}
                        value={ranges[feature.key].end}
                        onChange={(e) => updateRange(feature.key, 'end', e.target.value)}
                        placeholder="End"
                        min="1"
                        aria-label={`${feature.label} range end`}
                      />
                      {errors[`${feature.key}_end`] && (
                        <span className="config-error">{errors[`${feature.key}_end`]}</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Timer */}
          <div className="config-field">
            <label className="config-label" htmlFor="hybrid-timer">Timer (seconds)</label>
            <input
              id="hybrid-timer"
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
            disabled={selectedCount < 2}
            aria-label="Start hybrid test"
          >
            Start Practice →
          </button>
        </div>
      </GlassCard>

      <Link to="/" className="config-back-btn">← Back to Home</Link>
    </div>
  );
}
