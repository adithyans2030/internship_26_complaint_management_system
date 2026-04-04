import React, { useState } from 'react';
import { getAssets } from '../data/store';
import { Wrench, Calendar, CheckCircle, Clock, Plus, X, AlertTriangle } from 'lucide-react';
import './MaintenancePage.css';

const TASKS = [
  { id: 'MT-001', asset: 'Epson EB-X51 Projector', assetId: 'AST-001', type: 'Corrective', date: '2026-04-05', assignee: 'Rahul Mehta', status: 'Scheduled', priority: 'High', notes: 'Lamp replacement required' },
  { id: 'MT-002', asset: 'Daikin 2T Split AC', assetId: 'AST-002', type: 'Corrective', date: '2026-04-04', assignee: 'Electrical Team', status: 'In Progress', priority: 'Critical', notes: 'Refrigerant top-up and compressor check' },
  { id: 'MT-003', asset: 'Dell PowerEdge R440 Server', assetId: 'AST-005', type: 'Preventive', date: '2026-04-10', assignee: 'IT Department', status: 'Scheduled', priority: 'Medium', notes: 'Monthly health check and backup verification' },
  { id: 'MT-004', asset: 'Luminous 10KVA UPS', assetId: 'AST-007', type: 'Preventive', date: '2026-04-08', assignee: 'Electrical Team', status: 'Scheduled', priority: 'Medium', notes: 'Battery health test and terminal cleaning' },
  { id: 'MT-005', asset: 'Classroom Furniture Set', assetId: 'AST-008', type: 'Corrective', date: '2026-03-28', assignee: 'Kumar Patel', status: 'Completed', priority: 'Low', notes: 'Bench leg repair for 3 units' },
  { id: 'MT-006', asset: 'Hikvision Camera – Main Gate', assetId: 'AST-006', type: 'Preventive', date: '2026-04-15', assignee: 'Security Team', status: 'Scheduled', priority: 'Low', notes: 'Lens cleaning and firmware update' },
];

const PRIORITY_COLOR = { Low: 'gray', Medium: 'blue', High: 'amber', Critical: 'rose' };
const STATUS_COLOR = { Scheduled: 'blue', 'In Progress': 'amber', Completed: 'green', Cancelled: 'gray' };
const TYPE_COLOR = { Preventive: 'cyan', Corrective: 'rose', Predictive: 'purple' };

