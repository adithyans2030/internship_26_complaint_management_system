import React, { useState, useMemo } from 'react';
import { getAssets, addAsset, updateAsset, deleteAsset, ASSET_TYPES, ASSET_STATUSES, LOCATIONS, DEPARTMENTS } from '../data/store';
import { useApp } from '../context/AppContext';
import { Plus, Search, Edit, Trash2, X, Package, AlertTriangle, CheckCircle, Wrench } from 'lucide-react';
import './AssetsPage.css';

const STATUS_COLOR = { Active: 'green', Maintenance: 'amber', Faulty: 'rose', Disposed: 'gray', 'In Stock': 'cyan' };

export default function AssetsPage() {
  const { showToast, currentUser } = useApp();
  const [assets, setAssets] = useState(getAssets());
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [editAsset, setEditAsset] = useState(null);
  const [selectedAsset, setSelectedAsset] = useState(null);

  const refresh = () => setAssets(getAssets());

  const filtered = useMemo(() =>
    assets.filter(a => {
      const ms = !search || a.name.toLowerCase().includes(search.toLowerCase()) || a.id.includes(search) || a.location?.toLowerCase().includes(search.toLowerCase());
      const mt = filterType === 'All' || a.type === filterType;
      const ms2 = filterStatus === 'All' || a.status === filterStatus;
      return ms && mt && ms2;
    }), [assets, search, filterType, filterStatus]);

  const handleDelete = (id) => {
    if (!confirm('Delete this asset?')) return;
    deleteAsset(id);
    refresh();
    if (selectedAsset?.id === id) setSelectedAsset(null);
    showToast('Asset deleted', 'info');
  };

  const handleSave = (data) => {
    if (editAsset) { updateAsset(editAsset.id, data); showToast('Asset updated', 'success'); }
    else { addAsset(data); showToast('Asset added', 'success'); }
    refresh();
    setShowModal(false);
    setEditAsset(null);
  };

  const summaryStats = {
    total: assets.length,
    active: assets.filter(a => a.status === 'Active').length,
    faulty: assets.filter(a => a.status === 'Faulty').length,
    maintenance: assets.filter(a => a.status === 'Maintenance').length,
    avgHealth: Math.round(assets.reduce((s, a) => s + a.aiHealthScore, 0) / assets.length),
    totalValue: assets.reduce((s, a) => s + (Number(a.value) || 0), 0),
  };

  return (
    <div className="assets-page animate-fade-up">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
        <div><h1>Asset Management</h1><p>Track and monitor all campus assets</p></div>
        <button id="add-asset-btn" className="btn btn-primary" onClick={() => { setEditAsset(null); setShowModal(true); }}>
          <Plus size={16} /> Add Asset
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid-4" style={{ marginBottom: 24 }}>
        {[
          { label: 'Total Assets', value: summaryStats.total, icon: <Package size={20} />, color: '#8b5cf6' },
          { label: 'Active', value: summaryStats.active, icon: <CheckCircle size={20} />, color: '#10b981' },
          { label: 'Faulty', value: summaryStats.faulty, icon: <AlertTriangle size={20} />, color: '#f43f5e' },
          { label: 'In Maintenance', value: summaryStats.maintenance, icon: <Wrench size={20} />, color: '#f59e0b' },
        ].map((s, i) => (
          <div key={i} className="stat-card">
            <div className="stat-icon" style={{ background: `${s.color}22` }}>
              <span style={{ color: s.color }}>{s.icon}</span>
            </div>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="filters-bar">
        <div className="search-bar" style={{ flex: 1, maxWidth: 320 }}>
          <div className="search-icon"><Search size={15} /></div>
          <input className="form-control" placeholder="Search assets…" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <select className="form-control filter-select" value={filterType} onChange={e => setFilterType(e.target.value)}>
          <option value="All">All Types</option>
          {ASSET_TYPES.map(t => <option key={t.id} value={t.id}>{t.label}</option>)}
        </select>
        <select className="form-control filter-select" value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
          <option value="All">All Statuses</option>
          {ASSET_STATUSES.map(s => <option key={s}>{s}</option>)}
        </select>
      </div>

      {/* Asset Grid */}
      <div className={`assets-layout ${selectedAsset ? 'with-detail' : ''}`}>
        <div className="assets-grid">
          {filtered.map(a => {
            const atype = ASSET_TYPES.find(t => t.id === a.type);
            return (
              <div key={a.id} className={`asset-card card ${selectedAsset?.id === a.id ? 'selected' : ''}`} onClick={() => setSelectedAsset(a)}>
                <div className="asset-card-top">
                  <div className="asset-icon-wrap">
                    <span style={{ fontSize: '1.5rem' }}>{atype?.icon || '📦'}</span>
                  </div>
                  <span className={`badge badge-${STATUS_COLOR[a.status] || 'gray'}`}>{a.status}</span>
                </div>
                <h3 className="asset-name">{a.name}</h3>
                <p className="asset-location" style={{ fontSize: '0.78rem', color: 'var(--text-muted)', margin: '4px 0 12px' }}>{a.location}</p>

                {/* Health Bar */}
                <div style={{ marginBottom: 12 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>AI Health Score</span>
                    <span style={{ fontSize: '0.78rem', fontWeight: 700, color: healthColor(a.aiHealthScore) }}>{a.aiHealthScore}%</span>
                  </div>
                  <div className="priority-bar">
                    <div className="priority-fill" style={{ width: `${a.aiHealthScore}%`, background: healthGradient(a.aiHealthScore) }} />
                  </div>
                </div>

                <div className="asset-meta">
                  <span>SN: {a.serialNo}</span>
                  <span>₹{Number(a.value).toLocaleString()}</span>
                </div>

                {currentUser?.role !== 'student' && (
                  <div className="asset-actions" onClick={e => e.stopPropagation()}>
                    <button className="btn btn-secondary btn-sm" onClick={() => { setEditAsset(a); setShowModal(true); }}><Edit size={13} /></button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(a.id)}><Trash2 size={13} /></button>
                  </div>
                )}
              </div>
            );
          })}
          {filtered.length === 0 && (
            <div className="empty-state" style={{ gridColumn: '1/-1' }}>
              <Package size={40} color="var(--text-muted)" />
              <p>No assets found</p>
            </div>
          )}
        </div>

        {/* Asset Detail */}
        {selectedAsset && (
          <AssetDetail asset={selectedAsset} onClose={() => setSelectedAsset(null)} onEdit={(a) => { setEditAsset(a); setShowModal(true); }} onDelete={handleDelete} currentUser={currentUser} />
        )}
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <AssetModal asset={editAsset} onClose={() => { setShowModal(false); setEditAsset(null); }} onSave={handleSave} />
      )}
    </div>
  );
}

function AssetDetail({ asset: a, onClose, onEdit, onDelete, currentUser }) {
  const atype = ASSET_TYPES.find(t => t.id === a.type);
  const warranty = a.warrantyExpiry ? new Date(a.warrantyExpiry) < new Date() : false;

  return (
    <div className="asset-detail card">
      <div className="detail-header">
        <div>
          <span style={{ fontSize: '2rem' }}>{atype?.icon || '📦'}</span>
          <h2 style={{ fontSize: '1rem', fontWeight: 700, marginTop: 6 }}>{a.name}</h2>
        </div>
        <button className="modal-close" onClick={onClose}><X size={18} /></button>
      </div>

      <div className="detail-badges" style={{ marginBottom: 16 }}>
        <span className={`badge badge-${STATUS_COLOR[a.status] || 'gray'}`}>{a.status}</span>
        {warranty && <span className="badge badge-rose">Warranty Expired</span>}
      </div>

      <div style={{ marginBottom: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>AI Health Score</span>
          <span style={{ fontWeight: 800, color: healthColor(a.aiHealthScore), fontSize: '1.1rem' }}>{a.aiHealthScore}%</span>
        </div>
        <div className="priority-bar" style={{ height: 8 }}>
          <div className="priority-fill" style={{ width: `${a.aiHealthScore}%`, background: healthGradient(a.aiHealthScore) }} />
        </div>
        <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: 5 }}>
          {a.aiHealthScore >= 80 ? '✅ Good condition' : a.aiHealthScore >= 50 ? '⚠️ Attention needed' : '🚨 Immediate action required'}
        </p>
      </div>

      <div className="detail-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
        {[
          { label: 'Asset ID', value: a.id },
          { label: 'Serial No', value: a.serialNo },
          { label: 'Location', value: a.location },
          { label: 'Assigned To', value: a.assignedTo },
          { label: 'Purchase Date', value: a.purchaseDate },
          { label: 'Value', value: `₹${Number(a.value).toLocaleString()}` },
          { label: 'Warranty Expiry', value: a.warrantyExpiry || '—' },
          { label: 'Last Maintained', value: a.lastMaintained || 'Never' },
          { label: 'Condition', value: a.condition },
        ].map(({ label, value }) => (
          <div key={label}><p className="detail-label">{label}</p><p className="detail-value">{value}</p></div>
        ))}
      </div>

      {a.notes && (
        <div className="detail-section">
          <p className="detail-label">Notes</p>
          <p className="detail-value" style={{ background: 'rgba(255,255,255,0.03)', padding: 10, borderRadius: 8, fontSize: '0.85rem' }}>{a.notes}</p>
        </div>
      )}

      {currentUser?.role !== 'student' && (
        <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
          <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => onEdit(a)}><Edit size={14} /> Edit</button>
          <button className="btn btn-danger" style={{ flex: 1 }} onClick={() => onDelete(a.id)}><Trash2 size={14} /> Delete</button>
        </div>
      )}
    </div>
  );
}

function AssetModal({ asset, onClose, onSave }) {
  const isEdit = !!asset;
  const [form, setForm] = useState({
    name: asset?.name || '', type: asset?.type || 'computer', location: asset?.location || '',
    status: asset?.status || 'Active', purchaseDate: asset?.purchaseDate || '',
    value: asset?.value || '', serialNo: asset?.serialNo || '',
    assignedTo: asset?.assignedTo || '', warrantyExpiry: asset?.warrantyExpiry || '',
    lastMaintained: asset?.lastMaintained || '', condition: asset?.condition || 'Good',
    notes: asset?.notes || '',
  });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" style={{ maxWidth: 620 }} onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{isEdit ? 'Edit Asset' : 'Add New Asset'}</h2>
          <button className="modal-close" onClick={onClose}><X size={18} /></button>
        </div>
        <form onSubmit={e => { e.preventDefault(); onSave(form); }}>
          <div className="form-group">
            <label className="form-label">Asset Name *</label>
            <input className="form-control" value={form.name} onChange={e => set('name', e.target.value)} required placeholder="e.g. Epson EB-X51 Projector" />
          </div>
          <div className="grid-2">
            <div className="form-group">
              <label className="form-label">Type</label>
              <select className="form-control" value={form.type} onChange={e => set('type', e.target.value)}>
                {ASSET_TYPES.map(t => <option key={t.id} value={t.id}>{t.label}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Status</label>
              <select className="form-control" value={form.status} onChange={e => set('status', e.target.value)}>
                {ASSET_STATUSES.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
          </div>
          <div className="grid-2">
            <div className="form-group">
              <label className="form-label">Location</label>
              <select className="form-control" value={form.location} onChange={e => set('location', e.target.value)}>
                <option value="">Select…</option>
                {LOCATIONS.map(l => <option key={l}>{l}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Assigned To</label>
              <select className="form-control" value={form.assignedTo} onChange={e => set('assignedTo', e.target.value)}>
                <option value="">Select…</option>
                {DEPARTMENTS.map(d => <option key={d}>{d}</option>)}
              </select>
            </div>
          </div>
          <div className="grid-2">
            <div className="form-group">
              <label className="form-label">Serial Number</label>
              <input className="form-control" value={form.serialNo} onChange={e => set('serialNo', e.target.value)} placeholder="SN-XXXX" />
            </div>
            <div className="form-group">
              <label className="form-label">Value (₹)</label>
              <input className="form-control" type="number" value={form.value} onChange={e => set('value', e.target.value)} placeholder="50000" />
            </div>
          </div>
          <div className="grid-2">
            <div className="form-group">
              <label className="form-label">Purchase Date</label>
              <input className="form-control" type="date" value={form.purchaseDate} onChange={e => set('purchaseDate', e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Warranty Expiry</label>
              <input className="form-control" type="date" value={form.warrantyExpiry} onChange={e => set('warrantyExpiry', e.target.value)} />
            </div>
          </div>
          <div className="grid-2">
            <div className="form-group">
              <label className="form-label">Last Maintained</label>
              <input className="form-control" type="date" value={form.lastMaintained} onChange={e => set('lastMaintained', e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Condition</label>
              <select className="form-control" value={form.condition} onChange={e => set('condition', e.target.value)}>
                {['Excellent','Good','Fair','Poor'].map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Notes</label>
            <textarea className="form-control" rows={2} value={form.notes} onChange={e => set('notes', e.target.value)} placeholder="Any additional notes…" />
          </div>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">{isEdit ? 'Save Changes' : 'Add Asset'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

function healthColor(score) {
  if (score >= 80) return '#10b981';
  if (score >= 50) return '#f59e0b';
  return '#f43f5e';
}
function healthGradient(score) {
  if (score >= 80) return 'linear-gradient(90deg,#059669,#10b981)';
  if (score >= 50) return 'linear-gradient(90deg,#d97706,#f59e0b)';
  return 'linear-gradient(90deg,#e11d48,#f43f5e)';
}
