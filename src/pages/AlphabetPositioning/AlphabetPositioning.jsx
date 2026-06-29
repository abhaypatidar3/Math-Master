import { useCallback } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useTest } from "../../contexts/TestContext";
import GlassCard from "../../components/GlassCard/GlassCard";
import { appConfig } from "../../config";
import "../Squares/Squares.css";
import "./AlphabetPositioning.css";

export default function AlphabetPositioning() {
  const navigate = useNavigate();
  const { startTest } = useTest();

  const timer = appConfig.alphabetTimer;

  const handleStart = useCallback(() => {
    startTest({
      feature: "alphabet",
      timer: Number(timer),
    });
    navigate("/test");
  }, [startTest, timer, navigate]);

  return (
    <div className="config-page container">
      <header className="config-page-header">
        <span className="config-page-icon alphabet-icon" aria-hidden="true">
          Aᴮ
        </span>
        <h1 className="config-page-title text-gradient">
          Alphabet Positioning
        </h1>
        <p className="config-page-subtitle">
          Test your knowledge of letter positions in the English alphabet
        </p>
      </header>

      <GlassCard className="config-card" tint="purple">
        <div
          className="config-form"
          role="form"
          aria-label="Alphabet Positioning Configuration"
        >
          {/* Info block — no inputs needed */}
          <div className="alphabet-info-block">
            <div className="alphabet-info-row">
              <span className="alphabet-info-label">Alphabet</span>
              <span className="alphabet-info-value">A → Z (26 letters)</span>
            </div>
            <div className="alphabet-info-row">
              <span className="alphabet-info-label">Question Types</span>
              <span className="alphabet-info-value">Direct & Reverse</span>
            </div>
            <div className="alphabet-info-row">
              <span className="alphabet-info-label">Format</span>
              <span className="alphabet-info-value">4-option MCQ</span>
            </div>
            <div className="alphabet-info-row">
              <span className="alphabet-info-label">Timer</span>
              <span className="alphabet-info-value">
                {timer}s per question
              </span>
            </div>
          </div>

          <div className="alphabet-examples">
            <div className="alphabet-example">
              <span className="alphabet-example-label">Direct</span>
              <span className="alphabet-example-text">
                What is the position of M?
              </span>
            </div>
            <div className="alphabet-example">
              <span className="alphabet-example-label">Reverse</span>
              <span className="alphabet-example-text">
                Which alphabet is at position 18?
              </span>
            </div>
          </div>

          <button
            id="alphabet-start-btn"
            className="glass-btn glass-btn-primary config-start-btn"
            onClick={handleStart}
            type="button"
            aria-label="Start alphabet positioning test"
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