export default function MaintenancePage() {
  const [tasks, setTasks] = useState(TASKS);
  const [showModal, setShowModal] = useState(false);
  const [filterStatus, setFilterStatus] = useState('All');
  const assets = getAssets();

  const filtered = tasks.filter(t => filterStatus === 'All' || t.status === filterStatus);

  const counts = {
    scheduled: tasks.filter(t => t.status === 'Scheduled').length,
    inProgress: tasks.filter(t => t.status === 'In Progress').length,
    completed: tasks.filter(t => t.status === 'Completed').length,
  };

  const markDone = (id) => {
    setTasks(t => t.map(task => task.id === id ? { ...task, status: 'Completed' } : task));
  };

  const upcoming = [...tasks].filter(t => t.status === 'Scheduled').sort((a,b) => new Date(a.date) - new Date(b.date));

  return (
    <div className="maintenance-page animate-fade-up">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
        <div><h1>Maintenance Schedule</h1><p>Preventive & corrective maintenance tracking</p></div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}><Plus size={16}/> Schedule Task</button>
      </div>

      {/* Summary */}
      <div className="grid-3" style={{ marginBottom: 24 }}>
        {[
          { label: 'Scheduled', value: counts.scheduled, icon: <Calendar size={20}/>, color: '#3b82f6' },
          { label: 'In Progress', value: counts.inProgress, icon: <Wrench size={20}/>, color: '#f59e0b' },
          { label: 'Completed', value: counts.completed, icon: <CheckCircle size={20}/>, color: '#10b981' },
        ].map((s,i) => (
          <div key={i} className="stat-card">
            <div className="stat-icon" style={{ background: `${s.color}22`}}><span style={{color:s.color}}>{s.icon}</span></div>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="maintenance-layout">
        {/* Main Table */}
        <div style={{ flex: 1 }}>
          {/* Filter chips */}
          <div className="status-chips" style={{ marginBottom: 16 }}>
            {['All','Scheduled','In Progress','Completed'].map(s => (
              <button key={s} className={`status-chip ${filterStatus===s?'active':''}`} onClick={()=>setFilterStatus(s)}>{s}</button>
            ))}
          </div>

          <div className="card">
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr><th>ID</th><th>Asset</th><th>Type</th><th>Date</th><th>Assignee</th><th>Priority</th><th>Status</th><th>Action</th></tr>
                </thead>
                <tbody>
                  {filtered.map(t => (
                    <tr key={t.id}>
                      <td><span style={{ fontFamily: 'monospace', color: 'var(--accent-blue-light)', fontSize: '0.8rem' }}>{t.id}</span></td>
                      <td style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize:'0.85rem' }}>{t.asset}</td>
                      <td><span className={`badge badge-${TYPE_COLOR[t.type] || 'gray'}`}>{t.type}</span></td>
                      <td style={{ fontSize: '0.82rem' }}>{new Date(t.date).toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'})}</td>
                      <td style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{t.assignee}</td>
                      <td><span className={`badge badge-${PRIORITY_COLOR[t.priority]}`}>{t.priority}</span></td>
                      <td><span className={`badge badge-${STATUS_COLOR[t.status]}`}>{t.status}</span></td>
                      <td>
                        {t.status !== 'Completed' && (
                          <button className="btn btn-success btn-sm" onClick={() => markDone(t.id)}>
                            <CheckCircle size={13}/> Done
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Side Panel – Upcoming */}
        <div className="maintenance-sidebar">
          <div className="card" style={{ marginBottom: 16 }}>
            <h3 className="section-title">Upcoming Tasks</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {upcoming.slice(0,4).map((t,i) => {
                const daysUntil = Math.ceil((new Date(t.date) - new Date()) / (1000*60*60*24));
                return (
                  <div key={t.id} className="upcoming-item">
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                      <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-primary)' }}>{t.asset}</span>
                      <span className={`badge badge-${daysUntil <= 2 ? 'rose' : 'blue'}`}>{daysUntil <= 0 ? 'Today' : `${daysUntil}d`}</span>
                    </div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{t.assignee} • {t.type}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* At-risk assets */}
          <div className="card">
            <h3 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <AlertTriangle size={16} color="#f59e0b" /> Needs Attention
            </h3>
            {assets.filter(a => a.aiHealthScore < 60 && a.status !== 'Disposed').slice(0,4).map(a => (
              <div key={a.id} className="upcoming-item" style={{ marginBottom: 10 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-primary)' }}>{a.name}</span>
                  <span style={{ fontSize: '0.78rem', fontWeight: 700, color: a.aiHealthScore < 40 ? '#fb7185' : '#fbbf24' }}>{a.aiHealthScore}%</span>
                </div>
                <div className="priority-bar"><div className="priority-fill" style={{ width: `${a.aiHealthScore}%`, background: a.aiHealthScore < 40 ? '#f43f5e' : '#f59e0b' }} /></div>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: 3, display: 'block' }}>{a.location}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {showModal && (
        <ScheduleModal onClose={() => setShowModal(false)} assets={assets} onSave={(data) => {
          setTasks(t => [{ id: `MT-${String(t.length+1).padStart(3,'0')}`, ...data, status: 'Scheduled' }, ...t]);
          setShowModal(false);
        }} />
      )}
    </div>
  );
}

function ScheduleModal({ onClose, assets, onSave }) {
  const [form, setForm] = useState({ asset: '', assetId: '', type: 'Preventive', date: '', assignee: '', priority: 'Medium', notes: '' });
  const set = (k,v) => setForm(f => ({...f,[k]:v}));

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e=>e.stopPropagation()}>
        <div className="modal-header">
          <h2>Schedule Maintenance</h2>
          <button className="modal-close" onClick={onClose}><X size={18}/></button>
        </div>
        <form onSubmit={e=>{e.preventDefault();onSave(form);}}>
          <div className="form-group">
            <label className="form-label">Asset *</label>
            <select className="form-control" value={form.assetId} onChange={e=>{const a=assets.find(x=>x.id===e.target.value);set('assetId',e.target.value);set('asset',a?.name||'')}} required>
              <option value="">Select asset…</option>
              {assets.map(a=><option key={a.id} value={a.id}>{a.name}</option>)}
            </select>
          </div>
          <div className="grid-2">
            <div className="form-group">
              <label className="form-label">Type</label>
              <select className="form-control" value={form.type} onChange={e=>set('type',e.target.value)}>
                <option>Preventive</option><option>Corrective</option><option>Predictive</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Priority</label>
              <select className="form-control" value={form.priority} onChange={e=>set('priority',e.target.value)}>
                <option>Low</option><option>Medium</option><option>High</option><option>Critical</option>
              </select>
            </div>
          </div>
          <div className="grid-2">
            <div className="form-group">
              <label className="form-label">Date *</label>
              <input className="form-control" type="date" value={form.date} onChange={e=>set('date',e.target.value)} required/>
            </div>
            <div className="form-group">
              <label className="form-label">Assignee</label>
              <input className="form-control" placeholder="Team or person…" value={form.assignee} onChange={e=>set('assignee',e.target.value)}/>
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Notes</label>
            <textarea className="form-control" rows={3} value={form.notes} onChange={e=>set('notes',e.target.value)} placeholder="Describe work to be done…"/>
          </div>
          <div style={{display:'flex',gap:10,justifyContent:'flex-end'}}>
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary"><Calendar size={14}/> Schedule</button>
          </div>
        </form>
      </div>
    </div>
  );
}
