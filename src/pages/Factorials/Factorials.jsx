import { useState, useCallback } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useTest } from "../../contexts/TestContext";
import GlassCard from "../../components/GlassCard/GlassCard";
import { appConfig } from "../../config";
import "./Factorials.css";
import "../Squares/Squares.css";

export default function Factorials() {
  const navigate = useNavigate();
  const { startTest } = useTest();

  const [rangeStart, setRangeStart] = useState(
    appConfig.defaultRanges.factorials.start,
  );
  const [rangeEnd, setRangeEnd] = useState(
    appConfig.defaultRanges.factorials.end,
  );
  const timer = appConfig.timerSeconds;
  const [errors, setErrors] = useState({});

  const validate = useCallback(() => {
    const newErrors = {};
    if (rangeStart < 1) newErrors.rangeStart = "Must be at least 1";
    if (rangeEnd < rangeStart) newErrors.rangeEnd = "Must be ≥ Range Start";
    if (rangeEnd > 20) newErrors.rangeEnd = "Must be ≤ 20";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [rangeStart, rangeEnd]);

  const handleStart = useCallback(() => {
    if (!validate()) return;
    startTest({
      feature: "factorials",
      rangeStart: Number(rangeStart),
      rangeEnd: Number(rangeEnd),
      timer: Number(timer),
    });
    navigate("/test");
  }, [validate, startTest, rangeStart, rangeEnd, timer, navigate]);

  return (
    <div className="config-page container">
      <header className="config-page-header">
        <span className="config-page-icon" aria-hidden="true">
          !
        </span>
        <h1 className="config-page-title text-gradient">Factorials Practice</h1>
        <p className="config-page-subtitle">Master factorial calculations</p>
      </header>

      <GlassCard className="config-card" tint="blush">
        <div
          className="config-form"
          role="form"
          aria-label="Factorials Configuration"
        >
          <div className="config-field">
            <label className="config-label" htmlFor="fc-range-start">
              Range
            </label>
            <div className="config-input-row">
              <div>
                <input
                  id="fc-range-start"
                  type="number"
                  className={`glass-input ${errors.rangeStart ? "error" : ""}`}
                  value={rangeStart}
                  onChange={(e) => setRangeStart(Number(e.target.value))}
                  placeholder="Start"
                  min="1"
                  aria-label="Range start"
                />
                {errors.rangeStart && (
                  <span className="config-error">{errors.rangeStart}</span>
                )}
              </div>
              <div>
                <input
                  id="fc-range-end"
                  type="number"
                  className={`glass-input ${errors.rangeEnd ? "error" : ""}`}
                  value={rangeEnd}
                  onChange={(e) => setRangeEnd(Number(e.target.value))}
                  placeholder="End"
                  min="1"
                  aria-label="Range end"
                />
                {errors.rangeEnd && (
                  <span className="config-error">{errors.rangeEnd}</span>
                )}
              </div>
            </div>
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

      <Link to="/" className="config-back-btn">
        ← Back to Home
      </Link>
    </div>
  );
}
