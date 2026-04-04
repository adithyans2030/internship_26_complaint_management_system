import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Eye, EyeOff, Zap, AlertTriangle, Package, Brain } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { USERS } from '../data/store';
import './LoginPage.css';

const DEMO_ACCOUNTS = [
  { label: 'Admin',   email: 'admin@campus.edu',   role: 'Full access • All modules',   color: '#8b5cf6' },
  { label: 'Staff',   email: 'staff@campus.edu',   role: 'IT staff • Complaints + Assets', color: '#3b82f6' },
  { label: 'Student', email: 'student@campus.edu', role: 'View & raise complaints',     color: '#10b981' },
];

export default function LoginPage() {
  const { login, showToast } = useApp();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    await new Promise(r => setTimeout(r, 700));
    const result = login(email, password);
    setLoading(false);
    if (result.ok) {
      showToast(`Welcome back, ${result.user.name}!`, 'success');
      navigate('/dashboard');
    } else {
      setError('Invalid credentials. Use password: campus123');
    }
  };

  const fillDemo = (acc) => {
    setEmail(acc.email);
    setPassword('campus123');
    setError('');
  };

  return (
    <div className="login-page">
      {/* Animated background */}
      <div className="login-bg">
        <div className="login-blob blob-1" />
        <div className="login-blob blob-2" />
        <div className="login-blob blob-3" />
        <div className="login-grid" />
      </div>

      <div className="login-container">
        {/* Left Panel */}
        <div className="login-left">
          <div className="login-brand">
            <div className="login-logo">
              <Shield size={28} color="white" />
            </div>
            <span className="login-brand-name">Campus<span>IQ</span></span>
          </div>

          <div className="login-hero-text">
            <h1>Intelligent Campus<br />Management Platform</h1>
            <p>AI-powered complaint management and asset monitoring for modern universities.</p>
          </div>

          <div className="login-features">
            {[
              { icon: <AlertTriangle size={18} />, label: 'Smart Complaint Routing', desc: 'AI auto-assigns complaints by priority & category' },
              { icon: <Package size={18} />, label: 'Asset Health Monitoring', desc: 'Real-time tracking with predictive failure alerts' },
              { icon: <Brain size={18} />, label: 'AI-Driven Insights', desc: 'Predict trends and prevent issues proactively' },
              { icon: <Zap size={18} />, label: 'Instant Notifications', desc: 'Role-based alerts keep everyone in the loop' },
            ].map((f, i) => (
              <div key={i} className="login-feature-item">
                <div className="feature-icon">{f.icon}</div>
                <div>
                  <p className="feature-label">{f.label}</p>
                  <p className="feature-desc">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Panel – Form */}
        <div className="login-right">
          <div className="login-card">
            <div className="login-card-header">
              <h2>Sign In</h2>
              <p>Access your campus management portal</p>
            </div>

            {/* Demo accounts */}
            <div className="demo-accounts">
              <p className="demo-label">Quick login (demo accounts)</p>
              <div className="demo-btns">
                {DEMO_ACCOUNTS.map(acc => (
                  <button key={acc.email} className="demo-btn" onClick={() => fillDemo(acc)}
                    style={{ borderColor: `${acc.color}44` }}>
                    <span className="demo-role" style={{ color: acc.color }}>{acc.label}</span>
                    <span className="demo-email">{acc.email}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="login-divider"><span>or enter manually</span></div>

            <form onSubmit={handleSubmit} className="login-form">
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input
                  id="login-email"
                  type="email"
                  className="form-control"
                  placeholder="you@campus.edu"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Password</label>
                <div style={{ position: 'relative' }}>
                  <input
                    id="login-password"
                    type={showPwd ? 'text' : 'password'}
                    className="form-control"
                    placeholder="campus123"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                    style={{ paddingRight: 44 }}
                  />
                  <button type="button" onClick={() => setShowPwd(p => !p)}
                    style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', display: 'flex' }}>
                    {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="login-error">
                  <AlertTriangle size={14} /> {error}
                </div>
              )}

              <button id="login-submit" type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center', marginTop: 8 }} disabled={loading}>
                {loading ? <span className="login-spinner" /> : null}
                {loading ? 'Signing in…' : 'Sign In'}
              </button>
            </form>

            <p className="login-hint">Default password for all demo accounts: <strong>campus123</strong></p>
          </div>
        </div>
      </div>
    </div>
  );
}
