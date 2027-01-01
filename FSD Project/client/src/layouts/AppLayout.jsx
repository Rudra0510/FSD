import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';

export function AppLayout() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div className="app-shell">
      <div className="bg-decor" aria-hidden="true">
        <span className="bg-blob bg-blob-1" />
        <span className="bg-blob bg-blob-2" />
        <span className="bg-blob bg-blob-3" />
      </div>

      <Topbar onOpenDrawer={() => setDrawerOpen(true)} />
      <Sidebar isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} />

      <main className="app-content">
        <Outlet />
      </main>

      <footer className="app-footer">
        CampusConnect • Built for students &amp; campus teams to solve problems together
      </footer>
    </div>
  );
}
