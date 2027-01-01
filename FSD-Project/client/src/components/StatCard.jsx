import { Icons } from './Icons';

export function StatCard({ label, value, meta, icon = 'dashboard', tone = 'sunset', className = '' }) {
  const IconComponent = Icons[icon] || Icons.dashboard;
  const toneClass =
    tone === 'warning'
      ? 'stat-icon-warning'
      : tone === 'success'
        ? 'stat-icon-success'
        : tone === 'rose'
          ? 'stat-icon-rose'
          : '';

  return (
    <div className={`stat-card ${className}`.trim()}>
      <div>
        <div className="stat-label">{label}</div>
        <div className="stat-value">{value}</div>
        {meta && <div className="stat-meta">{meta}</div>}
      </div>
      <div className={`stat-icon ${toneClass}`.trim()}>
        <IconComponent size={22} />
      </div>
    </div>
  );
}
