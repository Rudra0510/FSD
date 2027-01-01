import { Icons } from './Icons';

export function EmptyState({ icon = 'notes', title, description, action }) {
  const IconComponent = Icons[icon] || Icons.notes;
  return (
    <div className="empty-state">
      <div className="empty-state-icon">
        <IconComponent />
      </div>
      <h3 className="empty-state-title">{title}</h3>
      {description && <p className="empty-state-text">{description}</p>}
      {action && <div className="empty-state-action">{action}</div>}
    </div>
  );
}
