import { useState, useCallback, useMemo } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useTest } from "../../contexts/TestContext";
import GlassCard from "../../components/GlassCard/GlassCard";
import { appConfig } from "../../config";
import "./Hybrid.css";
import "../Squares/Squares.css";

const FEATURE_OPTIONS = [
  {
    key: "squares",
    label: "Squares",
    icon: "²",
    hasRange: true,
    defaultStart: appConfig.defaultRanges.squares.start,
    defaultEnd: appConfig.defaultRanges.squares.end,
  },
  {
    key: "cubes",
    label: "Cubes",
    icon: "³",
    hasRange: true,
    defaultStart: appConfig.defaultRanges.cubes.start,
    defaultEnd: appConfig.defaultRanges.cubes.end,
  },
  {
    key: "factorials",
    label: "Factorials",
    icon: "!",
    hasRange: true,
    defaultStart: appConfig.defaultRanges.factorials.start,
    defaultEnd: appConfig.defaultRanges.factorials.end,
  },
  {
    key: "tables",
    label: "Tables",
    icon: "×",
    hasRange: true,
    defaultStart: appConfig.defaultRanges.tables.start,
    defaultEnd: appConfig.defaultRanges.tables.end,
  },
  {
    key: "alphabet",
    label: "Alphabet Positioning",
    icon: "Aᴮ",
    hasRange: false,
  },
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
  const timer = appConfig.timerSeconds;
  const [errors, setErrors] = useState({});

  const selectedCount = useMemo(
    () => Object.values(selected).filter(Boolean).length,
    [selected],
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
      newErrors.selection = "Select at least 2 features";
    }

    /* Validate each selected feature's range (only ranged features) */
    for (const key of Object.keys(selected)) {
      if (!selected[key]) continue;
      const featureMeta = FEATURE_OPTIONS.find((f) => f.key === key);
      if (!featureMeta?.hasRange) continue; /* alphabet has no range */
      const range = ranges[key];
      if (range.start < 1) {
        newErrors[`${key}_start`] = "Must be at least 1";
      }
      if (range.end < range.start) {
        newErrors[`${key}_end`] = "Must be ≥ Start";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [selectedCount, timer, selected, ranges]);

  const handleStart = useCallback(() => {
    if (!validate()) return;

    const selectedFeatures = Object.keys(selected)
      .filter((key) => selected[key])
      .map((key) => {
        const featureMeta = FEATURE_OPTIONS.find((f) => f.key === key);
        if (featureMeta?.hasRange) {
          return {
            feature: key,
            rangeStart: ranges[key].start,
            rangeEnd: ranges[key].end,
          };
        }
        /* Alphabet — no range args */
        return { feature: key };
      });

    startTest({
      feature: "hybrid",
      selectedFeatures,
      timer: Number(timer),
    });

    navigate("/test");
  }, [validate, selected, ranges, timer, startTest, navigate]);

  return (
    <div className="config-page container">
      <header className="config-page-header">
        <span className="config-page-icon" aria-hidden="true">
          ∞
        </span>
        <h1 className="config-page-title text-gradient">Hybrid Practice</h1>
        <p className="config-page-subtitle">
          Combine multiple features for a mixed challenge
        </p>
      </header>

      <GlassCard className="config-card" style={{ maxWidth: "560px" }}>
        <div
          className="config-form"
          role="form"
          aria-label="Hybrid Configuration"
        >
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
                  className={`hybrid-feature-option ${selected[feature.key] ? "selected" : ""}`}
                >
                  <input
                    type="checkbox"
                    className="glass-checkbox"
                    checked={!!selected[feature.key]}
                    onChange={() => toggleFeature(feature.key)}
                    aria-label={`Select ${feature.label}`}
                  />
                  <span className="hybrid-feature-label">
                    <span aria-hidden="true">{feature.icon}</span>{" "}
                    {feature.label}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Range configs — only for ranged features that are selected */}
          {selectedCount > 0 && (
            <div className="hybrid-range-config">
              {FEATURE_OPTIONS.filter((f) => selected[f.key] && f.hasRange).map((feature) => (
                <div key={feature.key} className="hybrid-range-group">
                  <div className="hybrid-range-title">
                    {feature.label} Range
                  </div>
                  <div className="config-input-row">
                    <div>
                      <input
                        type="number"
                        className={`glass-input ${errors[`${feature.key}_start`] ? "error" : ""}`}
                        value={ranges[feature.key].start}
                        onChange={(e) =>
                          updateRange(feature.key, "start", e.target.value)
                        }
                        placeholder="Start"
                        min="1"
                        aria-label={`${feature.label} range start`}
                      />
                      {errors[`${feature.key}_start`] && (
                        <span className="config-error">
                          {errors[`${feature.key}_start`]}
                        </span>
                      )}
                    </div>
                    <div>
                      <input
                        type="number"
                        className={`glass-input ${errors[`${feature.key}_end`] ? "error" : ""}`}
                        value={ranges[feature.key].end}
                        onChange={(e) =>
                          updateRange(feature.key, "end", e.target.value)
                        }
                        placeholder="End"
                        min="1"
                        aria-label={`${feature.label} range end`}
                      />
                      {errors[`${feature.key}_end`] && (
                        <span className="config-error">
                          {errors[`${feature.key}_end`]}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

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

      <Link to="/" className="config-back-btn">
        ← Back to Home
      </Link>
    </div>
  );
}
