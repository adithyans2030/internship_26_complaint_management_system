import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import Layout from './components/Layout';
import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard';
import ComplaintsPage from './pages/ComplaintsPage';
import AssetsPage from './pages/AssetsPage';
import AIInsightsPage from './pages/AIInsightsPage';
import AnalyticsPage from './pages/AnalyticsPage';
import MaintenancePage from './pages/MaintenancePage';
import UsersPage from './pages/UsersPage';
import SettingsPage from './pages/SettingsPage';
import ToastContainer from './components/ToastContainer';

function PrivateRoute({ children, roles }) {
  const { currentUser } = useApp();
  if (!currentUser) return <Navigate to="/" replace />;
  if (roles && !roles.includes(currentUser.role)) return <Navigate to="/dashboard" replace />;
  return children;
}

function AppRoutes() {
  const { currentUser } = useApp();
  return (
    <>
      <Routes>
        <Route path="/" element={currentUser ? <Navigate to="/dashboard" replace /> : <LoginPage />} />
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
          <Route path="/complaints" element={<PrivateRoute><ComplaintsPage /></PrivateRoute>} />
          <Route path="/assets" element={<PrivateRoute roles={['admin','staff']}><AssetsPage /></PrivateRoute>} />
          <Route path="/ai-insights" element={<PrivateRoute roles={['admin']}><AIInsightsPage /></PrivateRoute>} />
          <Route path="/analytics" element={<PrivateRoute roles={['admin','staff']}><AnalyticsPage /></PrivateRoute>} />
          <Route path="/maintenance" element={<PrivateRoute roles={['admin','staff']}><MaintenancePage /></PrivateRoute>} />
          <Route path="/users" element={<PrivateRoute roles={['admin']}><UsersPage /></PrivateRoute>} />
          <Route path="/settings" element={<PrivateRoute><SettingsPage /></PrivateRoute>} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <ToastContainer />
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppRoutes />
    </AppProvider>
  );
}
