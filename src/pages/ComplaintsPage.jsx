import React, { useState, useMemo } from 'react';
import {
  getComplaints, addComplaint, updateComplaint, addComment,
  CATEGORIES, PRIORITIES, STATUSES, LOCATIONS, DEPARTMENTS
} from '../data/store';
import { useApp } from '../context/AppContext';
import {
  Plus, Search, Filter, X, Send, MessageSquare,
  Brain, MapPin, Clock, User, ChevronDown
} from 'lucide-react';
import './ComplaintsPage.css';

const PRIORITY_COLOR = { Low: 'gray', Medium: 'blue', High: 'amber', Critical: 'rose' };
const STATUS_COLOR   = { Open: 'rose', 'In Progress': 'blue', Resolved: 'green', Closed: 'gray' };

export default function ComplaintsPage() {
  const { currentUser, showToast } = useApp();
  const [complaints, setComplaints] = useState(getComplaints());
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterPriority, setFilterPriority] = useState('All');
  const [filterCategory, setFilterCategory] = useState('All');
  const [showNewModal, setShowNewModal] = useState(false);
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [commentText, setCommentText] = useState('');
  const [viewTab, setViewTab] = useState('list');

  const refresh = () => setComplaints(getComplaints());

  const filtered = useMemo(() => {
    return complaints.filter(c => {
      const matchSearch = !search || c.title.toLowerCase().includes(search.toLowerCase()) || c.id.includes(search);
      const matchStatus = filterStatus === 'All' || c.status === filterStatus;
      const matchPriority = filterPriority === 'All' || c.priority === filterPriority;
      const matchCategory = filterCategory === 'All' || c.category === filterCategory;
      return matchSearch && matchStatus && matchPriority && matchCategory;
    });
  }, [complaints, search, filterStatus, filterPriority, filterCategory]);

  const handleStatusChange = (id, status) => {
    updateComplaint(id, { status });
    refresh();
    if (selectedComplaint?.id === id) setSelectedComplaint(c => ({ ...c, status }));
    showToast(`Status updated to "${status}"`, 'success');
  };

  const handleAddComment = (id) => {
    if (!commentText.trim()) return;
    addComment(id, { author: currentUser.name, text: commentText });
    setCommentText('');
    refresh();
    if (selectedComplaint?.id === id) {
      setSelectedComplaint(getComplaints().find(c => c.id === id));
    }
    showToast('Comment added', 'success');
  };

  return (
    <div className="complaints-page animate-fade-up">
      {/* Header */}
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1>Complaint Management</h1>
          <p>{filtered.length} complaint{filtered.length !== 1 ? 's' : ''} found</p>
        </div>
        <button id="raise-complaint-btn" className="btn btn-primary" onClick={() => setShowNewModal(true)}>
          <Plus size={16} /> Raise Complaint
        </button>
      </div>

      {/* Status summary chips */}
      <div className="status-chips">
        {['All', ...STATUSES].map(s => {
          const count = s === 'All' ? complaints.length : complaints.filter(c => c.status === s).length;
          return (
            <button key={s} className={`status-chip ${filterStatus === s ? 'active' : ''}`} onClick={() => setFilterStatus(s)}>
              {s} <span className="chip-count">{count}</span>
            </button>
          );
        })}
      </div>

      {/* Filters Bar */}
      <div className="filters-bar">
        <div className="search-bar" style={{ flex: 1, maxWidth: 320 }}>
          <div className="search-icon"><Search size={15} /></div>
          <input className="form-control" placeholder="Search complaints…" value={search} onChange={e => setSearch(e.target.value)} />
        </div>

        <select className="form-control filter-select" value={filterPriority} onChange={e => setFilterPriority(e.target.value)}>
          <option value="All">All Priorities</option>
          {PRIORITIES.map(p => <option key={p}>{p}</option>)}
        </select>

        <select className="form-control filter-select" value={filterCategory} onChange={e => setFilterCategory(e.target.value)}>
          <option value="All">All Categories</option>
          {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
        </select>
      </div>

      {/* List + Detail layout */}
      <div className={`complaints-layout ${selectedComplaint ? 'with-detail' : ''}`}>
        {/* Complaint Cards */}
        <div className="complaints-list">
          {filtered.length === 0 && (
            <div className="empty-state">
              <MessageSquare size={40} color="var(--text-muted)" />
              <p>No complaints found</p>
            </div>
          )}
          {filtered.map(c => {
            const cat = CATEGORIES.find(x => x.id === c.category);
            return (
              <div key={c.id} className={`complaint-card ${selectedComplaint?.id === c.id ? 'selected' : ''}`} onClick={() => setSelectedComplaint(c)}>
                <div className="complaint-card-top">
                  <span className="complaint-id">{c.id}</span>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <span className={`badge badge-${PRIORITY_COLOR[c.priority]}`}>{c.priority}</span>
                    <span className={`badge badge-${STATUS_COLOR[c.status]}`}>{c.status}</span>
                  </div>
                </div>
                <h3 className="complaint-title">{c.title}</h3>
                <p className="complaint-desc">{c.description?.slice(0, 100)}…</p>
                <div className="complaint-meta">
                  <span><MapPin size={12} /> {c.location}</span>
                  <span><Clock size={12} /> {formatDate(c.createdAt)}</span>
                  <span><User size={12} /> {c.raisedBy}</span>
                </div>
                <div className="complaint-footer">
                  <span className="cat-badge" style={{ color: cat?.color || '#94a3b8' }}>
                    {cat?.icon} {cat?.label}
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span className="ai-chip" style={{ fontSize: '0.68rem', padding: '2px 8px' }}>AI {c.aiPriority}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Detail Panel */}
        {selectedComplaint && (
          <ComplaintDetail
            complaint={selectedComplaint}
            onClose={() => setSelectedComplaint(null)}
            onStatusChange={handleStatusChange}
            onComment={handleAddComment}
            commentText={commentText}
            setCommentText={setCommentText}
            currentUser={currentUser}
            refresh={refresh}
            setSelected={setSelectedComplaint}
          />
        )}
      </div>

      {/* New Complaint Modal */}
      {showNewModal && (
        <NewComplaintModal
          onClose={() => setShowNewModal(false)}
          onSubmit={(data) => {
            addComplaint({ ...data, raisedBy: currentUser.name, assignedTo: null, status: 'Open' });
            refresh();
            setShowNewModal(false);
            showToast('Complaint raised successfully!', 'success');
          }}
        />
      )}
    </div>
  );
}

function ComplaintDetail({ complaint: c, onClose, onStatusChange, onComment, commentText, setCommentText, currentUser, refresh, setSelected }) {
  const cat = CATEGORIES.find(x => x.id === c.category);

  return (
    <div className="complaint-detail card">
      <div className="detail-header">
        <div>
          <span className="complaint-id">{c.id}</span>
          <h2 style={{ fontSize: '1rem', fontWeight: 700, marginTop: 6 }}>{c.title}</h2>
        </div>
        <button className="modal-close" onClick={onClose}><X size={18} /></button>
      </div>

      <div className="detail-badges">
        <span className={`badge badge-${PRIORITY_COLOR[c.priority]}`}>{c.priority}</span>
        <span className={`badge badge-${STATUS_COLOR[c.status]}`}>{c.status}</span>
        <span className="ai-chip">AI Score: {c.aiPriority}</span>
      </div>

      <div className="detail-section">
        <p className="detail-label">Description</p>
        <p className="detail-value">{c.description}</p>
      </div>

      <div className="detail-grid">
        <div><p className="detail-label">Category</p><p className="detail-value">{cat?.icon} {cat?.label}</p></div>
        <div><p className="detail-label">Location</p><p className="detail-value"><MapPin size={12} style={{verticalAlign:'middle'}}/> {c.location}</p></div>
        <div><p className="detail-label">Raised By</p><p className="detail-value">{c.raisedBy}</p></div>
        <div><p className="detail-label">Assigned To</p><p className="detail-value">{c.assignedTo || <span style={{color:'var(--text-muted)'}}>Unassigned</span>}</p></div>
        <div><p className="detail-label">Department</p><p className="detail-value">{c.dept}</p></div>
        <div><p className="detail-label">Created</p><p className="detail-value">{formatDate(c.createdAt)}</p></div>
      </div>

      <div className="detail-section">
        <p className="detail-label">AI Suggested Assignee</p>
        <div className="ai-suggestion">
          <Brain size={14} color="#a78bfa" />
          <span>{c.aiSuggestedAssignee}</span>
        </div>
      </div>

      {/* Status update */}
      <div className="detail-section">
        <p className="detail-label">Update Status</p>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {STATUSES.map(s => (
            <button key={s} onClick={() => onStatusChange(c.id, s)}
              className={`btn btn-sm ${c.status === s ? 'btn-primary' : 'btn-secondary'}`}>
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Comments */}
      <div className="detail-section">
        <p className="detail-label">Comments ({c.comments?.length || 0})</p>
        <div className="comments-list">
          {(c.comments || []).map((cm, i) => (
            <div key={i} className="comment-item">
              <div className="comment-avatar">{cm.author.split(' ').map(w => w[0]).join('').slice(0,2)}</div>
              <div>
                <p className="comment-author">{cm.author} <span className="comment-time">{formatDate(cm.at)}</span></p>
                <p className="comment-text">{cm.text}</p>
              </div>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
          <input className="form-control" placeholder="Add a comment…" value={commentText} onChange={e => setCommentText(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && onComment(c.id)} style={{ flex: 1 }} />
          <button className="btn btn-primary btn-sm" onClick={() => onComment(c.id)}><Send size={14} /></button>
        </div>
      </div>
    </div>
  );
}

function NewComplaintModal({ onClose, onSubmit }) {
  const [form, setForm] = useState({ title: '', description: '', category: 'it', priority: 'Medium', location: '', dept: '' });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.description || !form.location) return;
    onSubmit(form);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" style={{ maxWidth: 600 }} onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Raise New Complaint</h2>
          <button className="modal-close" onClick={onClose}><X size={18} /></button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Title *</label>
            <input id="complaint-title" className="form-control" placeholder="Brief description of the issue" value={form.title} onChange={e => set('title', e.target.value)} required />
          </div>

          <div className="grid-2">
            <div className="form-group">
              <label className="form-label">Category *</label>
              <select id="complaint-category" className="form-control" value={form.category} onChange={e => set('category', e.target.value)}>
                {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.icon} {c.label}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Priority *</label>
              <select id="complaint-priority" className="form-control" value={form.priority} onChange={e => set('priority', e.target.value)}>
                {PRIORITIES.map(p => <option key={p}>{p}</option>)}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Location *</label>
            <select id="complaint-location" className="form-control" value={form.location} onChange={e => set('location', e.target.value)} required>
              <option value="">Select location…</option>
              {LOCATIONS.map(l => <option key={l}>{l}</option>)}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Department</label>
            <select id="complaint-dept" className="form-control" value={form.dept} onChange={e => set('dept', e.target.value)}>
              <option value="">Select department…</option>
              {DEPARTMENTS.map(d => <option key={d}>{d}</option>)}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Description *</label>
            <textarea id="complaint-description" className="form-control" rows={4} placeholder="Describe the issue in detail…" value={form.description} onChange={e => set('description', e.target.value)} required />
          </div>

          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button id="submit-complaint" type="submit" className="btn btn-primary"><Plus size={15} /> Submit Complaint</button>
          </div>
        </form>
      </div>
    </div>
  );
}

function formatDate(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}
