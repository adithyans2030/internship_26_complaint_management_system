import React, { useState } from 'react';
import { Bell, Search, Menu } from 'lucide-react';
import { useApp } from '../context/AppContext';
import './Header.css';

const NOTIFS = [
  { id: 1, text: 'CMP-002 marked Critical – Water leakage in Library', time: '5m ago', read: false },
  { id: 2, text: 'AST-002 health score dropped to 28', time: '1h ago', read: false },
  { id: 3, text: 'CMP-001 status updated to In Progress', time: '2h ago', read: true },
  { id: 4, text: 'Maintenance scheduled for Block A projector', time: '3h ago', read: true },
];

export default function Header({ title }) {
  const { currentUser, setSidebarOpen } = useApp();
  const [showNotifs, setShowNotifs] = useState(false);
  const unread = NOTIFS.filter(n => !n.read).length;

  return (
    <header className="app-header">
      <div className="header-left">
        <button className="mobile-menu-btn" onClick={() => setSidebarOpen(p => !p)}>
          <Menu size={20} />
        </button>
        <div className="header-title">{title}</div>
      </div>

      <div className="header-right">
        {/* Notification Bell */}
        <div className="notif-wrap">
          <button className="icon-btn" onClick={() => setShowNotifs(p => !p)} id="notif-btn">
            <Bell size={18} />
            {unread > 0 && <span className="notif-dot">{unread}</span>}
          </button>

          {showNotifs && (
            <div className="notif-dropdown" onClick={e => e.stopPropagation()}>
              <div className="notif-header">
                <span>Notifications</span>
                <span className="badge badge-blue">{unread} new</span>
              </div>
              {NOTIFS.map(n => (
                <div key={n.id} className={`notif-item ${!n.read ? 'unread' : ''}`}>
                  <div className="notif-dot-small" />
                  <div>
                    <p className="notif-text">{n.text}</p>
                    <p className="notif-time">{n.time}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* User chip */}
        <div className="header-user">
          <div className="user-avatar" style={{ width: 34, height: 34, fontSize: '0.75rem' }}>
            {currentUser?.avatar}
          </div>
          <div className="header-user-info">
            <span className="header-user-name">{currentUser?.name}</span>
            <span className="header-user-role">{currentUser?.dept}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
