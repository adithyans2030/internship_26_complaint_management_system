import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Bell, Moon, Shield, Mail, Smartphone, Save } from 'lucide-react';

export default function SettingsPage() {
  const { currentUser, showToast } = useApp();
  const [settings, setSettings] = useState({
    emailNotifications: true,
    pushNotifications: true,
    weeklyReport: true,
    criticalAlerts: true,
    maintenanceReminders: true,
    twoFactor: false,
    theme: 'dark',
    language: 'en',
    timezone: 'Asia/Kolkata',
    autoAssign: true,
    aiSuggestions: true,
  });
  const toggle = (k) => setSettings(s => ({ ...s, [k]: !s[k] }));

  const handleSave = () => showToast('Settings saved successfully', 'success');

  const Toggle = ({ value, onChange }) => (
    <div className={`toggle-switch ${value ? 'on' : ''}`} onClick={onChange}>
      <div className="toggle-knob" />
    </div>
  );

  return (
    <div className="animate-fade-up">
      <div className="page-header"><h1>Settings</h1><p>Manage your account and platform preferences</p></div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, maxWidth: 900 }}>
        {/* Profile */}
        <div className="card" style={{ gridColumn: '1 / -1' }}>
          <h3 className="section-title">Profile Information</h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 20 }}>
            <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'var(--gradient-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem', fontWeight: 700, color: 'white' }}>{currentUser?.avatar}</div>
            <div>
              <p style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--text-primary)' }}>{currentUser?.name}</p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>{currentUser?.email}</p>
              <span className={`badge badge-${currentUser?.role === 'admin' ? 'purple' : currentUser?.role === 'staff' ? 'blue' : 'green'}`} style={{ marginTop: 6 }}>{currentUser?.role}</span>
            </div>
          </div>
          <div className="grid-2">
            <div className="form-group"><label className="form-label">Display Name</label><input className="form-control" defaultValue={currentUser?.name} /></div>
            <div className="form-group"><label className="form-label">Email</label><input className="form-control" type="email" defaultValue={currentUser?.email} /></div>
            <div className="form-group"><label className="form-label">Department</label><input className="form-control" defaultValue={currentUser?.dept} /></div>
            <div className="form-group"><label className="form-label">Timezone</label>
              <select className="form-control" value={settings.timezone} onChange={e=>setSettings(s=>({...s,timezone:e.target.value}))}>
                <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
                <option value="UTC">UTC</option>
                <option value="America/New_York">America/New_York</option>
              </select>
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
            <Bell size={18} color="var(--accent-blue)" />
            <h3 className="section-title" style={{ margin: 0 }}>Notifications</h3>
          </div>
          {[
            { key: 'emailNotifications', label: 'Email Notifications', desc: 'Receive complaint updates via email' },
            { key: 'pushNotifications', label: 'Push Notifications', desc: 'Browser push alerts' },
            { key: 'weeklyReport', label: 'Weekly Report', desc: 'Weekly summary digest every Monday' },
            { key: 'criticalAlerts', label: 'Critical Alerts', desc: 'Immediate alerts for critical issues' },
            { key: 'maintenanceReminders', label: 'Maintenance Reminders', desc: 'AI-powered maintenance alerts' },
          ].map(item => (
            <div key={item.key} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid var(--border-color)' }}>
              <div>
                <p style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)' }}>{item.label}</p>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 2 }}>{item.desc}</p>
              </div>
              <Toggle value={settings[item.key]} onChange={() => toggle(item.key)} />
            </div>
          ))}
        </div>

        {/* Security & AI */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
              <Shield size={18} color="#8b5cf6" />
              <h3 className="section-title" style={{ margin: 0 }}>Security</h3>
            </div>
            {[
              { key: 'twoFactor', label: 'Two-Factor Authentication', desc: 'Add an extra layer of security' },
            ].map(item => (
              <div key={item.key} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid var(--border-color)' }}>
                <div>
                  <p style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)' }}>{item.label}</p>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 2 }}>{item.desc}</p>
                </div>
                <Toggle value={settings[item.key]} onChange={() => toggle(item.key)} />
              </div>
            ))}
            <div style={{ marginTop: 14 }}>
              <label className="form-label">Change Password</label>
              <input className="form-control" type="password" placeholder="New password…" style={{ marginBottom: 8 }}/>
              <input className="form-control" type="password" placeholder="Confirm new password…"/>
            </div>
          </div>

          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
              <span style={{ fontSize: '1rem' }}>🤖</span>
              <h3 className="section-title" style={{ margin: 0 }}>AI Preferences</h3>
            </div>
            {[
              { key: 'autoAssign', label: 'Auto-Assign Complaints', desc: 'Let AI automatically assign complaints' },
              { key: 'aiSuggestions', label: 'AI Suggestions', desc: 'Show AI recommendations on all pages' },
            ].map(item => (
              <div key={item.key} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid var(--border-color)' }}>
                <div>
                  <p style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)' }}>{item.label}</p>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 2 }}>{item.desc}</p>
                </div>
                <Toggle value={settings[item.key]} onChange={() => toggle(item.key)} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ marginTop: 24, maxWidth: 900 }}>
        <button className="btn btn-primary btn-lg" onClick={handleSave}><Save size={16}/> Save Settings</button>
      </div>

      <style>{`
        .toggle-switch { width: 42px; height: 24px; border-radius: 12px; background: rgba(255,255,255,0.1); border: 1px solid var(--border-color); cursor: pointer; position: relative; transition: all 0.3s ease; flex-shrink: 0; }
        .toggle-switch.on { background: rgba(59,130,246,0.8); border-color: var(--accent-blue); }
        .toggle-knob { position: absolute; width: 18px; height: 18px; border-radius: 50%; background: white; top: 2px; left: 2px; transition: transform 0.3s ease; box-shadow: 0 2px 4px rgba(0,0,0,0.3); }
        .toggle-switch.on .toggle-knob { transform: translateX(18px); }
      `}</style>
    </div>
  );
}
