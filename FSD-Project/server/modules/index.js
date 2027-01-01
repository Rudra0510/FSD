const authRoutes = require('./auth/auth.routes');
const dashboardRoutes = require('./dashboard/dashboard.routes');
const complaintRoutes = require('./complaints/complaint.routes');
const communityRoutes = require('./community/post.routes');
const noteRoutes = require('./notes/note.routes');
const lostFoundRoutes = require('./lostFound/item.routes');
const usersRoutes = require('./users/users.routes');

/**
 * Central module registry.
 * To add a future module (e.g. announcements, events, mentorship, placements, messaging),
 * create a folder under server/modules/<name> and register its route entry below.
 */
const moduleRoutes = [
  { path: '/api/auth', router: authRoutes },
  { path: '/api/dashboard', router: dashboardRoutes },
  { path: '/api/complaints', router: complaintRoutes },
  { path: '/api/community', router: communityRoutes },
  { path: '/api/notes', router: noteRoutes },
  { path: '/api/lost-found', router: lostFoundRoutes },
  { path: '/api/users', router: usersRoutes },
];

function registerModules(app) {
  for (const { path, router } of moduleRoutes) {
    app.use(path, router);
  }
}

module.exports = { registerModules, moduleRoutes };
