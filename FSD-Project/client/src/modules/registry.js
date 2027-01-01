import { DashboardPage } from './dashboard/pages/DashboardPage';
import { ComplaintsPage } from './complaints/pages/ComplaintsPage';
import { CommunityPage } from './community/pages/CommunityPage';
import { NotesPage } from './notes/pages/NotesPage';
import { LostFoundPage } from './lostFound/pages/LostFoundPage';
import { UsersPage } from './users/pages/UsersPage';

/**
 * Central frontend module registry.
 * Adding a future module (e.g. announcements, events, mentorship, placements, messaging)
 * only requires adding a new folder under src/modules/ and registering it here.
 */
export const APP_MODULES = [
  {
    key: 'dashboard',
    label: 'Dashboard',
    path: '/dashboard',
    icon: 'dashboard',
    element: DashboardPage,
  },
  {
    key: 'complaints',
    label: 'Complaints',
    path: '/complaints',
    icon: 'complaint',
    element: ComplaintsPage,
  },
  {
    key: 'community',
    label: 'Community',
    path: '/community',
    icon: 'community',
    element: CommunityPage,
  },
  {
    key: 'notes',
    label: 'Notes Sharing',
    path: '/notes',
    icon: 'notes',
    element: NotesPage,
  },
  {
    key: 'lostFound',
    label: 'Lost & Found',
    path: '/lost-found',
    icon: 'lostFound',
    element: LostFoundPage,
  },
  {
    key: 'users',
    label: 'Users',
    path: '/users',
    icon: 'users',
    element: UsersPage,
    adminOnly: true,
  },
];
