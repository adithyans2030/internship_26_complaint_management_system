import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, MessageSquareWarning, Package, Brain,
  BarChart3, Settings, LogOut, ChevronLeft, ChevronRight,
  Bell, Shield, Wrench, Users
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import './Sidebar.css';

const navItems = [
  { to: '/dashboard',   icon: LayoutDashboard,       label: 'Dashboard',       roles: ['admin','staff','student'] },
  { to: '/complaints',  icon: MessageSquareWarning,   label: 'Complaints',      roles: ['admin','staff','student'] },
  { to: '/assets',      icon: Package,               label: 'Assets',          roles: ['admin','staff'] },
  { to: '/ai-insights', icon: Brain,                  label: 'AI Insights',     roles: ['admin'] },
  { to: '/analytics',   icon: BarChart3,             label: 'Analytics',       roles: ['admin','staff'] },
  { to: '/maintenance', icon: Wrench,                 label: 'Maintenance',     roles: ['admin','staff'] },
  { to: '/users',       icon: Users,                 label: 'Users',           roles: ['admin'] },
  { to: '/settings',    icon: Settings,              label: 'Settings',        roles: ['admin','staff','student'] },
];

export default function Sidebar() {
  const { currentUser, logout, sidebarOpen, setSidebarOpen } = useApp();
  const navigate = useNavigate();

  const visible = navItems.filter(n => n.roles.includes(currentUser?.role));

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <aside className={`sidebar ${sidebarOpen ? 'open' : 'collapsed'}`}>
      {/* Logo */}
      <div className="sidebar-logo">
        <div className="logo-icon">
          <Shield size={20} color="white" />
        </div>
        {sidebarOpen && (
          <span className="logo-text">Campus<span>IQ</span></span>
        )}
        <button className="sidebar-toggle" onClick={() => setSidebarOpen(p => !p)}>
          {sidebarOpen ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
        </button>
      </div>

      {/* Nav */}
      <nav className="sidebar-nav">
        {visible.map(({ to, icon: Icon, label }) => (
          <NavLink key={to} to={to} className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <Icon size={18} />
            {sidebarOpen && <span>{label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* User Footer */}
      <div className="sidebar-footer">
        <div className="sidebar-user">
          <div className="user-avatar">{currentUser?.avatar}</div>
          {sidebarOpen && (
            <div className="user-info">
              <p className="user-name">{currentUser?.name}</p>
              <p className="user-role">{currentUser?.role}</p>
            </div>
          )}
        </div>
        <button className="logout-btn" onClick={handleLogout} title="Logout">
          <LogOut size={16} />
          {sidebarOpen && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
}
