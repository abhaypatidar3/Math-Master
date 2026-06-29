import { useMemo } from "react";
import FeatureCard from "../../components/FeatureCard/FeatureCard";
import GlassCard from "../../components/GlassCard/GlassCard";
import { appConfig } from "../../config";
import "./Home.css";

const FEATURES = [
  {
    title: "Squares",
    icon: "a²",
    description: "Master perfect squares",
    to: "/squares",
    accentColor: "linear-gradient(90deg, #CDB4DB, #FFC8DD)",
  },
  {
    title: "Cubes",
    icon: "a³",
    description: "Practice cubes³",
    to: "/cubes",
    accentColor: "linear-gradient(90deg, #FFC8DD, #FFAFCC)",
  },
  {
    title: "Factorials",
    icon: "!",
    description: "Learn factorials from 0! to 10!",
    to: "/factorials",
    accentColor: "linear-gradient(90deg, #FFAFCC, #BDE0FE)",
  },
  {
    title: "Tables",
    icon: "×",
    description: "Master multiplication tables",
    to: "/tables",
    accentColor: "linear-gradient(90deg, #BDE0FE, #A2D2FF)",
  },
  {
    title: "Hybrid",
    icon: "∞",
    description: "Mix multiple features in one test",
    to: "/hybrid",
    accentColor: "linear-gradient(90deg, #A2D2FF, #CDB4DB)",
  },
  {
    title: "Alphabet Positioning",
    icon: "Aᴮ",
    description: "Learn A–Z letter positions (1–26)",
    to: "/alphabet",
    accentColor: "linear-gradient(90deg, #CDB4DB, #BDE0FE)",
  },
];

export default function Home() {
  /* Generate reference data */
  const squaresData = useMemo(() => {
    const data = [];
    for (let i = 11; i <= 30; i++) {
      data.push({ expression: `${i}²`, result: i * i });
    }
    return data;
  }, []);

  const cubesData = useMemo(() => {
    const data = [];
    for (let i = 1; i <= 20; i++) {
      data.push({ expression: `${i}³`, result: i * i * i });
    }
    return data;
  }, []);

  const factorialsData = useMemo(() => {
    const data = [];
    data.push({ expression: `0!`, result: 1 });
    let fact = 1;
    for (let i = 1; i <= 10; i++) {
      fact *= i;
      data.push({ expression: `${i}!`, result: fact });
    }
    return data;
  }, []);

  return (
    <div className="home-page container">
      {/* Hero */}
      <header className="home-hero">
        <h1 className="home-hero-title">
          <span className="text-gradient">{appConfig.appName}</span>
          <br />
        </h1>
        <p className="home-hero-subtitle">
          Sharpen your mental math with infinite MCQ tests. Practice squares,
          cubes, factorials, multiplication tables, or mix them all together.
        </p>
      </header>

      {/* Feature Navigation */}
      <section
        className="home-features stagger-children"
        aria-label="Practice Features"
      >
        {FEATURES.map((feature) => (
          <FeatureCard key={feature.to} {...feature} />
        ))}
      </section>

      {/* Reference Tables (desktop only) */}
      <section className="home-tables-section" aria-label="Reference Tables">
        <h2 className="home-tables-title text-gradient">Quick Reference</h2>
        <div className="home-tables-grid">
          <GlassCard className="home-table-card" hoverable tint="pink">
            <h3 className="home-table-card-title">Squares (11² – 30²)</h3>
            <div
              className={`home-table-list${squaresData.length > 11 ? " multi-col" : ""}`}
            >
              {squaresData.map(({ expression, result }) => (
                <div key={expression} className="home-table-row">
                  <span className="home-table-expression">{expression}</span>
                  <span className="home-table-result">
                    {result.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard className="home-table-card" hoverable tint="blue">
            <h3 className="home-table-card-title">Cubes (1³ – 20³)</h3>
            <div
              className={`home-table-list${cubesData.length > 11 ? " multi-col" : ""}`}
            >
              {cubesData.map(({ expression, result }) => (
                <div key={expression} className="home-table-row">
                  <span className="home-table-expression">{expression}</span>
                  <span className="home-table-result">
                    {result.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard className="home-table-card" hoverable tint="blush">
            <h3 className="home-table-card-title">Factorials (1! – 10!)</h3>
            <div
              className={`home-table-list${factorialsData.length > 11 ? " multi-col" : ""}`}
            >
              {factorialsData.map(({ expression, result }) => (
                <div key={expression} className="home-table-row">
                  <span className="home-table-expression">{expression}</span>
                  <span className="home-table-result">
                    {result.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </section>
    </div>
  );
}
