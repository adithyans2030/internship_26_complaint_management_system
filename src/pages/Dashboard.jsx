import React, { useState, useEffect } from 'react';
import {
  getDashboardStats, getComplaintTrend, getCategoryBreakdown,
  getComplaints, getAssets, getAIInsights
} from '../data/store';
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import {
  AlertTriangle, CheckCircle, Clock, Package,
  TrendingUp, Brain, Zap, Activity, ArrowUpRight, ArrowDownRight
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import './Dashboard.css';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) return (
    <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 10, padding: '10px 14px', fontSize: '0.82rem' }}>
      <p style={{ color: 'var(--text-muted)', marginBottom: 4 }}>{label}</p>
      {payload.map((p, i) => <p key={i} style={{ color: p.color, fontWeight: 600 }}>{p.name}: {p.value}</p>)}
    </div>
  );
  return null;
};

export default function Dashboard() {
  const { currentUser } = useApp();
  const [stats, setStats] = useState(getDashboardStats());
  const [trend, setTrend] = useState(getComplaintTrend());
  const [catBreakdown, setCatBreakdown] = useState(getCategoryBreakdown());
  const [complaints, setComplaints] = useState(getComplaints());
  const [assets, setAssets] = useState(getAssets());
  const [insights] = useState(getAIInsights());

  const recent = complaints.slice(0, 5);
  const criticalAssets = assets.filter(a => a.aiHealthScore < 50).slice(0, 4);

  const STAT_CARDS = [
    { label: 'Total Complaints', value: stats.totalComplaints, icon: AlertTriangle, color: '#f59e0b', change: '+3', up: true },
    { label: 'Open', value: stats.openComplaints, icon: Clock, color: '#f43f5e', change: '+1', up: true },
    { label: 'In Progress', value: stats.inProgressComplaints, icon: Activity, color: '#3b82f6', change: '-2', up: false },
    { label: 'Resolved', value: stats.resolvedComplaints, icon: CheckCircle, color: '#10b981', change: '+5', up: true },
    { label: 'Total Assets', value: stats.totalAssets, icon: Package, color: '#8b5cf6', change: '0', up: true },
    { label: 'Faulty Assets', value: stats.faultyAssets, icon: Zap, color: '#f43f5e', change: '+1', up: false },
    { label: 'Avg Health Score', value: `${stats.avgAssetHealth}%`, icon: TrendingUp, color: '#06b6d4', change: '-4', up: false },
    { label: 'Asset Value', value: `₹${(stats.totalAssetValue/100000).toFixed(1)}L`, icon: Brain, color: '#6366f1', change: '', up: true },
  ];

  const priorityColor = { Critical: 'rose', High: 'amber', Medium: 'blue', Low: 'gray' };
  const statusColor = { Open: 'rose', 'In Progress': 'blue', Resolved: 'green', Closed: 'gray' };

  return (
    <div className="dashboard animate-fade-up">
      {/* Welcome Banner */}
      <div className="welcome-banner">
        <div className="welcome-text">
          <h1>Good {getGreeting()}, {currentUser?.name.split(' ')[0]} 👋</h1>
          <p>Here's what's happening across campus today.</p>
        </div>
        <div className="ai-chip" style={{ fontSize: '0.78rem' }}>
          <Brain size={12} /> AI Active – {insights.criticalCount} critical items need attention
        </div>
      </div>

      {/* Stat Cards */}
      <div className="stats-grid">
        {STAT_CARDS.map((s, i) => (
          <div key={i} className="stat-card" style={{ animationDelay: `${i * 0.05}s` }}>
            <div className="stat-icon" style={{ background: `${s.color}22` }}>
              <s.icon size={20} color={s.color} />
            </div>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
            {s.change && (
              <div className={`stat-change ${s.up ? 'up' : 'down'}`}>
                {s.up ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />} {s.change} this week
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="charts-row">
        {/* Trend Line Chart */}
        <div className="card chart-card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
            <h3 className="section-title" style={{ margin: 0 }}>Complaint Trends (6 months)</h3>
            <span className="badge badge-blue">Monthly</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={trend}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" tick={{ fill: 'var(--text-muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: '0.8rem', paddingTop: 12 }} />
              <Line type="monotone" dataKey="complaints" name="Raised" stroke="#3b82f6" strokeWidth={3} dot={{ fill: '#3b82f6', r: 5 }} activeDot={{ r: 7 }} />
              <Line type="monotone" dataKey="resolved" name="Resolved" stroke="#10b981" strokeWidth={3} dot={{ fill: '#10b981', r: 5 }} strokeDasharray="5 3" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="card chart-card-sm">
          <h3 className="section-title">By Category</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={catBreakdown} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={4} dataKey="value">
                {catBreakdown.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="pie-legend">
            {catBreakdown.map((c, i) => (
              <div key={i} className="pie-legend-item">
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: c.color, flexShrink: 0, display: 'inline-block' }} />
                <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{c.name}</span>
                <span style={{ marginLeft: 'auto', fontSize: '0.78rem', color: 'var(--text-primary)', fontWeight: 600 }}>{c.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="bottom-row">
        {/* Recent Complaints */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <h3 className="section-title" style={{ margin: 0 }}>Recent Complaints</h3>
            <a href="/complaints" className="btn btn-secondary btn-sm">View All</a>
          </div>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr><th>ID</th><th>Title</th><th>Priority</th><th>Status</th><th>AI Score</th></tr>
              </thead>
              <tbody>
                {recent.map(c => (
                  <tr key={c.id}>
                    <td><span style={{ fontFamily: 'monospace', color: 'var(--accent-blue-light)', fontSize: '0.8rem' }}>{c.id}</span></td>
                    <td style={{ maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', color: 'var(--text-primary)' }}>{c.title}</td>
                    <td><span className={`badge badge-${priorityColor[c.priority] || 'gray'}`}>{c.priority}</span></td>
                    <td><span className={`badge badge-${statusColor[c.status] || 'gray'}`}>{c.status}</span></td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div className="priority-bar" style={{ width: 60 }}>
                          <div className="priority-fill" style={{ width: `${c.aiPriority}%`, background: c.aiPriority > 80 ? '#f43f5e' : c.aiPriority > 60 ? '#f59e0b' : '#10b981' }} />
                        </div>
                        <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{c.aiPriority}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* AI Insights Panel */}
        <div className="ai-panel card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg,rgba(99,102,241,0.3),rgba(139,92,246,0.3))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Brain size={18} color="#a78bfa" />
            </div>
            <div>
              <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 700 }}>AI Insights</h3>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Powered by CampusIQ ML Engine</p>
            </div>
          </div>

          <div className="ai-prediction-box">
            <p style={{ fontSize: '0.78rem', color: '#a78bfa', fontWeight: 600, marginBottom: 4 }}>Forecast</p>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{insights.prediction}</p>
          </div>

          <div style={{ marginBottom: 12 }}>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Recommendations</p>
            {insights.recommendations.map((r, i) => (
              <div key={i} className="ai-rec-item">
                <span className="ai-rec-num">{i + 1}</span>
                <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>{r}</span>
              </div>
            ))}
          </div>

          <div className="ai-stats-row">
            <div className="ai-stat"><span className="ai-stat-val">{insights.criticalCount}</span><span className="ai-stat-lbl">Critical Items</span></div>
            <div className="ai-stat"><span className="ai-stat-val">{insights.assetRisk}</span><span className="ai-stat-lbl">At-Risk Assets</span></div>
            <div className="ai-stat"><span className="ai-stat-val">{insights.avgResolutionDays}d</span><span className="ai-stat-lbl">Avg Resolution</span></div>
          </div>
        </div>
      </div>

      {/* Critical Assets */}
      {criticalAssets.length > 0 && (
        <div className="card" style={{ marginTop: 20 }}>
          <h3 className="section-title">⚠️ Assets Needing Immediate Attention</h3>
          <div className="grid-4">
            {criticalAssets.map(a => (
              <div key={a.id} className="critical-asset-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                  <span style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--text-primary)' }}>{a.name}</span>
                  <span className="badge badge-rose">{a.status}</span>
                </div>
                <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: 10 }}>{a.location}</p>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>AI Health</span>
                    <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#fb7185' }}>{a.aiHealthScore}%</span>
                  </div>
                  <div className="priority-bar">
                    <div className="priority-fill" style={{ width: `${a.aiHealthScore}%`, background: '#f43f5e' }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'morning';
  if (h < 17) return 'afternoon';
  return 'evening';
}
