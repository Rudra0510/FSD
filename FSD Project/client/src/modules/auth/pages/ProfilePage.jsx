import { useState } from 'react';
import { PageHeader } from '../../../components/PageHeader';
import { Card } from '../../../components/Card';
import { Badge } from '../../../components/Badge';
import { Button } from '../../../components/Button';
import { Alert } from '../../../components/Alert';
import { useAuth } from '../../../hooks/useAuth';
import { useToast } from '../../../hooks/useToast';
import { authService } from '../services/authService';
import { YEAR_OPTIONS } from '../../../utils/constants';
import { formatDate, getInitials } from '../../../utils/formatters';

export function ProfilePage() {
  const { user, refreshUser } = useAuth();
  const { showToast } = useToast();

  const [profile, setProfile] = useState({
    name: user?.name || '',
    department: user?.department || '',
    year: user?.year || '',
    studentId: user?.studentId || '',
    phone: user?.phone || '',
  });
  const [profileError, setProfileError] = useState('');
  const [savingProfile, setSavingProfile] = useState(false);

  const [passwords, setPasswords] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [pwdError, setPwdError] = useState('');
  const [savingPwd, setSavingPwd] = useState(false);

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    if (profile.name.trim().length < 2) {
      setProfileError('Name must be at least 2 characters.');
      return;
    }

    setSavingProfile(true);
    setProfileError('');
    try {
      const data = await authService.updateProfile(profile);
      refreshUser(data.user);
      showToast('Profile updated successfully.', 'success');
    } catch (err) {
      setProfileError(err.message);
    } finally {
      setSavingProfile(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (passwords.newPassword.length < 6) {
      setPwdError('New password must be at least 6 characters long.');
      return;
    }
    if (passwords.newPassword !== passwords.confirmPassword) {
      setPwdError('New passwords do not match.');
      return;
    }

    setSavingPwd(true);
    setPwdError('');
    try {
      await authService.changePassword({
        currentPassword: passwords.currentPassword,
        newPassword: passwords.newPassword,
      });
      setPasswords({ currentPassword: '', newPassword: '', confirmPassword: '' });
      showToast('Password changed successfully.', 'success');
    } catch (err) {
      setPwdError(err.message);
    } finally {
      setSavingPwd(false);
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Account"
        title={
          <>
            Profile &amp; <span className="text-gradient">Settings</span>
          </>
        }
        subtitle="Manage your personal information and account security."
      />

      <div className="profile-grid animate-fade-up stagger-1">
        <Card>
          <div className="profile-hero">
            <div className="avatar avatar-lg">{getInitials(user?.name)}</div>
            <div>
              <h2 className="section-title">{user?.name}</h2>
              <p className="text-muted text-small">{user?.email}</p>
              <div className="mt-2" style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <Badge variant={user?.role === 'admin' ? 'sunset' : 'neutral'} dot>
                  {user?.role === 'admin' ? 'Administrator' : 'Student'}
                </Badge>
                <span className="text-muted text-small">Joined {formatDate(user?.createdAt)}</span>
              </div>
            </div>
          </div>

          {profileError && (
            <div className="mb-3">
              <Alert variant="error" message={profileError} onClose={() => setProfileError('')} />
            </div>
          )}

          <form className="form-stack" onSubmit={handleProfileSubmit}>
            <div className="form-group">
              <label className="form-label" htmlFor="prof-name">
                Full Name <span className="required">*</span>
              </label>
              <input
                id="prof-name"
                className="form-input"
                value={profile.name}
                onChange={(e) => setProfile((p) => ({ ...p, name: e.target.value }))}
                required
              />
            </div>

            <div className="form-grid-2">
              <div className="form-group">
                <label className="form-label" htmlFor="prof-dept">
                  Department
                </label>
                <input
                  id="prof-dept"
                  className="form-input"
                  value={profile.department}
                  onChange={(e) => setProfile((p) => ({ ...p, department: e.target.value }))}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="prof-year">
                  Year
                </label>
                <select
                  id="prof-year"
                  className="form-select"
                  value={profile.year}
                  onChange={(e) => setProfile((p) => ({ ...p, year: e.target.value }))}
                >
                  <option value="">Select year</option>
                  {YEAR_OPTIONS.map((y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-grid-2">
              <div className="form-group">
                <label className="form-label" htmlFor="prof-sid">
                  Student ID
                </label>
                <input
                  id="prof-sid"
                  className="form-input"
                  value={profile.studentId}
                  onChange={(e) => setProfile((p) => ({ ...p, studentId: e.target.value }))}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="prof-phone">
                  Phone Number
                </label>
                <input
                  id="prof-phone"
                  className="form-input"
                  value={profile.phone}
                  onChange={(e) => setProfile((p) => ({ ...p, phone: e.target.value }))}
                />
              </div>
            </div>

            <div className="form-actions">
              <Button type="submit" disabled={savingProfile}>
                {savingProfile ? 'Saving...' : 'Save Changes'}
              </Button>
            </div>
          </form>
        </Card>

        <Card>
          <h2 className="section-title mb-2">Change Password</h2>
          <p className="text-muted text-small mb-4">
            Choose a strong password with at least 6 characters.
          </p>

          {pwdError && (
            <div className="mb-3">
              <Alert variant="error" message={pwdError} onClose={() => setPwdError('')} />
            </div>
          )}

          <form className="form-stack" onSubmit={handlePasswordSubmit}>
            <div className="form-group">
              <label className="form-label" htmlFor="pwd-current">
                Current Password
              </label>
              <input
                id="pwd-current"
                type="password"
                className="form-input"
                value={passwords.currentPassword}
                onChange={(e) =>
                  setPasswords((p) => ({ ...p, currentPassword: e.target.value }))
                }
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="pwd-new">
                New Password
              </label>
              <input
                id="pwd-new"
                type="password"
                className="form-input"
                value={passwords.newPassword}
                onChange={(e) => setPasswords((p) => ({ ...p, newPassword: e.target.value }))}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="pwd-confirm">
                Confirm New Password
              </label>
              <input
                id="pwd-confirm"
                type="password"
                className="form-input"
                value={passwords.confirmPassword}
                onChange={(e) =>
                  setPasswords((p) => ({ ...p, confirmPassword: e.target.value }))
                }
                required
              />
            </div>

            <div className="form-actions">
              <Button type="submit" disabled={savingPwd}>
                {savingPwd ? 'Updating...' : 'Update Password'}
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}
