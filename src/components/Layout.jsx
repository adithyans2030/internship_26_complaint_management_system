import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import { useApp } from '../context/AppContext';
import './Layout.css';

const PAGE_TITLES = {
  '/dashboard': 'Dashboard',
  '/complaints': 'Complaint Management',
  '/assets': 'Asset Management',
  '/ai-insights': 'AI Insights',
  '/analytics': 'Analytics & Reports',
  '/maintenance': 'Maintenance Schedule',
  '/users': 'User Management',
  '/settings': 'Settings',
};

export default function Layout() {
  const { sidebarOpen } = useApp();
  const { pathname } = useLocation();

  return (
    <div className="layout">
      {/* Decorative glow blobs */}
      <div className="glow-blob" style={{ width: 500, height: 500, background: '#3b82f6', top: -100, left: -100 }} />
      <div className="glow-blob" style={{ width: 400, height: 400, background: '#8b5cf6', bottom: 0, right: 100 }} />

      <Sidebar />
      <div className={`main-area ${sidebarOpen ? '' : 'sidebar-collapsed'}`}>
        <Header title={PAGE_TITLES[pathname] || 'CampusIQ'} />
        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
