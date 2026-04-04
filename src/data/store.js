// ═══════════════════════════════════════════════════════
//  CampusIQ – Mock Data Store
// ═══════════════════════════════════════════════════════

export const USERS = [
  { id: 'u1', name: 'Dr. Priya Sharma', email: 'admin@campus.edu', role: 'admin', dept: 'Administration', avatar: 'PS' },
  { id: 'u2', name: 'Rahul Mehta', email: 'staff@campus.edu', role: 'staff', dept: 'IT Department', avatar: 'RM' },
  { id: 'u3', name: 'Ananya Iyer', email: 'student@campus.edu', role: 'student', dept: 'Computer Science', avatar: 'AI' },
  { id: 'u4', name: 'Kumar Patel', email: 'hk@campus.edu', role: 'staff', dept: 'Housekeeping', avatar: 'KP' },
];

export const DEPARTMENTS = [
  'Computer Science', 'Electronics', 'Mechanical', 'Civil', 'Administration',
  'Library', 'Hostel', 'IT Department', 'Housekeeping', 'Sports', 'Cafeteria'
];

export const CATEGORIES = [
  { id: 'it', label: 'IT / Technical', icon: '💻', color: '#3b82f6' },
  { id: 'infra', label: 'Infrastructure', icon: '🏗️', color: '#8b5cf6' },
  { id: 'hk', label: 'Housekeeping', icon: '🧹', color: '#10b981' },
  { id: 'electrical', label: 'Electrical', icon: '⚡', color: '#f59e0b' },
  { id: 'plumbing', label: 'Plumbing', icon: '🔧', color: '#06b6d4' },
  { id: 'security', label: 'Security', icon: '🔒', color: '#f43f5e' },
  { id: 'academic', label: 'Academic', icon: '📚', color: '#6366f1' },
  { id: 'other', label: 'Other', icon: '📋', color: '#94a3b8' },
];

export const PRIORITIES = ['Low', 'Medium', 'High', 'Critical'];

export const STATUSES = ['Open', 'In Progress', 'Resolved', 'Closed'];

export const LOCATIONS = [
  'Block A – Room 101', 'Block A – Room 201', 'Block A – Computer Lab',
  'Block B – Lecture Hall 1', 'Block B – Seminar Hall', 'Block B – Staff Room',
  'Block C – Library', 'Block C – Reading Room', 'Block D – Cafeteria',
  'Block D – Admin Office', 'Sports Complex', 'Hostel Block 1',
  'Hostel Block 2', 'Parking Area', 'Main Gate', 'Campus Ground'
];

export const ASSET_TYPES = [
  { id: 'projector', label: 'Projector', icon: '📽️' },
  { id: 'ac', label: 'Air Conditioner', icon: '❄️' },
  { id: 'computer', label: 'Computer/Laptop', icon: '💻' },
  { id: 'furniture', label: 'Furniture', icon: '🪑' },
  { id: 'printer', label: 'Printer/Scanner', icon: '🖨️' },
  { id: 'server', label: 'Server/Network', icon: '🖥️' },
  { id: 'camera', label: 'CCTV Camera', icon: '📷' },
  { id: 'generator', label: 'Generator/UPS', icon: '⚡' },
  { id: 'other', label: 'Other', icon: '📦' },
];

export const ASSET_STATUSES = ['Active', 'Maintenance', 'Faulty', 'Disposed', 'In Stock'];

