import React, { useState } from 'react';
import { getComplaintTrend, getDashboardStats, getComplaints, getAssets } from '../data/store';
import {
  LineChart, Line, BarChart, Bar, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, Cell, PieChart, Pie
} from 'recharts';
import { TrendingUp, Download, Calendar } from 'lucide-react';
import './AnalyticsPage.css';

const CT = ({ active, payload, label }) => {
  if (active && payload?.length) return (
    <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 10, padding: '10px 14px', fontSize: '0.82rem' }}>
      <p style={{ color: 'var(--text-muted)', marginBottom: 4 }}>{label}</p>
      {payload.map((p, i) => <p key={i} style={{ color: p.color || p.fill, fontWeight: 600 }}>{p.name}: {p.value}</p>)}
    </div>
  );
  return null;
};

export default function AnalyticsPage() {
  const [period, setPeriod] = useState('6m');
  const stats = getDashboardStats();
  const trend = getComplaintTrend();
  const complaints = getComplaints();
  const assets = getAssets();

  const resolutionRate = Math.round((stats.resolvedComplaints / stats.totalComplaints) * 100);

  const monthlyAssetCost = [
    { month: 'Oct', maintenance: 12000, repair: 8000, replacement: 0 },
    { month: 'Nov', maintenance: 8000, repair: 15000, replacement: 38000 },
    { month: 'Dec', maintenance: 9000, repair: 4000, replacement: 0 },
    { month: 'Jan', maintenance: 14000, repair: 22000, replacement: 55000 },
    { month: 'Feb', maintenance: 11000, repair: 7000, replacement: 0 },
    { month: 'Mar', maintenance: 13000, repair: 18000, replacement: 45000 },
  ];

  const deptPerf = [
    { dept: 'IT', open: 2, resolved: 8, avg: 2.1 },
    { dept: 'Housekeeping', open: 1, resolved: 5, avg: 1.2 },
    { dept: 'Electrical', open: 2, resolved: 4, avg: 3.5 },
    { dept: 'Plumbing', open: 1, resolved: 2, avg: 4.8 },
    { dept: 'Infrastructure', open: 0, resolved: 3, avg: 5.5 },
  ];

  const priorityPie = [
    { name: 'Low', value: complaints.filter(c => c.priority === 'Low').length, color: '#64748b' },
    { name: 'Medium', value: complaints.filter(c => c.priority === 'Medium').length, color: '#3b82f6' },
    { name: 'High', value: complaints.filter(c => c.priority === 'High').length, color: '#f59e0b' },
    { name: 'Critical', value: complaints.filter(c => c.priority === 'Critical').length, color: '#f43f5e' },
  ];

  return (
    <div className="analytics-page animate-fade-up">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
        <div><h1>Analytics & Reports</h1><p>Performance metrics across campus operations</p></div>
        <div style={{ display: 'flex', gap: 10 }}>
          <div className="tabs">
            {['1m','3m','6m','1y'].map(p => <button key={p} className={`tab-btn ${period===p?'active':''}`} onClick={()=>setPeriod(p)}>{p}</button>)}
          </div>
          <button className="btn btn-secondary btn-sm"><Download size={14}/> Export</button>
        </div>
      </div>

      {/* Top KPIs */}
      <div className="grid-4" style={{ marginBottom: 24 }}>
        {[
          { label: 'Resolution Rate', value: `${resolutionRate}%`, sub: `${stats.resolvedComplaints} of ${stats.totalComplaints}`, color: '#10b981' },
          { label: 'Avg Resolution Time', value: '3.2d', sub: '↓ 0.4d from last month', color: '#3b82f6' },
          { label: 'Asset Uptime', value: '91.4%', sub: `${stats.activeAssets} active of ${stats.totalAssets}`, color: '#8b5cf6' },
          { label: 'Total Maintenance Cost', value: '₹1.6L', sub: 'This semester', color: '#f59e0b' },
        ].map((k, i) => (
          <div key={i} className="stat-card">
            <div className="stat-value" style={{ color: k.color }}>{k.value}</div>
            <div className="stat-label">{k.label}</div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: 4 }}>{k.sub}</div>
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid-2" style={{ marginBottom: 20 }}>
        {/* Area Chart - Complaint Trends */}
        <div className="card">
          <h3 className="section-title">Complaint Trend (Area)</h3>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={trend}>
              <defs>
                <linearGradient id="gradBlue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.25}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="gradGreen" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CT />} />
              <Legend wrapperStyle={{ fontSize: '0.8rem' }} />
              <Area type="monotone" dataKey="complaints" name="Raised" stroke="#3b82f6" fill="url(#gradBlue)" strokeWidth={2} />
              <Area type="monotone" dataKey="resolved" name="Resolved" stroke="#10b981" fill="url(#gradGreen)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Priority Pie */}
        <div className="card">
          <h3 className="section-title">Priority Distribution</h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
            <ResponsiveContainer width="50%" height={200}>
              <PieChart>
                <Pie data={priorityPie} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={4} dataKey="value">
                  {priorityPie.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
                <Tooltip content={<CT />} />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {priorityPie.map((p, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ width: 10, height: 10, borderRadius: '50%', background: p.color, flexShrink: 0 }} />
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', flex: 1 }}>{p.name}</span>
                  <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)' }}>{p.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Asset Cost Chart */}
      <div className="card" style={{ marginBottom: 20 }}>
        <h3 className="section-title">Asset Cost Breakdown (₹)</h3>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={monthlyAssetCost} barSize={20}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis dataKey="month" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
            <Tooltip content={<CT />} formatter={v => `₹${Number(v).toLocaleString()}`} />
            <Legend wrapperStyle={{ fontSize: '0.8rem' }} />
            <Bar dataKey="maintenance" name="Maintenance" fill="#3b82f6" radius={[4,4,0,0]} stackId="a" />
            <Bar dataKey="repair" name="Repair" fill="#f59e0b" radius={[0,0,0,0]} stackId="a" />
            <Bar dataKey="replacement" name="Replacement" fill="#f43f5e" radius={[4,4,0,0]} stackId="a" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Department Performance Table */}
      <div className="card">
        <h3 className="section-title">Department Performance</h3>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr><th>Department</th><th>Open</th><th>Resolved</th><th>Resolution Rate</th><th>Avg Days</th><th>Performance</th></tr>
            </thead>
            <tbody>
              {deptPerf.map((d, i) => {
                const rate = Math.round((d.resolved / (d.open + d.resolved)) * 100);
                return (
                  <tr key={i}>
                    <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{d.dept}</td>
                    <td><span className="badge badge-rose">{d.open}</span></td>
                    <td><span className="badge badge-green">{d.resolved}</span></td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div className="priority-bar" style={{ width: 80 }}>
                          <div className="priority-fill" style={{ width: `${rate}%`, background: rate >= 80 ? '#10b981' : rate >= 60 ? '#f59e0b' : '#f43f5e' }} />
                        </div>
                        <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-primary)' }}>{rate}%</span>
                      </div>
                    </td>
                    <td style={{ fontSize: '0.85rem' }}>{d.avg} days</td>
                    <td>
                      <span className={`badge badge-${rate >= 80 ? 'green' : rate >= 60 ? 'amber' : 'rose'}`}>
                        {rate >= 80 ? '⭐ Excellent' : rate >= 60 ? '👍 Good' : '⚠️ Needs Work'}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
