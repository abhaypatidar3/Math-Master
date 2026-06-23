import './GlassCard.css';

export default function GlassCard({ children, className = '', hoverable = false, tint = '' }) {
  const classes = [
    'glass-card',
    hoverable ? 'hoverable' : '',
    tint ? `glass-${tint}` : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return <div className={classes}>{children}</div>;
}