let complaintsDB = [
  { id: 'CMP-001', title: 'Projector not working in Block A – Room 101', category: 'it', priority: 'High', status: 'In Progress', location: 'Block A – Room 101', dept: 'Computer Science', raisedBy: 'Ananya Iyer', assignedTo: 'Rahul Mehta', createdAt: '2026-03-28T09:00:00', updatedAt: '2026-03-29T11:00:00', description: 'The projector in Room 101 has been flickering and eventually stopped working. Affecting all lectures.', aiPriority: 95, aiSuggestedAssignee: 'IT Department', comments: [{ author: 'Rahul Mehta', text: 'Checked the device. Lamp replacement required.', at: '2026-03-29T11:00:00' }] },
  { id: 'CMP-002', title: 'Water leakage in Block C – Library ceiling', category: 'plumbing', priority: 'Critical', status: 'Open', location: 'Block C – Library', dept: 'Library', raisedBy: 'Dr. Priya Sharma', assignedTo: null, createdAt: '2026-03-30T08:30:00', updatedAt: '2026-03-30T08:30:00', description: 'Water is dripping from the ceiling near the periodicals section. Books may be damaged.', aiPriority: 98, aiSuggestedAssignee: 'Plumbing Team', comments: [] },
  { id: 'CMP-003', title: 'AC not cooling in Block B – Seminar Hall', category: 'electrical', priority: 'Medium', status: 'Open', location: 'Block B – Seminar Hall', dept: 'Administration', raisedBy: 'Kumar Patel', assignedTo: null, createdAt: '2026-03-27T14:00:00', updatedAt: '2026-03-27T14:00:00', description: 'Seminar hall AC is running but not cooling below 30°C. Uncomfortable for attendees.', aiPriority: 72, aiSuggestedAssignee: 'Electrical Team', comments: [] },
  { id: 'CMP-004', title: 'Wi-Fi dead zone in Hostel Block 1 – Floor 3', category: 'it', priority: 'High', status: 'Resolved', location: 'Hostel Block 1', dept: 'Hostel', raisedBy: 'Ananya Iyer', assignedTo: 'Rahul Mehta', createdAt: '2026-03-20T10:00:00', updatedAt: '2026-03-25T09:00:00', description: 'No Wi-Fi signal on the 3rd floor of Hostel Block 1. Affects students during exam prep.', aiPriority: 88, aiSuggestedAssignee: 'IT Department', comments: [{ author: 'Rahul Mehta', text: 'New access point installed. Issue resolved.', at: '2026-03-25T09:00:00' }] },
  { id: 'CMP-005', title: 'Broken benches in Computer Lab – Block A', category: 'infra', priority: 'Low', status: 'Closed', location: 'Block A – Computer Lab', dept: 'Computer Science', raisedBy: 'Ananya Iyer', assignedTo: 'Kumar Patel', createdAt: '2026-03-15T09:00:00', updatedAt: '2026-03-18T15:00:00', description: '3 benches in the computer lab have broken legs. Students are sitting uncomfortably.', aiPriority: 45, aiSuggestedAssignee: 'Maintenance Team', comments: [{ author: 'Kumar Patel', text: 'Benches replaced with new ones.', at: '2026-03-18T15:00:00' }] },
  { id: 'CMP-006', title: 'Dustbin overflowing near Cafeteria entrance', category: 'hk', priority: 'Medium', status: 'In Progress', location: 'Block D – Cafeteria', dept: 'Cafeteria', raisedBy: 'Ananya Iyer', assignedTo: 'Kumar Patel', createdAt: '2026-03-31T07:00:00', updatedAt: '2026-03-31T10:00:00', description: 'Dustbins at cafeteria entrance have not been emptied for 2 days. Causing foul smell.', aiPriority: 60, aiSuggestedAssignee: 'Housekeeping', comments: [] },
  { id: 'CMP-007', title: 'Street light not working – Parking Area', category: 'electrical', priority: 'High', status: 'Open', location: 'Parking Area', dept: 'Administration', raisedBy: 'Dr. Priya Sharma', assignedTo: null, createdAt: '2026-03-31T19:00:00', updatedAt: '2026-03-31T19:00:00', description: 'Street lights in the parking area went out 3 nights ago. Safety concern for late-evening students.', aiPriority: 91, aiSuggestedAssignee: 'Electrical Team', comments: [] },
  { id: 'CMP-008', title: 'Smart board pen missing – Block B Lecture Hall 1', category: 'it', priority: 'Low', status: 'Resolved', location: 'Block B – Lecture Hall 1', dept: 'Electronics', raisedBy: 'Ananya Iyer', assignedTo: 'Rahul Mehta', createdAt: '2026-03-29T11:00:00', updatedAt: '2026-03-30T09:00:00', description: 'Smart board stylus is missing in Lecture Hall 1. Cannot use interactive features.', aiPriority: 30, aiSuggestedAssignee: 'IT Department', comments: [{ author: 'Rahul Mehta', text: 'Replacement pen provided.', at: '2026-03-30T09:00:00' }] },
];

