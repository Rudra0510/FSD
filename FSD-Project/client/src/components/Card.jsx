export function Card({ children, hover = false, className = '' }) {
  return (
    <div className={`card ${hover ? 'card-hover' : ''} ${className}`.trim()}>
      {children}
    </div>
  );
}
