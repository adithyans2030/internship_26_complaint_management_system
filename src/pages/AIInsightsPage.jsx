import React, { useState } from 'react';
import { getAIInsights, getComplaints, getAssets, CATEGORIES } from '../data/store';
import {
  Brain, TrendingUp, AlertTriangle, Zap, Target,
  Activity, CheckCircle, Clock, BarChart2, Lightbulb
} from 'lucide-react';
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell
} from 'recharts';
import './AIInsightsPage.css';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) return (
    <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 10, padding: '10px 14px', fontSize: '0.82rem' }}>
      <p style={{ color: 'var(--text-muted)', marginBottom: 4 }}>{label}</p>
      {payload.map((p, i) => <p key={i} style={{ color: p.fill || p.color, fontWeight: 600 }}>{p.name}: {p.value}</p>)}
    </div>
  );
  return null;
};

export default function AIInsightsPage() {
  const insights = getAIInsights();
  const complaints = getComplaints();
  const assets = getAssets();
  const [activeTab, setActiveTab] = useState('overview');

  // Build category analysis data
  const categoryData = CATEGORIES.map(cat => {
    const catComplaints = complaints.filter(c => c.category === cat.id);
    const avgAI = catComplaints.length ? Math.round(catComplaints.reduce((s, c) => s + c.aiPriority, 0) / catComplaints.length) : 0;
    return { name: cat.label.slice(0, 10), count: catComplaints.length, avgScore: avgAI, color: cat.color };
  }).filter(c => c.count > 0);

  // Resolution performance
  const resolutionData = [
    { dept: 'IT', resolved: 8, avg_days: 2.1, satisfaction: 87 },
    { dept: 'Housekeeping', resolved: 5, avg_days: 1.2, satisfaction: 92 },
    { dept: 'Electrical', resolved: 6, avg_days: 3.8, satisfaction: 74 },
    { dept: 'Plumbing', resolved: 3, avg_days: 4.5, satisfaction: 68 },
    { dept: 'Infrastructure', resolved: 4, avg_days: 6.2, satisfaction: 71 },
    { dept: 'Security', resolved: 2, avg_days: 1.5, satisfaction: 95 },
  ];

  // Asset health distribution
  const healthBuckets = [
    { label: '90–100%', count: assets.filter(a => a.aiHealthScore >= 90).length, color: '#10b981' },
    { label: '70–89%', count: assets.filter(a => a.aiHealthScore >= 70 && a.aiHealthScore < 90).length, color: '#3b82f6' },
    { label: '50–69%', count: assets.filter(a => a.aiHealthScore >= 50 && a.aiHealthScore < 70).length, color: '#f59e0b' },
    { label: '< 50%', count: assets.filter(a => a.aiHealthScore < 50).length, color: '#f43f5e' },
  ];

  const radarData = [
    { subject: 'IT Response', value: 82 },
    { subject: 'Infrastructure', value: 61 },
    { subject: 'Housekeeping', value: 90 },
    { subject: 'Electrical', value: 68 },
    { subject: 'Security', value: 95 },
    { subject: 'Plumbing', value: 55 },
  ];

  // AI anomalies
  const anomalies = [
    { title: 'Unusual spike in IT complaints', detail: '3× normal rate detected in Block A – possible hardware batch failure.', severity: 'high', time: '2h ago' },
    { title: 'Hostel Wi-Fi MTTR exceeding SLA', detail: 'Mean Time To Resolve for IT/Hostel tickets is 4.8 days vs 2-day SLA.', severity: 'medium', time: '5h ago' },
    { title: 'AC maintenance overdue – 4 units', detail: '4 air conditioners last maintained >180 days ago. Failure risk elevated.', severity: 'high', time: '1d ago' },
    { title: 'Server warranty lapse detected', detail: 'Dell PowerEdge R440 warranty expired. Running without vendor support.', severity: 'medium', time: '3d ago' },
  ];

  return (
    <div className="ai-insights-page animate-fade-up">
      {/* Header */}
      <div className="page-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: 'linear-gradient(135deg,rgba(99,102,241,0.3),rgba(139,92,246,0.3))', border: '1px solid rgba(139,92,246,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Brain size={22} color="#a78bfa" />
          </div>
          <div>
            <h1>AI Insights Engine</h1>
            <p>Machine learning analysis across campus operations • Updated live</p>
          </div>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid-4" style={{ marginBottom: 28 }}>
        {[
          { label: 'AI Accuracy Score', value: '94.2%', sub: 'Priority prediction', icon: <Target size={20} />, color: '#8b5cf6' },
          { label: 'Avg Resolution', value: `${insights.avgResolutionDays}d`, sub: '↓0.3d from last month', icon: <Clock size={20} />, color: '#10b981' },
          { label: 'Anomalies Detected', value: anomalies.length, sub: 'Last 7 days', icon: <AlertTriangle size={20} />, color: '#f59e0b' },
          { label: 'At-Risk Assets', value: insights.assetRisk, sub: 'Health score < 50%', icon: <Zap size={20} />, color: '#f43f5e' },
        ].map((k, i) => (
          <div key={i} className="stat-card">
            <div className="stat-icon" style={{ background: `${k.color}22` }}><span style={{ color: k.color }}>{k.icon}</span></div>
            <div className="stat-value">{k.label === 'AI Accuracy Score' ? k.value : k.value}</div>
            <div className="stat-label">{k.label}</div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: 4 }}>{k.sub}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="tabs" style={{ marginBottom: 24 }}>
        {['overview', 'complaints', 'assets', 'anomalies'].map(t => (
          <button key={t} className={`tab-btn ${activeTab === t ? 'active' : ''}`} onClick={() => setActiveTab(t)}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="ai-overview">
          {/* Forecast Banner */}
          <div className="forecast-banner">
            <div className="forecast-icon"><TrendingUp size={22} color="#a78bfa" /></div>
            <div>
              <p style={{ fontWeight: 700, color: '#c4b5fd', marginBottom: 4 }}>AI Forecast</p>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{insights.prediction}</p>
            </div>
          </div>

          <div className="grid-2" style={{ marginTop: 20, gap: 20 }}>
            {/* Radar Chart */}
            <div className="card">
              <h3 className="section-title">Department Efficiency Radar</h3>
              <ResponsiveContainer width="100%" height={260}>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="rgba(255,255,255,0.08)" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
                  <Radar name="Efficiency" dataKey="value" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.25} strokeWidth={2} />
                  <Tooltip content={<CustomTooltip />} />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            {/* Resolution perf */}
            <div className="card">
              <h3 className="section-title">Resolution Performance by Dept</h3>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={resolutionData} layout="vertical" barSize={12}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
                  <XAxis type="number" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis type="category" dataKey="dept" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} width={70} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="satisfaction" name="Satisfaction" radius={4}>
                    {resolutionData.map((e, i) => <Cell key={i} fill={e.satisfaction >= 85 ? '#10b981' : e.satisfaction >= 70 ? '#f59e0b' : '#f43f5e'} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Recommendations */}
          <div className="card" style={{ marginTop: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
              <Lightbulb size={18} color="#fbbf24" />
              <h3 className="section-title" style={{ margin: 0 }}>AI Recommendations</h3>
            </div>
            <div className="rec-grid">
              {insights.recommendations.map((rec, i) => (
                <div key={i} className="rec-card">
                  <div className="rec-number">{i + 1}</div>
                  <p className="rec-text">{rec}</p>
                  <div style={{ display: 'flex', gap: 6, marginTop: 10 }}>
                    <span className="badge badge-purple">AI Suggested</span>
                    <span className="badge badge-amber">{['High', 'High', 'Critical', 'Medium'][i]} Priority</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Complaints Analysis Tab */}
      {activeTab === 'complaints' && (
        <div>
          <div className="grid-2" style={{ gap: 20 }}>
            <div className="card">
              <h3 className="section-title">Complaint Volume by Category</h3>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={categoryData} barSize={28}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis dataKey="name" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="count" name="Complaints" radius={[6,6,0,0]}>
                    {categoryData.map((e, i) => <Cell key={i} fill={e.color} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="card">
              <h3 className="section-title">Avg AI Priority Score by Category</h3>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={categoryData} barSize={28}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis dataKey="name" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis domain={[0,100]} tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="avgScore" name="Avg AI Score" radius={[6,6,0,0]}>
                    {categoryData.map((e, i) => <Cell key={i} fill={e.avgScore > 70 ? '#f43f5e' : e.avgScore > 50 ? '#f59e0b' : '#10b981'} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* High-priority complaints list */}
          <div className="card" style={{ marginTop: 20 }}>
            <h3 className="section-title">Top AI-Scored Complaints</h3>
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr><th>ID</th><th>Title</th><th>Category</th><th>Priority</th><th>Status</th><th>AI Score</th><th>Suggested Assignee</th></tr>
                </thead>
                <tbody>
                  {[...complaints].sort((a,b) => b.aiPriority - a.aiPriority).slice(0, 6).map(c => {
                    const cat = CATEGORIES.find(x => x.id === c.category);
                    return (
                      <tr key={c.id}>
                        <td><span style={{ fontFamily: 'monospace', color: 'var(--accent-blue-light)', fontSize: '0.8rem' }}>{c.id}</span></td>
                        <td style={{ color: 'var(--text-primary)', fontWeight: 500, maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c.title}</td>
                        <td><span style={{ color: cat?.color }}>{cat?.icon} {cat?.label}</span></td>
                        <td><span className={`badge badge-${c.priority === 'Critical' ? 'rose' : c.priority === 'High' ? 'amber' : 'blue'}`}>{c.priority}</span></td>
                        <td><span className={`badge badge-${c.status === 'Open' ? 'rose' : c.status === 'In Progress' ? 'blue' : 'green'}`}>{c.status}</span></td>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <div className="priority-bar" style={{ width: 60 }}>
                              <div className="priority-fill" style={{ width: `${c.aiPriority}%`, background: c.aiPriority > 80 ? '#f43f5e' : '#f59e0b' }} />
                            </div>
                            <span style={{ fontWeight: 700, color: c.aiPriority > 80 ? '#fb7185' : '#fbbf24', fontSize: '0.82rem' }}>{c.aiPriority}</span>
                          </div>
                        </td>
                        <td style={{ color: '#a78bfa', fontSize: '0.82rem' }}>{c.aiSuggestedAssignee}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Assets Tab */}
      {activeTab === 'assets' && (
        <div>
          <div className="grid-4" style={{ marginBottom: 20 }}>
            {healthBuckets.map((b, i) => (
              <div key={i} className="stat-card" style={{ borderColor: `${b.color}33` }}>
                <div className="stat-value" style={{ color: b.color }}>{b.count}</div>
                <div className="stat-label">Health {b.label}</div>
                <div style={{ height: 4, borderRadius: 4, background: `${b.color}30`, marginTop: 10, overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${(b.count / assets.length) * 100}%`, background: b.color, borderRadius: 4 }} />
                </div>
              </div>
            ))}
          </div>

          <div className="card">
            <h3 className="section-title">Asset Health Score Ranking</h3>
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr><th>Asset</th><th>Type</th><th>Location</th><th>Status</th><th>AI Health</th><th>Action</th></tr>
                </thead>
                <tbody>
                  {[...assets].sort((a,b) => a.aiHealthScore - b.aiHealthScore).map(a => (
                    <tr key={a.id}>
                      <td style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{a.name}</td>
                      <td>{a.type}</td>
                      <td style={{ fontSize: '0.8rem' }}>{a.location}</td>
                      <td><span className={`badge badge-${a.status === 'Active' ? 'green' : a.status === 'Faulty' ? 'rose' : a.status === 'Maintenance' ? 'amber' : 'gray'}`}>{a.status}</span></td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <div className="priority-bar" style={{ width: 80 }}>
                            <div className="priority-fill" style={{ width: `${a.aiHealthScore}%`, background: a.aiHealthScore >= 80 ? '#10b981' : a.aiHealthScore >= 50 ? '#f59e0b' : '#f43f5e' }} />
                          </div>
                          <span style={{ fontWeight: 700, color: a.aiHealthScore >= 80 ? '#34d399' : a.aiHealthScore >= 50 ? '#fbbf24' : '#fb7185', fontSize: '0.82rem' }}>{a.aiHealthScore}%</span>
                        </div>
                      </td>
                      <td>
                        <span className="badge" style={{ background: 'rgba(139,92,246,0.12)', color: '#c4b5fd', border: '1px solid rgba(139,92,246,0.2)', fontSize: '0.7rem' }}>
                          {a.aiHealthScore < 50 ? '🚨 Replace' : a.aiHealthScore < 70 ? '⚠️ Inspect' : '✅ Monitor'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Anomalies Tab */}
      {activeTab === 'anomalies' && (
        <div>
          <div className="card" style={{ marginBottom: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <Activity size={18} color="#f59e0b" />
              <h3 className="section-title" style={{ margin: 0 }}>Detected Anomalies</h3>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {anomalies.map((a, i) => (
                <div key={i} className={`anomaly-card anomaly-${a.severity}`}>
                  <div className="anomaly-header">
                    <AlertTriangle size={16} color={a.severity === 'high' ? '#fb7185' : '#fbbf24'} />
                    <h4>{a.title}</h4>
                    <span style={{ marginLeft: 'auto', fontSize: '0.75rem', color: 'var(--text-muted)' }}>{a.time}</span>
                  </div>
                  <p className="anomaly-detail">{a.detail}</p>
                  <div style={{ display: 'flex', gap: 6, marginTop: 10 }}>
                    <span className={`badge badge-${a.severity === 'high' ? 'rose' : 'amber'}`}>{a.severity === 'high' ? 'High' : 'Medium'} Severity</span>
                    <span className="badge badge-purple">AI Detected</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pattern analysis */}
          <div className="card">
            <h3 className="section-title">Recurring Patterns</h3>
            <div className="grid-2" style={{ gap: 12 }}>
              {[
                { pattern: 'Monday Morning Surge', detail: '67% more complaints reported on Monday 8–11am. Recommend proactive checks Sunday evening.', frequency: 'Weekly' },
                { pattern: 'Post-Rain Infrastructure Issues', detail: 'Plumbing/Civil complaints spike by 3× within 24h of heavy rainfall.', frequency: 'Seasonal' },
                { pattern: 'Semester Start IT Stress', detail: 'IT complaints double during first 2 weeks of each semester.', frequency: 'Bi-Annual' },
                { pattern: 'AC Failure Clustering', detail: '80% of AC issues occur between April–June. Preventive servicing recommended in March.', frequency: 'Annual' },
              ].map((p, i) => (
                <div key={i} className="pattern-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-primary)' }}>{p.pattern}</h4>
                    <span className="badge badge-cyan">{p.frequency}</span>
                  </div>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{p.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