let assetsDB = [
  { id: 'AST-001', name: 'Epson EB-X51 Projector', type: 'projector', location: 'Block A – Room 101', status: 'Maintenance', purchaseDate: '2023-06-15', value: 45000, serialNo: 'EPS-2023-001', assignedTo: 'Computer Science', lastMaintained: '2026-03-28', warrantyExpiry: '2026-06-15', condition: 'Fair', aiHealthScore: 42, notes: 'Lamp replacement scheduled' },
  { id: 'AST-002', name: 'Daikin 2T Split AC', type: 'ac', location: 'Block B – Seminar Hall', status: 'Faulty', purchaseDate: '2022-04-10', value: 55000, serialNo: 'DAK-2022-007', assignedTo: 'Administration', lastMaintained: '2025-11-01', warrantyExpiry: '2025-04-10', condition: 'Poor', aiHealthScore: 28, notes: 'Cooling issue reported' },
  { id: 'AST-003', name: 'Dell Optiplex 7090 Desktop', type: 'computer', location: 'Block A – Computer Lab', status: 'Active', purchaseDate: '2024-01-20', value: 72000, serialNo: 'DEL-2024-045', assignedTo: 'Computer Science', lastMaintained: '2026-02-15', warrantyExpiry: '2027-01-20', condition: 'Good', aiHealthScore: 87, notes: '' },
  { id: 'AST-004', name: 'HP LaserJet Pro M404n', type: 'printer', location: 'Block D – Admin Office', status: 'Active', purchaseDate: '2023-09-05', value: 28000, serialNo: 'HPL-2023-012', assignedTo: 'Administration', lastMaintained: '2026-01-10', warrantyExpiry: '2026-09-05', condition: 'Good', aiHealthScore: 79, notes: '' },
  { id: 'AST-005', name: 'Dell PowerEdge R440 Server', type: 'server', location: 'Block B – Staff Room', status: 'Active', purchaseDate: '2022-11-30', value: 350000, serialNo: 'DEL-SRV-2022-003', assignedTo: 'IT Department', lastMaintained: '2026-03-01', warrantyExpiry: '2025-11-30', condition: 'Good', aiHealthScore: 82, notes: 'Warranty expired – renewal pending' },
  { id: 'AST-006', name: 'Hikvision DS-2CD2143G2 Camera', type: 'camera', location: 'Main Gate', status: 'Active', purchaseDate: '2024-03-01', value: 12000, serialNo: 'HIK-2024-G01', assignedTo: 'Security', lastMaintained: '2026-02-20', warrantyExpiry: '2027-03-01', condition: 'Excellent', aiHealthScore: 95, notes: '' },
  { id: 'AST-007', name: 'Luminous 10KVA UPS', type: 'generator', location: 'Block A – Computer Lab', status: 'Active', purchaseDate: '2023-02-14', value: 95000, serialNo: 'LUM-2023-UPS-01', assignedTo: 'IT Department', lastMaintained: '2026-03-10', warrantyExpiry: '2026-02-14', condition: 'Good', aiHealthScore: 74, notes: 'Battery health at 74%' },
  { id: 'AST-008', name: 'Classroom Furniture Set (30)', type: 'furniture', location: 'Block B – Lecture Hall 1', status: 'Active', purchaseDate: '2021-07-01', value: 120000, serialNo: 'FUR-2021-BLK-B', assignedTo: 'Administration', lastMaintained: '2025-07-01', warrantyExpiry: '2024-07-01', condition: 'Fair', aiHealthScore: 55, notes: '3 benches need repair' },
  { id: 'AST-009', name: 'Epson L3250 WiFi Printer', type: 'printer', location: 'Block C – Library', status: 'In Stock', purchaseDate: '2025-12-10', value: 18000, serialNo: 'EPS-PRT-2025-003', assignedTo: 'Library', lastMaintained: null, warrantyExpiry: '2028-12-10', condition: 'Excellent', aiHealthScore: 100, notes: 'Not yet deployed' },
  { id: 'AST-010', name: 'BenQ MW612 Projector', type: 'projector', location: 'Block B – Lecture Hall 1', status: 'Active', purchaseDate: '2024-08-22', value: 38000, serialNo: 'BNQ-2024-016', assignedTo: 'Electronics', lastMaintained: '2026-01-22', warrantyExpiry: '2027-08-22', condition: 'Good', aiHealthScore: 91, notes: '' },
];

let nextCmpId = 9;
let nextAstId = 11;

// ─── Complaint CRUD ───────────────────────────────────────────────────────────
export function getComplaints() { return [...complaintsDB]; }
export function getComplaint(id) { return complaintsDB.find(c => c.id === id); }
export function addComplaint(data) {
  const id = `CMP-${String(nextCmpId++).padStart(3, '0')}`;
  const now = new Date().toISOString();
  const score = computeAIPriority(data);
  const item = { ...data, id, createdAt: now, updatedAt: now, aiPriority: score, aiSuggestedAssignee: suggestAssignee(data.category), comments: [] };
  complaintsDB = [item, ...complaintsDB];
  return item;
}
export function updateComplaint(id, patch) {
  complaintsDB = complaintsDB.map(c => c.id === id ? { ...c, ...patch, updatedAt: new Date().toISOString() } : c);
  return complaintsDB.find(c => c.id === id);
}
export function addComment(id, comment) {
  const cmp = complaintsDB.find(c => c.id === id);
  if (cmp) cmp.comments = [...(cmp.comments || []), { ...comment, at: new Date().toISOString() }];
}

