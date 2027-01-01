import { useCallback, useEffect, useState } from 'react';
import { PageHeader } from '../../../components/PageHeader';
import { StatCard } from '../../../components/StatCard';
import { SearchBar } from '../../../components/SearchBar';
import { Badge } from '../../../components/Badge';
import { Button } from '../../../components/Button';
import { Card } from '../../../components/Card';
import { Alert } from '../../../components/Alert';
import { EmptyState } from '../../../components/EmptyState';
import { CardSkeleton } from '../../../components/Skeleton';
import { ConfirmModal } from '../../../components/ConfirmModal';
import { useAuth } from '../../../hooks/useAuth';
import { useToast } from '../../../hooks/useToast';
import { useDebounce } from '../../../hooks/useDebounce';
import { formatDate, getInitials } from '../../../utils/formatters';
import { userService } from '../services/userService';

export function UsersPage() {
  const { user: currentUser } = useAuth();
  const { showToast } = useToast();

  const [users, setUsers] = useState([]);
  const [counts, setCounts] = useState({ total: 0, students: 0, admins: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const debouncedSearch = useDebounce(search, 300);

  const [roleTarget, setRoleTarget] = useState(null);
  const [updating, setUpdating] = useState(false);

  const loadUsers = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await userService.list({
        search: debouncedSearch,
        role: roleFilter,
      });
      setUsers(data.users || []);
      if (data.counts) {
        setCounts(data.counts);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, roleFilter]);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const handleConfirmRoleChange = async () => {
    if (!roleTarget) return;
    const nextRole = roleTarget.role === 'admin' ? 'student' : 'admin';
    setUpdating(true);
    try {
      await userService.updateRole(roleTarget.id, nextRole);
      showToast(`${roleTarget.name} is now ${nextRole}.`, 'success');
      setRoleTarget(null);
      loadUsers();
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setUpdating(false);
    }
  };

  const nextRoleLabel = roleTarget?.role === 'admin' ? 'student' : 'admin';

  return (
    <div>
      <PageHeader
        eyebrow="Administration"
        title={
          <>
            Registered <span className="text-gradient">Users</span>
          </>
        }
        subtitle="View all student and admin accounts registered on CampusConnect."
      />

      <div className="stats-grid mb-4">
        <StatCard label="Total Users" value={counts.total} icon="users" tone="sunset" />
        <StatCard label="Students" value={counts.students} icon="profile" tone="success" />
        <StatCard label="Admins" value={counts.admins} icon="sparkles" tone="warning" />
      </div>

      <div className="toolbar mb-4">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search by name, email, department, or student ID..."
        />
        <select
          className="form-select filter-select"
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          aria-label="Filter by role"
        >
          <option value="">All Roles</option>
          <option value="student">Students</option>
          <option value="admin">Admins</option>
        </select>
      </div>

      {error && (
        <div className="mb-4">
          <Alert variant="error" message={error} />
        </div>
      )}

      {loading ? (
        <CardSkeleton count={3} layout="list" />
      ) : users.length === 0 ? (
        <EmptyState
          icon="users"
          title="No users found"
          description={
            search || roleFilter
              ? 'Try adjusting your search or role filter.'
              : 'Registered users will appear here once people sign up.'
          }
        />
      ) : (
        <Card className="users-table-card">
          <div className="table-wrap">
            <table className="users-table">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Department</th>
                  <th>Year / ID</th>
                  <th>Phone</th>
                  <th>Role</th>
                  <th>Joined</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => {
                  const isSelf = String(u.id) === String(currentUser?.id);
                  return (
                    <tr key={u.id}>
                      <td>
                        <div className="users-identity">
                          <span className="avatar">{getInitials(u.name)}</span>
                          <div>
                            <div className="users-name">
                              {u.name} {isSelf && <span className="text-muted text-small">(You)</span>}
                            </div>
                            <div className="text-small text-muted">{u.email}</div>
                          </div>
                        </div>
                      </td>
                      <td>{u.department || '—'}</td>
                      <td>
                        <div>{u.year || '—'}</div>
                        {u.studentId && <div className="text-small text-muted">{u.studentId}</div>}
                      </td>
                      <td>{u.phone || '—'}</td>
                      <td>
                        <Badge variant={u.role === 'admin' ? 'sunset' : 'progress'} dot>
                          {u.role === 'admin' ? 'Admin' : 'Student'}
                        </Badge>
                      </td>
                      <td className="text-small text-muted">{formatDate(u.createdAt)}</td>
                      <td style={{ textAlign: 'right' }}>
                        {isSelf ? (
                          <span className="text-small text-muted">Current admin</span>
                        ) : (
                          <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => setRoleTarget(u)}
                          >
                            {u.role === 'admin' ? 'Make Student' : 'Make Admin'}
                          </Button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      <ConfirmModal
        isOpen={Boolean(roleTarget)}
        title="Change User Role"
        message={`Change ${roleTarget?.name || ''}'s role to ${nextRoleLabel}?`}
        confirmLabel={`Make ${nextRoleLabel === 'admin' ? 'Admin' : 'Student'}`}
        confirmVariant={nextRoleLabel === 'admin' ? 'primary' : 'danger'}
        loading={updating}
        onConfirm={handleConfirmRoleChange}
        onCancel={() => setRoleTarget(null)}
      />
    </div>
  );
}
