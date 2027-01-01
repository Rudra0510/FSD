import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Icons } from '../components/Icons';
import { useAuth } from '../hooks/useAuth';
import { getInitials } from '../utils/formatters';
import { APP_MODULES } from '../modules/registry';

export function Topbar({ onOpenDrawer }) {
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="navbar-left">
          <button
            type="button"
            className="menu-toggle"
            onClick={onOpenDrawer}
            aria-label="Open navigation menu"
          >
            <Icons.menu size={20} />
          </button>

          <NavLink to="/dashboard" className="brand-link">
            <span className="brand-mark">CC</span>
            <span>
              <span className="brand-title">CampusConnect</span>
              <span className="brand-tag">{isAdmin ? 'Admin Portal' : 'Student Portal'}</span>
            </span>
          </NavLink>
        </div>

        <nav className="navbar-links" aria-label="Main navigation">
          {APP_MODULES.filter((mod) => !mod.adminOnly || isAdmin).map((mod) => (
            <NavLink
              key={mod.path}
              to={mod.path}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              <span>{mod.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="navbar-right">
          <Link
            to="/complaints?new=1"
            className="btn btn-primary btn-sm navbar-cta-desktop"
          >
            <Icons.plus size={15} /> Report Issue
          </Link>

          <NavLink
            to="/profile"
            className={({ isActive }) => `profile-pill ${isActive ? 'active' : ''}`}
            title="Profile & Settings"
          >
            <span className="avatar">{getInitials(user?.name)}</span>
            <span className="profile-pill-name">{user?.name?.split(' ')[0] || 'Profile'}</span>
          </NavLink>

          <button
            type="button"
            className="icon-btn navbar-logout-btn"
            onClick={handleLogout}
            title="Logout"
            aria-label="Logout"
          >
            <Icons.logout size={18} />
          </button>
        </div>
      </div>
    </header>
  );
}