// ─── Asset CRUD ───────────────────────────────────────────────────────────────
export function getAssets() { return [...assetsDB]; }
export function getAsset(id) { return assetsDB.find(a => a.id === id); }
export function addAsset(data) {
  const id = `AST-${String(nextAstId++).padStart(3, '0')}`;
  const item = { ...data, id, aiHealthScore: 100 };
  assetsDB = [item, ...assetsDB];
  return item;
}
export function updateAsset(id, patch) {
  assetsDB = assetsDB.map(a => a.id === id ? { ...a, ...patch } : a);
  return assetsDB.find(a => a.id === id);
}
export function deleteAsset(id) { assetsDB = assetsDB.filter(a => a.id !== id); }

// ─── AI Helpers ───────────────────────────────────────────────────────────────
function computeAIPriority(data) {
  let score = 50;
  if (data.priority === 'Critical') score += 40;
  else if (data.priority === 'High') score += 25;
  else if (data.priority === 'Medium') score += 10;
  if (data.category === 'security') score += 15;
  if (data.category === 'plumbing') score += 10;
  if (data.category === 'electrical') score += 8;
  const words = (data.description || '').toLowerCase();
  if (words.includes('danger') || words.includes('emergency') || words.includes('urgent')) score += 12;
  if (words.includes('flood') || words.includes('fire') || words.includes('leak')) score += 10;
  return Math.min(score, 100);
}

function suggestAssignee(category) {
  const map = { it: 'IT Department', infra: 'Maintenance Team', hk: 'Housekeeping', electrical: 'Electrical Team', plumbing: 'Plumbing Team', security: 'Security Team', academic: 'Academic Office', other: 'Administration' };
  return map[category] || 'Administration';
}

export function getAIInsights() {
  const complaints = complaintsDB;
  const byCategory = {};
  complaints.forEach(c => { byCategory[c.category] = (byCategory[c.category] || 0) + 1; });
  const topCategory = Object.entries(byCategory).sort((a,b) => b[1]-a[1])[0];
  const critical = complaints.filter(c => c.priority === 'Critical' || c.aiPriority >= 90);
  const open = complaints.filter(c => c.status === 'Open');
  const avgResolution = 3.2; // mocked days

  return {
    topCategory: topCategory ? topCategory[0] : 'it',
    topCategoryCount: topCategory ? topCategory[1] : 0,
    criticalCount: critical.length,
    openCount: open.length,
    avgResolutionDays: avgResolution,
    prediction: 'Infrastructure complaints expected to rise 18% next month based on seasonal patterns.',
    assetRisk: assetsDB.filter(a => a.aiHealthScore < 50).length,
    recommendations: [
      'Schedule preventive maintenance for Block A projectors before semester start.',
      'Upgrade hostel Wi-Fi infrastructure – 4 IT complaints in last 30 days.',
      'Replace Daikin AC in Seminar Hall – health score critically low (28).',
      'Review parking area lighting circuit – recurring electrical faults.',
    ]
  };
}

export function getDashboardStats() {
  return {
    totalComplaints: complaintsDB.length,
    openComplaints: complaintsDB.filter(c => c.status === 'Open').length,
    inProgressComplaints: complaintsDB.filter(c => c.status === 'In Progress').length,
    resolvedComplaints: complaintsDB.filter(c => c.status === 'Resolved' || c.status === 'Closed').length,
    criticalComplaints: complaintsDB.filter(c => c.priority === 'Critical').length,
    totalAssets: assetsDB.length,
    activeAssets: assetsDB.filter(a => a.status === 'Active').length,
    faultyAssets: assetsDB.filter(a => a.status === 'Faulty').length,
    maintenanceAssets: assetsDB.filter(a => a.status === 'Maintenance').length,
    avgAssetHealth: Math.round(assetsDB.reduce((s, a) => s + a.aiHealthScore, 0) / assetsDB.length),
    totalAssetValue: assetsDB.reduce((s, a) => s + (a.value || 0), 0),
  };
}

export function getComplaintTrend() {
  return [
    { month: 'Oct', complaints: 18, resolved: 15 },
    { month: 'Nov', complaints: 22, resolved: 19 },
    { month: 'Dec', complaints: 14, resolved: 14 },
    { month: 'Jan', complaints: 28, resolved: 22 },
    { month: 'Feb', complaints: 32, resolved: 27 },
    { month: 'Mar', complaints: 25, resolved: 20 },
  ];
}

export function getCategoryBreakdown() {
  const counts = {};
  complaintsDB.forEach(c => { counts[c.category] = (counts[c.category] || 0) + 1; });
  return Object.entries(counts).map(([key, value]) => {
    const cat = CATEGORIES.find(c => c.id === key);
    return { name: cat?.label || key, value, color: cat?.color || '#94a3b8' };
  });
}
