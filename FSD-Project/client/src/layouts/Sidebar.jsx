import { useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Icons } from '../components/Icons';
import { useAuth } from '../hooks/useAuth';
import { APP_MODULES } from '../modules/registry';

export function Sidebar({ isOpen, onClose }) {
  const { logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const handleLogout = () => {
    onClose();
    logout();
    navigate('/login');
  };

  return (
    <>
      <div
        className={`drawer-backdrop ${isOpen ? 'open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className={`mobile-drawer ${isOpen ? 'open' : ''}`} aria-label="Mobile navigation">
        <div className="drawer-header">
          <NavLink to="/dashboard" className="brand-link" onClick={onClose}>
            <span className="brand-mark">CC</span>
            <span>
              <span className="brand-title">CampusConnect</span>
              <span className="brand-tag">{isAdmin ? 'Admin Portal' : 'Student Portal'}</span>
            </span>
          </NavLink>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            <Icons.close size={20} />
          </button>
        </div>

        <nav className="drawer-nav">
          <div className="drawer-label">Menu</div>
          {APP_MODULES.filter((mod) => !mod.adminOnly || isAdmin).map((mod) => {
            const Icon = Icons[mod.icon];
            return (
              <NavLink
                key={mod.path}
                to={mod.path}
                onClick={onClose}
                className={({ isActive }) => `drawer-item ${isActive ? 'active' : ''}`}
              >
                <Icon size={18} />
                <span>{mod.label}</span>
              </NavLink>
            );
          })}

          <div className="mt-4">
            <Link
              to="/complaints?new=1"
              onClick={onClose}
              className="btn btn-primary btn-full"
            >
              <Icons.plus size={16} /> Report Issue
            </Link>
          </div>
        </nav>

        <div className="drawer-footer">
          <NavLink
            to="/profile"
            onClick={onClose}
            className={({ isActive }) => `drawer-item ${isActive ? 'active' : ''}`}
          >
            <Icons.profile size={18} />
            <span>Profile</span>
          </NavLink>
          <button type="button" className="drawer-item drawer-item-logout" onClick={handleLogout}>
            <Icons.logout size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}
