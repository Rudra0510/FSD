import { Icons } from './Icons';

export function Alert({ variant = 'info', message, onClose }) {
  if (!message) return null;
  const Icon = variant === 'success' ? Icons.checkCircle : Icons.alertCircle;
  return (
    <div className={`alert alert-${variant}`} role="alert">
      <div className="alert-content">
        <Icon />
        <span>{message}</span>
      </div>
      {onClose && (
        <button type="button" className="modal-close" onClick={onClose} aria-label="Dismiss">
          <Icons.close size={16} />
        </button>
      )}
    </div>
  );
}
