import React, { useState } from 'react';
import { USERS, DEPARTMENTS } from '../data/store';
import { Plus, Edit, Trash2, X, User, Shield, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';

const ROLE_COLOR = { admin: 'purple', staff: 'blue', student: 'green' };

export default function UsersPage() {
  const { showToast } = useApp();
  const [users, setUsers] = useState([...USERS]);
  const [showModal, setShowModal] = useState(false);
  const [editUser, setEditUser] = useState(null);
  const [search, setSearch] = useState('');

  const filtered = users.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase()) ||
    u.dept.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (id) => {
    if (!confirm('Remove this user?')) return;
    setUsers(u => u.filter(x => x.id !== id));
    showToast('User removed', 'info');
  };

  const handleSave = (data) => {
    if (editUser) {
      setUsers(u => u.map(x => x.id === editUser.id ? { ...x, ...data } : x));
      showToast('User updated', 'success');
    } else {
      const id = `u${users.length + 1}`;
      const initials = data.name.split(' ').map(w => w[0]).join('').slice(0,2).toUpperCase();
      setUsers(u => [...u, { id, ...data, avatar: initials }]);
      showToast('User added', 'success');
    }
    setShowModal(false); setEditUser(null);
  };

  const roleCounts = { admin: users.filter(u=>u.role==='admin').length, staff: users.filter(u=>u.role==='staff').length, student: users.filter(u=>u.role==='student').length };

  return (
    <div className="animate-fade-up">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
        <div><h1>User Management</h1><p>Manage campus portal accounts and roles</p></div>
        <button className="btn btn-primary" onClick={() => { setEditUser(null); setShowModal(true); }}><Plus size={16}/> Add User</button>
      </div>

      {/* Role Stats */}
      <div className="grid-3" style={{ marginBottom: 24 }}>
        {[
          { label: 'Admins', value: roleCounts.admin, icon: <Shield size={20}/>, color: '#8b5cf6' },
          { label: 'Staff Members', value: roleCounts.staff, icon: <User size={20}/>, color: '#3b82f6' },
          { label: 'Students', value: roleCounts.student, icon: <Users size={20}/>, color: '#10b981' },
        ].map((s,i) => (
          <div key={i} className="stat-card">
            <div className="stat-icon" style={{ background: `${s.color}22`}}><span style={{color:s.color}}>{s.icon}</span></div>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="filters-bar" style={{ marginBottom: 20 }}>
        <div className="search-bar" style={{ flex: 1, maxWidth: 360 }}>
          <div className="search-icon"><User size={15}/></div>
          <input className="form-control" placeholder="Search by name, email or department…" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
      </div>

      {/* Users Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
        {filtered.map(u => (
          <div key={u.id} className="card" style={{ padding: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 }}>
              <div style={{ width: 50, height: 50, borderRadius: '50%', background: 'var(--gradient-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '1rem', color: 'white', flexShrink: 0 }}>{u.avatar}</div>
              <div>
                <p style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: '0.95rem' }}>{u.name}</p>
                <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{u.email}</p>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <span className={`badge badge-${ROLE_COLOR[u.role]}`}>{u.role}</span>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{u.dept}</span>
            </div>
            <div style={{ display: 'flex', gap: 8, paddingTop: 12, borderTop: '1px solid var(--border-color)' }}>
              <button className="btn btn-secondary btn-sm" style={{ flex: 1 }} onClick={() => { setEditUser(u); setShowModal(true); }}><Edit size={13}/> Edit</button>
              <button className="btn btn-danger btn-sm" onClick={() => handleDelete(u.id)}><Trash2 size={13}/></button>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <UserModal user={editUser} onClose={() => { setShowModal(false); setEditUser(null); }} onSave={handleSave} />
      )}
    </div>
  );
}

function UserModal({ user, onClose, onSave }) {
  const [form, setForm] = useState({ name: user?.name||'', email: user?.email||'', role: user?.role||'student', dept: user?.dept||'' });
  const set = (k,v) => setForm(f=>({...f,[k]:v}));

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e=>e.stopPropagation()}>
        <div className="modal-header">
          <h2>{user ? 'Edit User' : 'Add New User'}</h2>
          <button className="modal-close" onClick={onClose}><X size={18}/></button>
        </div>
        <form onSubmit={e=>{e.preventDefault();onSave(form);}}>
          <div className="form-group">
            <label className="form-label">Full Name *</label>
            <input className="form-control" value={form.name} onChange={e=>set('name',e.target.value)} placeholder="Dr. Priya Sharma" required/>
          </div>
          <div className="form-group">
            <label className="form-label">Email *</label>
            <input className="form-control" type="email" value={form.email} onChange={e=>set('email',e.target.value)} placeholder="user@campus.edu" required/>
          </div>
          <div className="grid-2">
            <div className="form-group">
              <label className="form-label">Role *</label>
              <select className="form-control" value={form.role} onChange={e=>set('role',e.target.value)}>
                <option value="student">Student</option>
                <option value="staff">Staff</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Department</label>
              <select className="form-control" value={form.dept} onChange={e=>set('dept',e.target.value)}>
                <option value="">Select…</option>
                {DEPARTMENTS.map(d=><option key={d}>{d}</option>)}
              </select>
            </div>
          </div>
          <div style={{display:'flex',gap:10,justifyContent:'flex-end',marginTop:8}}>
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">{user ? 'Save Changes' : 'Add User'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}
