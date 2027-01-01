import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Card } from '../../../components/Card';
import { Badge } from '../../../components/Badge';
import { StatCard } from '../../../components/StatCard';
import { DashboardSkeleton } from '../../../components/Skeleton';
import { Alert } from '../../../components/Alert';
import { Icons } from '../../../components/Icons';
import { useAuth } from '../../../hooks/useAuth';
import { dashboardService } from '../services/dashboardService';
import { formatRelativeTime, getComplaintStatusVariant } from '../../../utils/formatters';

export function DashboardPage() {
  const { user, isAdmin } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    dashboardService
      .getSummary()
      .then((res) => {
        if (active) setData(res);
      })
      .catch((err) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  if (loading) return <DashboardSkeleton />;
  if (error) return <Alert variant="error" message={error} />;

  const { stats, recent } = data;

  return (
    <div>
      <section className="dashboard-hero animate-fade-up">
        <div className="dashboard-hero-content">
          <div className="dashboard-hero-eyebrow">
            <Icons.sparkles size={13} />
            {isAdmin ? 'Administrator Overview' : 'Campus Overview'}
          </div>
          <h1>
            {isAdmin
              ? 'Campus Control Center'
              : `Welcome back, ${user?.name?.split(' ')[0] || 'Student'}`}
          </h1>
          <p>
            {isAdmin
              ? 'Monitor campus complaints, moderate community discussions, and oversee shared study resources.'
              : 'Track your complaints, connect with classmates, share study notes, and recover lost items.'}
          </p>
        </div>

        <div className="dashboard-hero-actions">
          <Link to="/complaints?new=1" className="btn btn-white">
            <Icons.plus size={16} />
            {isAdmin ? 'Manage Complaints' : 'Submit Complaint'}
          </Link>
        </div>
      </section>

      <div className="stats-grid">
        <StatCard
          label={isAdmin ? 'Total Complaints' : 'My Complaints'}
          value={stats.complaints.total}
          meta={`${stats.complaints.pending} pending • ${stats.complaints.resolved} resolved`}
          icon="complaint"
          tone={stats.complaints.pending > 0 ? 'warning' : 'success'}
          className="animate-fade-up stagger-1"
        />
        <StatCard
          label="Community Posts"
          value={stats.community.totalPosts}
          meta={
            isAdmin
              ? `${stats.totalStudents} registered students`
              : `${stats.community.myPosts} posted by you`
          }
          icon="community"
          tone="rose"
          className="animate-fade-up stagger-2"
        />
        <StatCard
          label="Shared Notes"
          value={stats.notes.totalNotes}
          meta={`${stats.notes.myNotes} uploaded by you`}
          icon="notes"
          tone="sunset"
          className="animate-fade-up stagger-3"
        />
        <StatCard
          label="Open Lost & Found"
          value={stats.lostFound.openItems}
          meta={`${stats.lostFound.recoveredItems} items recovered`}
          icon="lostFound"
          tone="success"
          className="animate-fade-up stagger-4"
        />
      </div>

      <div className="quick-grid animate-fade-up stagger-2">
        <Link to="/complaints" className="quick-card">
          <span className="quick-card-icon">
            <Icons.complaint size={18} />
          </span>
          <span>
            <span className="quick-card-title">Complaints</span>
            <span className="quick-card-desc">
              {isAdmin ? 'Review & update statuses' : 'Report Wi-Fi & facility issues'}
            </span>
          </span>
        </Link>
        <Link to="/community" className="quick-card">
          <span className="quick-card-icon">
            <Icons.community size={18} />
          </span>
          <span>
            <span className="quick-card-title">Community</span>
            <span className="quick-card-desc">Ask questions &amp; discuss with peers</span>
          </span>
        </Link>
        <Link to="/notes" className="quick-card">
          <span className="quick-card-icon">
            <Icons.notes size={18} />
          </span>
          <span>
            <span className="quick-card-title">Notes Sharing</span>
            <span className="quick-card-desc">Upload &amp; download study PDFs</span>
          </span>
        </Link>
        <Link to="/lost-found" className="quick-card">
          <span className="quick-card-icon">
            <Icons.lostFound size={18} />
          </span>
          <span>
            <span className="quick-card-title">Lost &amp; Found</span>
            <span className="quick-card-desc">Post lost or found belongings</span>
          </span>
        </Link>
      </div>

      <div className="dashboard-grid animate-fade-up stagger-3">
        <Card>
          <div className="section-header">
            <h2 className="section-title">
              {isAdmin ? 'Recent Campus Complaints' : 'Your Recent Complaints'}
            </h2>
            <Link to="/complaints" className="section-link">
              View all <Icons.arrowRight size={14} />
            </Link>
          </div>
          {recent.complaints.length === 0 ? (
            <p className="text-muted text-small">No complaints submitted yet.</p>
          ) : (
            <div className="mini-list">
              {recent.complaints.map((c) => (
                <div key={c._id} className="mini-item">
                  <div className="mini-item-main">
                    <div className="mini-item-title">{c.title}</div>
                    <div className="mini-item-meta">
                      {c.category}
                      {isAdmin && c.submittedBy?.name ? ` • ${c.submittedBy.name}` : ''} •{' '}
                      {formatRelativeTime(c.createdAt)}
                    </div>
                  </div>
                  <Badge variant={getComplaintStatusVariant(c.status)} dot>
                    {c.status}
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card>
          <div className="section-header">
            <h2 className="section-title">Latest Community Posts</h2>
            <Link to="/community" className="section-link">
              Open feed <Icons.arrowRight size={14} />
            </Link>
          </div>
          {recent.posts.length === 0 ? (
            <p className="text-muted text-small">No community posts yet.</p>
          ) : (
            <div className="mini-list">
              {recent.posts.map((p) => (
                <div key={p._id} className="mini-item">
                  <div className="mini-item-main">
                    <div className="mini-item-title">{p.title}</div>
                    <div className="mini-item-meta">
                      {p.author?.name || 'Student'} • {p.likes.length} likes •{' '}
                      {p.comments.length} comments
                    </div>
                  </div>
                  <Badge variant="sunset">{p.category}</Badge>
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card>
          <div className="section-header">
            <h2 className="section-title">Recently Shared Notes</h2>
            <Link to="/notes" className="section-link">
              Browse notes <Icons.arrowRight size={14} />
            </Link>
          </div>
          {recent.notes.length === 0 ? (
            <p className="text-muted text-small">No study notes uploaded yet.</p>
          ) : (
            <div className="mini-list">
              {recent.notes.map((n) => (
                <div key={n._id} className="mini-item">
                  <div className="mini-item-main">
                    <div className="mini-item-title">{n.title}</div>
                    <div className="mini-item-meta">
                      {n.subject} • by {n.uploadedBy?.name || 'Student'}
                    </div>
                  </div>
                  <Badge variant="neutral">{n.downloads} dl</Badge>
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card>
          <div className="section-header">
            <h2 className="section-title">Recent Lost &amp; Found</h2>
            <Link to="/lost-found" className="section-link">
              View items <Icons.arrowRight size={14} />
            </Link>
          </div>
          {recent.items.length === 0 ? (
            <p className="text-muted text-small">No lost or found reports yet.</p>
          ) : (
            <div className="mini-list">
              {recent.items.map((item) => (
                <div key={item._id} className="mini-item">
                  <div className="mini-item-main">
                    <div className="mini-item-title">{item.itemName}</div>
                    <div className="mini-item-meta">
                      {item.location} • {formatRelativeTime(item.createdAt)}
                    </div>
                  </div>
                  <Badge
                    variant={
                      item.status === 'recovered'
                        ? 'success'
                        : item.type === 'lost'
                          ? 'progress'
                          : 'sunset'
                    }
                    dot
                  >
                    {item.status === 'recovered'
                      ? 'Recovered'
                      : item.type === 'lost'
                        ? 'Lost'
                        : 'Found'}
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
