export function CardSkeleton({ count = 3, layout = 'list' }) {
  const gridClass =
    layout === 'grid-3'
      ? 'skeleton-grid-3'
      : layout === 'grid-2'
        ? 'skeleton-grid-2'
        : 'skeleton-list';

  return (
    <div className={gridClass} aria-busy="true" aria-label="Loading content">
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className="skeleton-card">
          <div className="skeleton skeleton-title" />
          <div className="skeleton skeleton-line" />
          <div className="skeleton skeleton-line skeleton-short" />
        </div>
      ))}
    </div>
  );
}

export function DashboardSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading dashboard">
      <div className="skeleton mb-6" style={{ height: '148px', borderRadius: '20px' }} />
      <div className="stats-grid">
        {Array.from({ length: 4 }).map((_, idx) => (
          <div key={idx} className="skeleton-card">
            <div className="skeleton skeleton-short" style={{ height: '12px' }} />
            <div className="skeleton" style={{ height: '32px', width: '48%' }} />
            <div className="skeleton skeleton-line" style={{ height: '12px' }} />
          </div>
        ))}
      </div>
      <CardSkeleton count={4} layout="grid-2" />
    </div>
  );
}
