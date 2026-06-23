import { useNavigate } from 'react-router-dom';
import './FeatureCard.css';

export default function FeatureCard({ title, icon, description, to, accentColor }) {
  const navigate = useNavigate();

  return (
    <button
      className="feature-card glass-card hoverable"
      onClick={() => navigate(to)}
      style={{ '--card-accent': accentColor }}
      aria-label={`Practice ${title}`}
      type="button"
    >
      <div className="feature-card-icon" aria-hidden="true">
        {icon}
      </div>
      <div className="feature-card-content">
        <h3 className="feature-card-title">{title}</h3>
        <p className="feature-card-description">{description}</p>
      </div>
    </button>
  );
}
